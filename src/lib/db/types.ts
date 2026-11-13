import type { Category, CommentItem, Post, PublicUser, ReactionState, Role } from "../../types";

/** A stored user, including the secret hash. Never send this to the browser. */
export interface UserRecord extends PublicUser {
  passwordHash: string;
}

export type ReactionKind = "like" | "bookmark";

export interface PostQuery {
  category?: Category;
  /** Free-text search over title, excerpt and tags. */
  q?: string;
  page?: number;
  limit?: number;
}

export interface PostPage {
  items: Post[];
  total: number;
  page: number;
  pages: number;
}

/**
 * Everything the app needs from a database.
 * Two implementations exist: in-memory (demo mode and tests) and MongoDB (Mongoose).
 */
export interface Repos {
  readonly kind: "memory" | "mongodb";

  users: {
    create(input: { name: string; email: string; passwordHash: string; role: Role }): Promise<UserRecord>;
    findByEmail(email: string): Promise<UserRecord | null>;
    findById(id: string): Promise<UserRecord | null>;
    count(): Promise<number>;
  };

  posts: {
    list(query?: PostQuery): Promise<PostPage>;
    bySlug(slug: string): Promise<Post | null>;
    upsert(post: Post): Promise<{ post: Post; created: boolean }>;
    remove(slug: string): Promise<boolean>;
    count(): Promise<number>;
  };

  comments: {
    listByPost(slug: string, options?: { limit?: number; offset?: number }): Promise<CommentItem[]>;
    countByPost(slug: string): Promise<number>;
    create(input: { slug: string; userId: string; authorName: string; body: string }): Promise<CommentItem>;
    findById(id: string): Promise<CommentItem | null>;
    remove(id: string): Promise<boolean>;
  };

  reactions: {
    /** Add the reaction when missing, remove it when present. */
    toggle(kind: ReactionKind, slug: string, userId: string): Promise<{ active: boolean; count: number }>;
    state(slug: string, userId?: string): Promise<ReactionState>;
    bookmarkedSlugs(userId: string): Promise<string[]>;
  };

  subscribers: {
    insertUnique(email: string): Promise<{ created: boolean }>;
    count(): Promise<number>;
  };
}

/** Shared by both implementations so they paginate identically. */
export function pageOf(total: number, page: number, limit: number): { page: number; pages: number } {
  const pages = Math.max(1, Math.ceil(total / limit));
  return { page: Math.min(Math.max(1, page), pages), pages };
}
