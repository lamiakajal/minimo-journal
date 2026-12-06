import { categories } from "../../content/categories";
import ArrowLink from "../ui/ArrowLink";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import StoryCard from "../ui/StoryCard";
import Link from "next/link";
import type { Post } from "../../types";

interface LatestStoriesProps {
  posts: Post[];
}

/** An uneven editorial grid: one large story, three small ones beside it, then a row of three. */
export default function LatestStories({ posts }: LatestStoriesProps) {
  const [lead, ...rest] = posts;
  const side = rest.slice(0, 3);
  const row = rest.slice(3, 6);

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="01 · Latest"
          title="Latest stories"
          action={<ArrowLink href="/journal" variant="text">All stories</ArrowLink>}
        />

        <Reveal className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/journal?category=${category.id}`}
              className="label border border-rule px-4 py-2 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {category.label}
            </Link>
          ))}
        </Reveal>

        {lead && (
          <div className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <StoryCard post={lead} variant="feature" />
            </Reveal>
            <div className="flex flex-col gap-8 lg:col-span-5">
              {side.map((post, index) => (
                <Reveal key={post.slug} delay={index * 120} className="border-t border-rule pt-8">
                  <StoryCard post={post} variant="compact" />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {row.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
            {row.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 120}>
                <StoryCard post={post} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
