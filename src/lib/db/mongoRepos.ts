import type { CommentItem, Post, PostBlock, Role } from "../../types";
import { posts as seedPosts } from "../../content/posts";
import type { Doc, LooseModel, Models } from "./mongoModels";
import { pageOf, type PostQuery, type Repos, type UserRecord } from "./types";

const OBJECT_ID = /^[a-f0-9]{24}$/;

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const asString = (value: unknown): string => (typeof value === "string" ? value : String(value ?? ""));
const asIso = (value: unknown): string => (value instanceof Date ? value.toISOString() : asString(value));

/** Mongoose returns documents with toObject(); fakes and lean results are already plain objects. */
function toPlain(created: unknown): Doc {
  const withToObject = created as { toObject?: () => Doc };
  return typeof withToObject.toObject === "function" ? withToObject.toObject() : (created as Doc);
}

function toUser(doc: Doc): UserRecord {
  return {
    id: asString(doc._id),
    name: asString(doc.name),
    email: asString(doc.email),
    role: (doc.role === "admin" ? "admin" : "reader") as Role,
    passwordHash: asString(doc.passwordHash),
    createdAt: asIso(doc.createdAt),
  };
}

function toPost(doc: Doc): Post {
  const cover = (doc.cover ?? {}) as Doc;
  return {
    slug: asString(doc.slug),
    title: asString(doc.title),
    excerpt: asString(doc.excerpt),
    category: doc.category as Post["category"],
    cover: {
      src: asString(cover.src),
      alt: asString(cover.alt),
      width: Number(cover.width) || 0,
      height: Number(cover.height) || 0,
    },
    authorId: asString(doc.authorId),
    publishedAt: asIso(doc.publishedAt),
    readMinutes: Number(doc.readMinutes) || 1,
    tags: Array.isArray(doc.tags) ? doc.tags.map(asString) : [],
    featured: Boolean(doc.featured),
    body: Array.isArray(doc.body) ? (doc.body as PostBlock[]) : [],
  };
}

function toComment(doc: Doc): CommentItem {
  return {
    id: asString(doc._id),
    slug: asString(doc.slug),
    userId: asString(doc.userId),
    authorName: asString(doc.authorName),
    body: asString(doc.body),
    createdAt: asIso(doc.createdAt),
  };
}

/** Insert the launch issue the first time the posts collection is empty. */
async function seedIfEmpty(model: LooseModel): Promise<void> {
  if ((await model.countDocuments({})) > 0) return;
  for (const post of seedPosts) {
    await model.updateOne({ slug: post.slug }, { $setOnInsert: { ...post, publishedAt: new Date(post.publishedAt) } }, { upsert: true });
  }
}

/**
 * MongoDB implementation of the repositories, built on Mongoose models.
 * `ready` runs before every operation (connect once, seed once).
 */
export function createMongoRepos(models: Models, ready: () => Promise<void>): Repos {
  const { User, Post, Comment, Reaction, Subscriber } = models;
  let seeded: Promise<void> | undefined;

  const prepare = async (): Promise<void> => {
    await ready();
    seeded ??= seedIfEmpty(Post).catch((error: unknown) => {
      seeded = undefined; // try again on the next request
      throw error;
    });
    await seeded;
  };

  return {
    kind: "mongodb",

    users: {
      async create(input) {
        await ready();
        return toUser(toPlain(await User.create({ ...input })));
      },
      async findByEmail(email) {
        await ready();
        const doc = await User.findOne({ email }).lean();
        return doc ? toUser(doc) : null;
      },
      async findById(id) {
        await ready();
        if (!OBJECT_ID.test(id)) return null;
        const doc = await User.findOne({ _id: id }).lean();
        return doc ? toUser(doc) : null;
      },
      async count() {
        await ready();
        return User.countDocuments({});
      },
    },

    posts: {
      async list(query: PostQuery = {}) {
        await prepare();
        const { category, q, page = 1, limit = 6 } = query;
        const filter: Doc = {};
        if (category) filter.category = category;
        if (q) {
          const pattern = { $regex: escapeRegex(q), $options: "i" };
          filter.$or = [{ title: pattern }, { excerpt: pattern }, { tags: pattern }];
        }
        const total = await Post.countDocuments(filter);
        const { page: current, pages } = pageOf(total, page, limit);
        const docs = await Post.find(filter)
          .sort({ publishedAt: -1 })
          .skip((current - 1) * limit)
          .limit(limit)
          .lean();
        return { items: docs.map(toPost), total, page: current, pages };
      },
      async bySlug(slug) {
        await prepare();
        const doc = await Post.findOne({ slug }).lean();
        return doc ? toPost(doc) : null;
      },
      async upsert(post) {
        await prepare();
        const result = await Post.updateOne(
          { slug: post.slug },
          { $set: { ...post, publishedAt: new Date(post.publishedAt) } },
          { upsert: true }
        );
        return { post, created: result.upsertedCount === 1 };
      },
      async remove(slug) {
        await prepare();
        return (await Post.deleteOne({ slug })).deletedCount === 1;
      },
      async count() {
        await prepare();
        return Post.countDocuments({});
      },
    },

    comments: {
      async listByPost(slug, options = {}) {
        await ready();
        const { limit = 50, offset = 0 } = options;
        const docs = await Comment.find({ slug }).sort({ createdAt: -1 }).skip(offset).limit(limit).lean();
        return docs.map(toComment);
      },
      async countByPost(slug) {
        await ready();
        return Comment.countDocuments({ slug });
      },
      async create(input) {
        await ready();
        return toComment(toPlain(await Comment.create({ ...input })));
      },
      async findById(id) {
        await ready();
        if (!OBJECT_ID.test(id)) return null;
        const doc = await Comment.findOne({ _id: id }).lean();
        return doc ? toComment(doc) : null;
      },
      async remove(id) {
        await ready();
        if (!OBJECT_ID.test(id)) return false;
        return (await Comment.deleteOne({ _id: id })).deletedCount === 1;
      },
    },

    reactions: {
      async toggle(kind, slug, userId) {
        await ready();
        const filter = { kind, slug, userId };
        const removed = await Reaction.deleteOne(filter);
        let active = false;
        if (removed.deletedCount === 0) {
          // The unique index makes a double click harmless: the second insert simply fails
          try {
            await Reaction.create({ ...filter });
          } catch {
            // already liked by a parallel request
          }
          active = true;
        }
        return { active, count: await Reaction.countDocuments({ kind, slug }) };
      },
      async state(slug, userId) {
        await ready();
        const [likes, liked, bookmarked] = await Promise.all([
          Reaction.countDocuments({ kind: "like", slug }),
          userId ? Reaction.countDocuments({ kind: "like", slug, userId }) : Promise.resolve(0),
          userId ? Reaction.countDocuments({ kind: "bookmark", slug, userId }) : Promise.resolve(0),
        ]);
        return { likes, liked: liked > 0, bookmarked: bookmarked > 0 };
      },
      async bookmarkedSlugs(userId) {
        await ready();
        const docs = await Reaction.find({ kind: "bookmark", userId }).lean();
        return docs.map((doc) => asString(doc.slug));
      },
    },

    subscribers: {
      async insertUnique(email) {
        await ready();
        const result = await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
        return { created: result.upsertedCount === 1 };
      },
      async count() {
        await ready();
        return Subscriber.countDocuments({});
      },
    },
  };
}
