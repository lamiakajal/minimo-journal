import type { MetadataRoute } from "next";
import { loadPosts } from "../lib/posts";
import { siteConfig } from "../lib/site";

/** Every public page, including each article (read from the database, with a built-in fallback). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items } = await loadPosts({ limit: 100 });
  const base = siteConfig.url;
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/photodiary`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
  const articles: MetadataRoute.Sitemap = items.map((post) => ({
    url: `${base}/journal/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...articles];
}
