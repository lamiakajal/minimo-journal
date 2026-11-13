import Image from "next/image";
import Link from "next/link";
import { authorName, categoryLabel, formatShortDate } from "../../lib/format";
import type { Post } from "../../types";

export type StoryVariant = "feature" | "standard" | "compact";

interface StoryCardProps {
  post: Post;
  variant?: StoryVariant;
  priority?: boolean;
  className?: string;
}

/** One article teaser. The whole card is a link; the photo zooms and a round "Read" tab slides in on hover. */
export default function StoryCard({ post, variant = "standard", priority = false, className = "" }: StoryCardProps) {
  const isSvg = post.cover.src.endsWith(".svg");
  const compact = variant === "compact";
  const feature = variant === "feature";

  return (
    <Link
      href={`/journal/${post.slug}`}
      className={`group block ${compact ? "grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr]" : ""} ${className}`}
    >
      <div className={`relative overflow-hidden bg-wash ${compact ? "aspect-[4/3]" : feature ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[3/2]"}`}>
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          width={post.cover.width}
          height={post.cover.height}
          priority={priority}
          unoptimized={isSvg}
          sizes={feature ? "(min-width: 1024px) 58vw, 100vw" : compact ? "144px" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <span aria-hidden="true" className="grain absolute inset-0" />
        {!compact && (
          <span
            aria-hidden="true"
            className="label absolute bottom-4 right-4 flex h-16 w-16 translate-y-3 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          >
            Read
          </span>
        )}
      </div>

      <div className={compact ? "" : "mt-5"}>
        <p className="label flex flex-wrap items-center gap-x-3 text-muted">
          <span className="text-accent">{categoryLabel(post.category)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatShortDate(post.publishedAt)}</span>
          {!compact && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </>
          )}
        </p>
        <h3
          className={`mt-2 font-medium ${feature ? "text-3xl sm:text-4xl" : compact ? "text-lg leading-snug sm:text-xl" : "text-2xl"}`}
        >
          <span className="link-sweep">{post.title}</span>
        </h3>
        {!compact && <p className={`mt-3 text-muted ${feature ? "max-w-xl text-lg" : ""}`}>{post.excerpt}</p>}
        {!compact && <p className="label mt-4 text-ink">By {authorName(post.authorId)}</p>}
      </div>
    </Link>
  );
}
