"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBookmark, FaHeart, FaLink, FaRegBookmark, FaRegHeart, FaTwitter } from "react-icons/fa";
import type { ReactionState } from "../../types";
import { useAuth } from "../auth/AuthProvider";

interface ReactionBarProps {
  slug: string;
  title: string;
}

interface DetailResponse {
  reactions?: ReactionState;
}
interface ToggleResponse {
  active?: boolean;
  count?: number;
}

const empty: ReactionState = { likes: 0, liked: false, bookmarked: false };

/**
 * Like, save for later and share. Counts load from the API; liking and saving need an account,
 * so signed-out visitors are sent to the sign-in page and brought back here afterwards.
 */
export default function ReactionBar({ slug, title }: ReactionBarProps) {
  const router = useRouter();
  const { user, status } = useAuth();
  const [state, setState] = useState<ReactionState>(empty);
  const [burst, setBurst] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Read the counts, and the viewer's own reactions once we know who they are
  useEffect(() => {
    if (status !== "ready") return undefined;
    let active = true;
    fetch(`/api/posts/${slug}`)
      .then((response) => response.json() as Promise<DetailResponse>)
      .then((body) => {
        if (active && body.reactions) setState(body.reactions);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [slug, status, user?.id]);

  const toggle = async (kind: "like" | "bookmark") => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/journal/${slug}`)}`);
      return;
    }
    setError("");

    // Optimistic update: the heart reacts immediately, and is corrected if the server disagrees
    const before = state;
    if (kind === "like") {
      setState({ ...state, liked: !state.liked, likes: state.likes + (state.liked ? -1 : 1) });
      if (!state.liked) setBurst((value) => value + 1);
    } else {
      setState({ ...state, bookmarked: !state.bookmarked });
    }

    try {
      const response = await fetch(`/api/posts/${slug}/${kind}`, { method: "POST" });
      const result = (await response.json().catch(() => ({}))) as ToggleResponse;
      if (!response.ok) throw new Error("request failed");
      setState((current) =>
        kind === "like"
          ? { ...current, liked: Boolean(result.active), likes: result.count ?? current.likes }
          : { ...current, bookmarked: Boolean(result.active) }
      );
    } catch {
      setState(before);
      setError("Could not save that. Please try again.");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copying is not available in this browser.");
    }
  };

  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}`;
  const buttonClass =
    "label group flex cursor-pointer items-center gap-2.5 border border-ink px-4 py-3 transition-colors duration-300 hover:bg-ink hover:text-paper active:scale-95";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => toggle("like")}
          aria-pressed={state.liked}
          aria-label={state.liked ? "Remove your like" : "Like this story"}
          className={buttonClass}
        >
          <span key={burst} className={`relative flex h-5 w-5 items-center justify-center ${burst > 0 && state.liked ? "burst animate-pop" : ""}`}>
            {state.liked ? <FaHeart aria-hidden="true" className="h-4 w-4 text-accent" /> : <FaRegHeart aria-hidden="true" className="h-4 w-4" />}
          </span>
          <span className="tabular-nums">{state.likes}</span>
        </button>

        <button
          type="button"
          onClick={() => toggle("bookmark")}
          aria-pressed={state.bookmarked}
          aria-label={state.bookmarked ? "Remove from your reading list" : "Save for later"}
          className={buttonClass}
        >
          {state.bookmarked ? <FaBookmark aria-hidden="true" className="h-4 w-4 text-accent" /> : <FaRegBookmark aria-hidden="true" className="h-4 w-4" />}
          {state.bookmarked ? "Saved" : "Save"}
        </button>

        <button type="button" onClick={copyLink} className={buttonClass}>
          <FaLink aria-hidden="true" className="h-4 w-4" />
          {copied ? "Link copied" : "Copy link"}
        </button>

        <a href={shareUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
          <FaTwitter aria-hidden="true" className="h-4 w-4" />
          Share
        </a>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-5 font-serif text-base italic text-muted">
        {error || (!user && status === "ready" ? "Sign in to like and save stories." : "")}
      </p>
    </div>
  );
}
