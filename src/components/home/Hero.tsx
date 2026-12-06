import Image from "next/image";
import Link from "next/link";
import ArrowLink from "../ui/ArrowLink";
import CircularBadge from "../ui/CircularBadge";
import LineReveal from "../ui/LineReveal";
import { authorName, categoryLabel, pad, splitIntoLines } from "../../lib/format";
import type { Post } from "../../types";

interface HeroProps {
  /** The cover story. */
  post: Post;
  /** Three more stories listed under "In this issue". */
  picks: Post[];
}

/** The cover of the magazine: one big story, a slowly zooming photograph and a short table of contents. */
export default function Hero({ post, picks }: HeroProps) {
  return (
    <section className="px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 flex flex-col justify-between gap-12 lg:order-1 lg:col-span-5">
          <div>
            <p className="label animate-fade-up text-accent">Cover story · {categoryLabel(post.category)}</p>
            <LineReveal
              as="h1"
              lines={splitIntoLines(post.title, 2)}
              className="mt-5 text-[2.75rem] font-medium leading-[1.02] sm:text-6xl lg:text-7xl"
            />
            <p className="animate-fade-up mt-7 max-w-md text-xl text-muted" style={{ animationDelay: "0.5s" }}>
              {post.excerpt}
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: "0.65s" }}>
              <ArrowLink href={`/journal/${post.slug}`}>Read the story</ArrowLink>
              <span className="label text-muted">
                By {authorName(post.authorId)} · {post.readMinutes} min read
              </span>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "0.8s" }}>
            <p className="label border-b border-ink pb-3">In this issue</p>
            <ol>
              {picks.map((pick, index) => (
                <li key={pick.slug} className="border-b border-rule">
                  <Link href={`/journal/${pick.slug}`} className="group flex items-baseline gap-4 py-4">
                    <span className="label text-accent">{pad(index + 1)}</span>
                    <span className="flex-1 font-display text-xl font-medium transition-transform duration-300 group-hover:translate-x-2">
                      {pick.title}
                    </span>
                    <span className="label hidden text-muted sm:inline">{categoryLabel(pick.category)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-7 lg:min-h-[40rem]">
          <Link href={`/journal/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-wash sm:aspect-[16/11] lg:absolute lg:inset-0 lg:aspect-auto" aria-label={post.title}>
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="animate-kenburns h-full w-full object-cover"
            />
            <span aria-hidden="true" className="grain absolute inset-0" />
          </Link>
          <p className="label absolute right-0 top-0 bg-paper px-4 py-2">Nº 47</p>
          <CircularBadge className="absolute -bottom-10 left-3 h-28 w-28 rounded-full bg-paper sm:-left-12 sm:h-36 sm:w-36" />
        </div>
      </div>
    </section>
  );
}
