import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Comments from "../../../components/post/Comments";
import PostBody from "../../../components/post/PostBody";
import ReactionBar from "../../../components/post/ReactionBar";
import ReadingProgress from "../../../components/post/ReadingProgress";
import JsonLd from "../../../components/seo/JsonLd";
import ArrowLink from "../../../components/ui/ArrowLink";
import LineReveal from "../../../components/ui/LineReveal";
import Reveal from "../../../components/ui/Reveal";
import StoryCard from "../../../components/ui/StoryCard";
import { authorById } from "../../../content/authors";
import { categoryLabel, formatDate, splitIntoLines } from "../../../lib/format";
import { articleJsonLd } from "../../../lib/jsonld";
import { loadPost, loadPosts } from "../../../lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Articles are generated on demand and refreshed every five minutes
export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { items } = await loadPosts({ limit: 100 });
  return items.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return { title: "Story not found" };

  const writer = authorById(post.authorId);
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: writer.name }],
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: [{ url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.cover.src] },
  };
}

export default async function StoryPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) notFound();

  const writer = authorById(post.authorId);
  const related = (await loadPosts({ category: post.category, limit: 4 })).items.filter((item) => item.slug !== post.slug).slice(0, 3);
  const isSvg = post.cover.src.endsWith(".svg");

  return (
    <article>
      <JsonLd data={articleJsonLd(post)} />
      <ReadingProgress targetId="article-body" minutes={post.readMinutes} />

      <header className="px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p className="label animate-fade-up">
            <Link href={`/journal?category=${post.category}`} className="link-sweep text-accent">
              {categoryLabel(post.category)}
            </Link>
            <span className="mx-3 text-muted">·</span>
            <span className="text-muted">{formatDate(post.publishedAt)}</span>
          </p>
          <LineReveal
            as="h1"
            lines={splitIntoLines(post.title, 3)}
            className="mt-6 text-5xl font-medium leading-[1.04] sm:text-7xl"
          />
          <p className="animate-fade-up mx-auto mt-8 max-w-2xl text-xl text-muted sm:text-2xl" style={{ animationDelay: "0.5s" }}>
            {post.excerpt}
          </p>
          <div className="animate-fade-up mt-10 flex items-center justify-center gap-4" style={{ animationDelay: "0.65s" }}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-lg text-paper" aria-hidden="true">
              {writer.initials}
            </span>
            <p className="label text-left">
              By {writer.name}
              <span className="block text-muted">{post.readMinutes} min read</span>
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative aspect-[4/3] overflow-hidden bg-wash sm:aspect-[16/9]">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            priority
            unoptimized={isSvg}
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="animate-kenburns h-full w-full object-cover"
          />
          <span aria-hidden="true" className="grain absolute inset-0" />
        </div>
      </div>

      <div className="px-5 sm:px-8">
        <div id="article-body" className="mx-auto mt-16 max-w-2xl">
          <PostBody blocks={post.body} />

          {post.tags.length > 0 && (
            <ul className="mt-14 flex flex-wrap gap-2" aria-label="Topics">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link href={`/journal?q=${encodeURIComponent(tag)}`} className="label border border-rule px-3 py-1.5 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mx-auto mt-12 max-w-2xl border-y border-ink py-8">
          <ReactionBar slug={post.slug} title={post.title} />
        </div>

        <aside className="mx-auto mt-12 flex max-w-2xl gap-6" aria-label="About the author">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-ink font-display text-2xl italic" aria-hidden="true">
            {writer.initials}
          </span>
          <div>
            <p className="label text-accent">Written by</p>
            <h2 className="mt-1 text-2xl font-medium">{writer.name}</h2>
            <p className="label mt-1 text-muted">{writer.role}</p>
            <p className="mt-3 text-muted">{writer.bio}</p>
          </div>
        </aside>

        <div className="mx-auto mt-20 max-w-2xl">
          <Comments slug={post.slug} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28 border-t border-ink px-5 py-20 sm:px-8" aria-labelledby="related-title">
          <div className="mx-auto max-w-7xl">
            <Reveal className="flex items-end justify-between gap-4">
              <h2 id="related-title" className="text-4xl font-medium sm:text-5xl">
                Keep reading
              </h2>
              <ArrowLink href={`/journal?category=${post.category}`} variant="text">
                More {categoryLabel(post.category).toLowerCase()}
              </ArrowLink>
            </Reveal>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 120}>
                  <StoryCard post={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
