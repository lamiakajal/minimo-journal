# SEO Guide

The code contains everything search engines read directly from the site. Rankings also depend on things outside the
code, so follow the checklist.

## What is built in

| Feature | Where |
| ------- | ----- |
| Titles, descriptions, keywords (including "Lamia Kajal") | `src/app/layout.tsx`, `src/lib/site.ts` |
| Per-article metadata, Open Graph and Twitter cards | `src/app/journal/[slug]/page.tsx` |
| Structured data: Person, Blog, WebSite with search box, BlogPosting for each article | `src/lib/jsonld.ts` |
| Dynamic `sitemap.xml` (includes every article), `robots.txt`, web manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| Canonical URLs on every page, `noindex` on account pages | each page's `metadata` |
| `rel="author"` link to lamiakajal.com in the footer and about page | `Footer.tsx`, `about/page.tsx` |
| Server-rendered text, semantic headings, alt texts, fast images | all pages |

## Checklist after deploying

1. Set `NEXT_PUBLIC_SITE_URL` to the real address (for example `https://minimo.lamiakajal.com`) and redeploy.
2. Add the site in [Google Search Console](https://search.google.com/search-console), verify it
   (`GOOGLE_SITE_VERIFICATION`) and submit `/sitemap.xml`.
3. Link to Minimo from **lamiakajal.com** (a "Projects" page) and from your GitHub profile README and repository
   website field, always with the name "Lamia Kajal" in the link text. Links between your own sites tell Google they
   belong together.
4. Keep the name spelled the same everywhere.
5. Publish real stories regularly: new, specific content is the strongest ranking signal.
6. Check results with the [Rich Results Test](https://search.google.com/test/rich-results) and
   [PageSpeed Insights](https://pagespeed.web.dev).

## Be realistic

Nobody can guarantee a position in search results. New sites take days to weeks to be indexed, and a common name
competes with other people. Consistent links from your own profiles and a steady stream of real content help most.
