import { posts as fallbackPosts } from "../content/posts";
import { createMemoryRepos } from "./db/memoryRepos";
import { getRepos, type PostPage, type PostQuery } from "./db";
import type { Post } from "../types";

/**
 * Data loaders for pages. If the database is unreachable they fall back to the built-in
 * launch issue, so a database outage never turns the whole magazine into an error page.
 */
const fallback = createMemoryRepos(fallbackPosts);

export async function loadPosts(query: PostQuery = {}): Promise<PostPage> {
  try {
    return await (await getRepos()).posts.list(query);
  } catch (error) {
    console.error("[posts] using built-in articles because the database failed:", error);
    return fallback.posts.list(query);
  }
}

export async function loadPost(slug: string): Promise<Post | null> {
  try {
    return await (await getRepos()).posts.bySlug(slug);
  } catch (error) {
    console.error("[posts] using built-in articles because the database failed:", error);
    return fallback.posts.bySlug(slug);
  }
}
