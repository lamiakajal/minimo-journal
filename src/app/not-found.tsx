import type { Metadata } from "next";
import ArrowLink from "../components/ui/ArrowLink";
import GoBackButton from "../components/ui/GoBackButton";
import StoryCard from "../components/ui/StoryCard";
import { loadPosts } from "../lib/posts";

export const metadata: Metadata = {
  title: "404 - Frame not found",
  description: "The page you are looking for does not exist or has moved.",
};

const frames = ["1A", "2A", "3A", "4A", "5A", "6A", "7A", "8A"];

export default async function NotFound() {
  const { items } = await loadPosts({ limit: 3 });

  return (
    <div className="px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-7xl">
        {/* A contact sheet where one frame never developed */}
        <ul aria-hidden="true" className="grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
          {frames.map((frame, index) => (
            <li
              key={frame}
              className={`relative flex aspect-[3/2] items-end border border-ink p-2 ${index === 3 ? "bg-ink text-paper" : "bg-wash"}`}
            >
              <span className="label text-[0.6rem]">{frame}</span>
              {index === 3 && <span className="animate-flicker absolute inset-0 flex items-center justify-center font-display text-3xl font-medium italic sm:text-4xl">404</span>}
              {index !== 3 && <span className="grain absolute inset-0" />}
            </li>
          ))}
        </ul>

        <p className="label animate-fade-up mt-14 text-accent">Exposure 404</p>
        <h1 className="animate-fade-up mt-4 max-w-4xl text-5xl font-medium leading-[1.04] sm:text-7xl" style={{ animationDelay: "0.1s" }}>
          This page did not develop.
        </h1>
        <p className="animate-fade-up mt-8 max-w-2xl text-xl text-muted" style={{ animationDelay: "0.25s" }}>
          The address may have been mistyped, or the story has moved to another page. Nothing is lost: the rest of the issue
          is exactly where you left it.
        </p>

        <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.4s" }}>
          <ArrowLink href="/">Back to the cover</ArrowLink>
          <GoBackButton />
        </div>

        {items.length > 0 && (
          <section className="mt-24 border-t border-ink pt-12" aria-labelledby="notfound-latest">
            <h2 id="notfound-latest" className="text-3xl font-medium sm:text-4xl">
              While you are here
            </h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((post) => (
                <StoryCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
