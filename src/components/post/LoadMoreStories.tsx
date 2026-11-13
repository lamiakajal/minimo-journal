"use client";

import { useState } from "react";
import type { Category, Post } from "../../types";
import StoryCard from "../ui/StoryCard";

interface LoadMoreStoriesProps {
  /** First page, rendered on the server. */
  initial: Post[];
  total: number;
  pages: number;
  pageSize: number;
  category?: Category;
  q?: string;
}

interface PageResponse {
  items?: Post[];
}

/** The story grid with a "Load more stories" button that fetches the next page from the API. */
export default function LoadMoreStories({ initial, total, pages, pageSize, category, q }: LoadMoreStoriesProps) {
  const [items, setItems] = useState<Post[]>(initial);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    setError("");

    const params = new URLSearchParams({ page: String(page + 1), limit: String(pageSize) });
    if (category) params.set("category", category);
    if (q) params.set("q", q);

    try {
      const response = await fetch(`/api/posts?${params.toString()}`);
      const result = (await response.json()) as PageResponse;
      if (!response.ok || !result.items) throw new Error("request failed");
      const next = result.items;
      setItems((current) => [...current, ...next.filter((post) => !current.some((item) => item.slug === post.slug))]);
      setPage((current) => current + 1);
    } catch {
      setError("Could not load more stories. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasMore = page < pages;

  return (
    <div>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((post, index) => (
          <div key={post.slug} className="animate-pop" style={{ animationDelay: `${(index % pageSize) * 70}ms` }}>
            <StoryCard post={post} priority={index < 3} />
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center gap-4 border-t border-rule pt-10">
        <p className="label text-muted">
          Showing {items.length} of {total} stories
        </p>
        {hasMore && (
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="label group inline-flex cursor-pointer items-center gap-3 border border-ink px-8 py-4 transition-colors duration-300 hover:bg-ink hover:text-paper disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? "Loading" : "Load more stories"}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </button>
        )}
        <p role="status" aria-live="polite" className="min-h-5 font-serif italic text-accent">
          {error}
        </p>
      </div>
    </div>
  );
}
