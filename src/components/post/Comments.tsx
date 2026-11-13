"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { formatShortDate } from "../../lib/format";
import type { CommentItem } from "../../types";
import { useAuth } from "../auth/AuthProvider";

interface CommentsProps {
  slug: string;
}

interface ListResponse {
  items?: CommentItem[];
  total?: number;
}
interface CreateResponse {
  comment?: CommentItem;
  error?: string;
  details?: Record<string, string>;
}

const MAX = 1000;

/** Public comments. Anyone can read; signed-in readers can write and delete their own. */
export default function Comments({ slug }: CommentsProps) {
  const { user, status } = useAuth();
  const [items, setItems] = useState<CommentItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`/api/posts/${slug}/comments`)
      .then((response) => response.json() as Promise<ListResponse>)
      .then((result) => {
        if (!active) return;
        setItems(result.items ?? []);
        setTotal(result.total ?? 0);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");

    try {
      const response = await fetch(`/api/posts/${slug}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const result = (await response.json().catch(() => ({}))) as CreateResponse;
      if (!response.ok || !result.comment) {
        setError(result.details?.body ?? result.error ?? "Your comment could not be posted.");
        return;
      }
      setItems((current) => [result.comment as CommentItem, ...current]);
      setTotal((current) => current + 1);
      setBody("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const remove = async (id: string) => {
    const response = await fetch(`/api/comments/${id}`, { method: "DELETE" });
    if (response.ok) {
      setItems((current) => current.filter((item) => item.id !== id));
      setTotal((current) => Math.max(0, current - 1));
    }
  };

  return (
    <section aria-labelledby="comments-title">
      <h2 id="comments-title" className="text-3xl font-medium sm:text-4xl">
        Conversation <span className="text-muted">({total})</span>
      </h2>

      {status === "ready" && user ? (
        <form onSubmit={submit} className="mt-8">
          <label htmlFor="comment-body" className="label">
            Add to the conversation as {user.name}
          </label>
          <textarea
            id="comment-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={4}
            maxLength={MAX}
            required
            placeholder="What did this story make you think of?"
            className="mt-3 w-full resize-y border border-ink bg-transparent p-4 font-serif text-lg placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
          <div className="mt-3 flex items-center justify-between gap-4">
            <p role="status" aria-live="polite" className="font-serif italic text-accent">
              {error}
            </p>
            <div className="flex items-center gap-5">
              <span className="label tabular-nums text-muted">
                {body.length}/{MAX}
              </span>
              <button
                type="submit"
                disabled={sending}
                className="label cursor-pointer bg-ink px-6 py-3 text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Posting" : "Post comment"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <p className="mt-6 border border-rule p-6 font-serif text-lg text-muted">
          <Link href={`/login?next=${encodeURIComponent(`/journal/${slug}`)}`} className="link-sweep text-ink">
            Sign in
          </Link>{" "}
          or{" "}
          <Link href={`/register?next=${encodeURIComponent(`/journal/${slug}`)}`} className="link-sweep text-ink">
            create a free account
          </Link>{" "}
          to join the conversation.
        </p>
      )}

      <ul className="mt-10 divide-y divide-rule">
        {items.map((comment) => (
          <li key={comment.id} className="animate-fade-up flex gap-4 py-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg text-paper" aria-hidden="true">
              {comment.authorName.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="label flex flex-wrap items-center gap-x-3">
                <span>{comment.authorName}</span>
                <span className="text-muted">{formatShortDate(comment.createdAt)}</span>
                {user && (user.id === comment.userId || user.role === "admin") && (
                  <button type="button" onClick={() => remove(comment.id)} className="cursor-pointer text-accent transition-opacity hover:opacity-70">
                    Delete
                  </button>
                )}
              </p>
              <p className="mt-2 whitespace-pre-line text-lg">{comment.body}</p>
            </div>
          </li>
        ))}
      </ul>
      {loaded && items.length === 0 && <p className="mt-8 font-serif text-lg italic text-muted">No comments yet. Be the first to say something kind.</p>}
    </section>
  );
}
