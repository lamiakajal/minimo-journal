import mongoose, { Schema } from "mongoose";

/**
 * Mongoose schemas and models.
 *
 * Only the handful of Model methods the app really uses are described by `LooseModel`.
 * That keeps the repository code free of Mongoose's heavy generics, and it makes the
 * repositories easy to test with a tiny fake.
 */

export type Doc = Record<string, unknown>;

export interface LooseQuery<T> extends PromiseLike<T> {
  sort(spec: Record<string, 1 | -1>): LooseQuery<T>;
  skip(count: number): LooseQuery<T>;
  limit(count: number): LooseQuery<T>;
  lean(): LooseQuery<T>;
}

export interface LooseModel {
  create(doc: Doc): PromiseLike<unknown>;
  find(filter?: Doc): LooseQuery<Doc[]>;
  findOne(filter: Doc): LooseQuery<Doc | null>;
  countDocuments(filter?: Doc): PromiseLike<number>;
  updateOne(
    filter: Doc,
    update: Doc,
    options?: { upsert?: boolean }
  ): PromiseLike<{ matchedCount: number; upsertedCount: number }>;
  deleteOne(filter: Doc): PromiseLike<{ deletedCount: number }>;
}

export interface Models {
  User: LooseModel;
  Post: LooseModel;
  Comment: LooseModel;
  Reaction: LooseModel;
  Subscriber: LooseModel;
}

/** Reuse an existing model (hot reload in development) or register a new one. */
function defineModel(name: string, schema: Schema): LooseModel {
  const existing = mongoose.models[name];
  return (existing ?? mongoose.model(name, schema)) as unknown as LooseModel;
}

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["reader", "admin"], default: "reader" },
  },
  { timestamps: true }
);

const postSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: { type: String, enum: ["lifestyle", "photodiary", "music", "travel"], required: true },
    cover: {
      src: { type: String, required: true },
      alt: { type: String, required: true },
      width: { type: Number, required: true },
      height: { type: Number, required: true },
    },
    authorId: { type: String, required: true },
    publishedAt: { type: Date, required: true },
    readMinutes: { type: Number, required: true },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    body: { type: [Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);
postSchema.index({ publishedAt: -1 });
postSchema.index({ category: 1, publishedAt: -1 });

const commentSchema = new Schema(
  {
    slug: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    authorName: { type: String, required: true },
    body: { type: String, required: true, maxlength: 1000 },
  },
  { timestamps: true }
);

const reactionSchema = new Schema({
  kind: { type: String, enum: ["like", "bookmark"], required: true },
  slug: { type: String, required: true },
  userId: { type: String, required: true },
});
// One like and one bookmark per person and article, guaranteed by the database
reactionSchema.index({ kind: 1, slug: 1, userId: 1 }, { unique: true });

const subscriberSchema = new Schema(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  { timestamps: true }
);

export function getModels(): Models {
  return {
    User: defineModel("User", userSchema),
    Post: defineModel("Post", postSchema),
    Comment: defineModel("Comment", commentSchema),
    Reaction: defineModel("Reaction", reactionSchema),
    Subscriber: defineModel("Subscriber", subscriberSchema),
  };
}
