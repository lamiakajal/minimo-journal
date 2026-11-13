import type { Metadata } from "next";
import Link from "next/link";
import LoadMoreStories from "../../components/post/LoadMoreStories";
import Reveal from "../../components/ui/Reveal";
import { categories } from "../../content/categories";
import { loadPosts } from "../../lib/posts";
import { CATEGORIES, type Category } from "../../types";

const PAGE_SIZE = 6;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined): string | undefined => (Array.isArray(value) ? value[0] : value);
const parseCategory = (value: string | undefined): Category | undefined => CATEGORIES.find((item) => item === value);

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const category = parseCategory(first((await searchParams).category));
  const info = categories.find((item) => item.id === category);
  return {
    title: info ? `${info.label} stories` : "The journal",
    description: info ? info.blurb : "Every story published in Minimo: lifestyle, photodiary, music and travel.",
    alternates: { canonical: category ? `/journal?category=${category}` : "/journal" },
  };
}

export default async function JournalPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const category = parseCategory(first(params.category));
  const q = first(params.q)?.trim().slice(0, 80) || undefined;
  const info = categories.find((item) => item.id === category);

  const result = await loadPosts({ category, q, limit: PAGE_SIZE });

  const chip = (active: boolean) =>
    `label border px-4 py-2 transition-colors ${active ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"}`;

  return (
    <div className="px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="label animate-fade-up text-accent">The journal</p>
        <h1 className="animate-fade-up mt-4 text-5xl font-medium sm:text-7xl" style={{ animationDelay: "0.1s" }}>
          {q ? `Results for “${q}”` : info ? info.label : "Every story"}
        </h1>
        <p className="animate-fade-up mt-6 max-w-2xl text-xl text-muted" style={{ animationDelay: "0.2s" }}>
          {q
            ? `${result.total} ${result.total === 1 ? "story matches" : "stories match"} your search.`
            : info
              ? info.blurb
              : "Slow mornings, festival fields, quiet records and long roads. Everything we have published, newest first."}
        </p>

        <Reveal className="mt-10 flex flex-col gap-6 border-y border-rule py-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by section" className="flex flex-wrap gap-2">
            <Link href="/journal" className={chip(!category)}>
              All
            </Link>
            {categories.map((item) => (
              <Link key={item.id} href={`/journal?category=${item.id}`} className={chip(category === item.id)} aria-current={category === item.id ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <form action="/journal" role="search" className="flex items-center gap-3 lg:w-96">
            {category && <input type="hidden" name="category" value={category} />}
            <label htmlFor="story-search" className="sr-only">
              Search stories
            </label>
            <input
              id="story-search"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Search the journal"
              className="min-w-0 flex-1 border-b border-ink bg-transparent px-1 py-2 font-serif text-lg placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
            <button type="submit" className="label cursor-pointer transition-colors hover:text-accent">
              Search
            </button>
          </form>
        </Reveal>

        <div className="mt-14">
          {result.items.length > 0 ? (
            <LoadMoreStories
              key={`${category ?? "all"}-${q ?? ""}`}
              initial={result.items}
              total={result.total}
              pages={result.pages}
              pageSize={PAGE_SIZE}
              category={category}
              q={q}
            />
          ) : (
            <div className="border border-rule p-12 text-center">
              <p className="font-display text-3xl font-medium italic">Nothing here yet.</p>
              <p className="mt-3 text-lg text-muted">Try another word, or browse every story.</p>
              <Link href="/journal" className="label link-sweep mt-6 inline-block">
                See all stories
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
