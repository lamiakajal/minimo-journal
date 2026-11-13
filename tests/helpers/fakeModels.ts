import { randomBytes } from "node:crypto";
import type { Doc, LooseModel, LooseQuery, Models } from "../../src/lib/db/mongoModels";

/**
 * Tiny in-memory stand-in for Mongoose models. It understands just the query features
 * the repositories use, so the MongoDB repositories can be tested without a database.
 */

const isOperatorObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !(value instanceof Date) && Object.keys(value).some((key) => key.startsWith("$"));

function matchesValue(actual: unknown, expected: unknown): boolean {
  if (isOperatorObject(expected)) {
    if ("$regex" in expected) {
      const pattern = new RegExp(String(expected.$regex), String(expected.$options ?? ""));
      const values = Array.isArray(actual) ? actual : [actual];
      return values.some((item) => typeof item === "string" && pattern.test(item));
    }
    return false;
  }
  if (Array.isArray(actual)) return actual.includes(expected);
  return actual === expected;
}

function matches(doc: Doc, filter: Doc): boolean {
  return Object.entries(filter).every(([key, expected]) => {
    if (key === "$or") return (expected as Doc[]).some((branch) => matches(doc, branch));
    return matchesValue(doc[key], expected);
  });
}

class FakeQuery<T> implements LooseQuery<T> {
  private sortSpec: Record<string, 1 | -1> | null = null;
  private skipCount = 0;
  private limitCount = Infinity;

  constructor(private readonly run: (query: FakeQuery<T>) => T) {}

  sort(spec: Record<string, 1 | -1>): LooseQuery<T> {
    this.sortSpec = spec;
    return this;
  }
  skip(count: number): LooseQuery<T> {
    this.skipCount = count;
    return this;
  }
  limit(count: number): LooseQuery<T> {
    this.limitCount = count;
    return this;
  }
  lean(): LooseQuery<T> {
    return this;
  }
  /** Apply sort, skip and limit to a list of documents. */
  shape(docs: Doc[]): Doc[] {
    const sorted = [...docs];
    if (this.sortSpec) {
      const [key, direction] = Object.entries(this.sortSpec)[0];
      sorted.sort((a, b) => {
        const left = a[key] as number | string | Date;
        const right = b[key] as number | string | Date;
        return left < right ? -direction : left > right ? direction : 0;
      });
    }
    return sorted.slice(this.skipCount, this.skipCount + this.limitCount);
  }
  then<R1 = T, R2 = never>(
    onfulfilled?: ((value: T) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
  ): PromiseLike<R1 | R2> {
    return Promise.resolve().then(() => this.run(this)).then(onfulfilled, onrejected);
  }
}

/** `unique` lists field combinations that may not repeat, like a MongoDB unique index. */
export function createFakeModel(unique: string[][] = []): LooseModel {
  const docs: Doc[] = [];
  let clock = Date.now();

  const violatesUnique = (candidate: Doc): boolean =>
    unique.some((fields) => docs.some((doc) => fields.every((field) => doc[field] === candidate[field])));

  return {
    async create(input) {
      const doc: Doc = { ...input, _id: randomBytes(12).toString("hex") };
      if (violatesUnique(doc)) throw new Error("E11000 duplicate key error");
      clock += 1; // every document gets a distinct, increasing timestamp
      doc.createdAt = new Date(clock);
      docs.push(doc);
      return doc;
    },
    find(filter = {}) {
      return new FakeQuery<Doc[]>((query) => query.shape(docs.filter((doc) => matches(doc, filter))));
    },
    findOne(filter) {
      return new FakeQuery<Doc | null>(() => docs.find((doc) => matches(doc, filter)) ?? null);
    },
    async countDocuments(filter = {}) {
      return docs.filter((doc) => matches(doc, filter)).length;
    },
    async updateOne(filter, update, options = {}) {
      const set = (update.$set ?? {}) as Doc;
      const onInsert = (update.$setOnInsert ?? {}) as Doc;
      const hit = docs.find((doc) => matches(doc, filter));
      if (hit) {
        Object.assign(hit, set);
        return { matchedCount: 1, upsertedCount: 0 };
      }
      if (!options.upsert) return { matchedCount: 0, upsertedCount: 0 };

      const equality = Object.fromEntries(Object.entries(filter).filter(([, value]) => !isOperatorObject(value)));
      const created: Doc = { ...equality, ...onInsert, ...set, _id: randomBytes(12).toString("hex") };
      if (violatesUnique(created)) throw new Error("E11000 duplicate key error");
      docs.push(created);
      return { matchedCount: 0, upsertedCount: 1 };
    },
    async deleteOne(filter) {
      const index = docs.findIndex((doc) => matches(doc, filter));
      if (index === -1) return { deletedCount: 0 };
      docs.splice(index, 1);
      return { deletedCount: 1 };
    },
  };
}

/** A complete set of fake models with the same unique indexes as the real schemas. */
export function createFakeModels(): Models {
  return {
    User: createFakeModel([["email"]]),
    Post: createFakeModel([["slug"]]),
    Comment: createFakeModel(),
    Reaction: createFakeModel([["kind", "slug", "userId"]]),
    Subscriber: createFakeModel([["email"]]),
  };
}
