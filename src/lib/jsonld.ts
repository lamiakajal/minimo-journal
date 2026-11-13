import { authorById } from "../content/authors";
import type { Post } from "../types";
import { siteConfig } from "./site";

type JsonObject = Record<string, unknown>;

const { url, author, name, description } = siteConfig;

/** Structured data for the whole site: the publisher, the magazine and its search box. */
export function siteJsonLd(): JsonObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}/#editor`,
        name: author.name,
        url: author.website,
        sameAs: [author.github, author.website],
        jobTitle: "Founder and editor of Minimo",
      },
      {
        "@type": "Blog",
        "@id": `${url}/#magazine`,
        url,
        name,
        description,
        inLanguage: "en",
        publisher: { "@id": `${url}/#editor` },
        editor: { "@id": `${url}/#editor` },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: `${name} by ${author.name}`,
        inLanguage: "en",
        publisher: { "@id": `${url}/#editor` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${url}/journal?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/** Structured data for one article, so search engines can show its date, author and image. */
export function articleJsonLd(post: Post): JsonObject {
  const writer = authorById(post.authorId);
  const pageUrl = `${url}/journal/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: pageUrl,
    headline: post.title,
    description: post.excerpt,
    image: [`${url}${post.cover.src}`],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en",
    author: { "@type": "Person", name: writer.name },
    publisher: { "@id": `${url}/#editor` },
    isPartOf: { "@id": `${url}/#magazine` },
  };
}
