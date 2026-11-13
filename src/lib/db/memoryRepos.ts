import { randomUUID } from "node:crypto";
import { posts as seedPosts } from "../../content/posts";
import type { CommentItem, Post } from "../../types";
import { pageOf, type PostQuery, type Repos, type UserRecord } from "./types";

/** Does the post match a free-text search? */
function matchesQuery(post: Post, q: string): boolean {
  const needle = q.toLowerCase();
  return (
    post.title.toLowerCase().includes(needle) ||
    post.excerpt.toLowerCase().includes(needle) ||
    post.tags.some((tag) => tag.toLowerCase().includes(needle))
  );
}

const newestFirst = (a: Post, b: Post): number => b.publishedAt.localeCompare(a.publishedAt);

/**
 * In-memory implementation. Used in demo mode (no MONGODB_URI) and in tests.
 * Posts start with the launch issue; accounts, comments and reactions start empty.
 */
export function createMemoryRepos(initialPosts: Post[] = seedPosts): Repos {
  const posts = new Map<string, Post>(initialPosts.map((post) => [post.slug, post]));
  const users: UserRecord[] = [];
  const comments: CommentItem[] = [];
  /** key = kind:slug:userId */
  const reactions = new Set<string>();
  const subscribers = new Set<string>();

  const countReactions = (kind: string, slug: string): number =>
    [...reactions].filter((key) => key.startsWith(`${kind}:${slug}:`)).length;

  return {
    kind: "memory",

    users: {
      async create(input) {
        const user: UserRecord = { id: randomUUID(), createdAt: new Date().toISOString(), ...input };
        users.push(user);
        return user;
      },
      async findByEmail(email) {
        return users.find((user) => user.email === email) ?? null;
      },
      async findById(id) {
        return users.find((user) => user.id === id) ?? null;
      },
      async count() {
        return users.length;
      },
    },

    posts: {
      async list(query: PostQuery = {}) {
        const { category, q, page = 1, limit = 6 } = query;
        const matching = [...posts.values()]
          .filter((post) => !category || post.category === category)
          .filter((post) => !q || matchesQuery(post, q))
          .sort(newestFirst);
        const { page: current, pages } = pageOf(matching.length, page, limit);
        const start = (current - 1) * limit;
        return { items: matching.slice(start, start + limit), total: matching.length, page: current, pages };
      },
      async bySlug(slug) {
        return posts.get(slug) ?? null;
      },
      async upsert(post) {
        const created = !posts.has(post.slug);
        posts.set(post.slug, post);
        return { post, created };
      },
      async remove(slug) {
        return posts.delete(slug);
      },
      async count() {
        return posts.size;
      },
    },

    comments: {
      async listByPost(slug, options = {}) {
        const { limit = 50, offset = 0 } = options;
        return comments
          .filter((comment) => comment.slug === slug)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .slice(offset, offset + limit);
      },
      async countByPost(slug) {
        return comments.filter((comment) => comment.slug === slug).length;
      },
      async create(input) {
        const comment: CommentItem = { id: randomUUID(), createdAt: new Date().toISOString(), ...input };
        comments.push(comment);
        return comment;
      },
      async findById(id) {
        return comments.find((comment) => comment.id === id) ?? null;
      },
      async remove(id) {
        const index = comments.findIndex((comment) => comment.id === id);
        if (index === -1) return false;
        comments.splice(index, 1);
        return true;
      },
    },

    reactions: {
      async toggle(kind, slug, userId) {
        const key = `${kind}:${slug}:${userId}`;
        const active = !reactions.has(key);
        if (active) reactions.add(key);
        else reactions.delete(key);
        return { active, count: countReactions(kind, slug) };
      },
      async state(slug, userId) {
        return {
          likes: countReactions("like", slug),
          liked: userId ? reactions.has(`like:${slug}:${userId}`) : false,
          bookmarked: userId ? reactions.has(`bookmark:${slug}:${userId}`) : false,
        };
      },
      async bookmarkedSlugs(userId) {
        return [...reactions]
          .filter((key) => key.startsWith("bookmark:") && key.endsWith(`:${userId}`))
          .map((key) => key.split(":")[1]);
      },
    },

    subscribers: {
      async insertUnique(email) {
        const created = !subscribers.has(email);
        subscribers.add(email);
        return { created };
      },
      async count() {
        return subscribers.size;
      },
    },
  };
}
