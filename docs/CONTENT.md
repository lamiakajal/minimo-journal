# Writing and Publishing Content

## Option 1: edit the launch issue

Articles live in `src/content/posts.ts`. Each one is a list of blocks:

```ts
define({
  slug: "my-first-story",            // becomes /journal/my-first-story
  title: "My first story",
  excerpt: "Shown on cards, in search results and in link previews.",
  category: "lifestyle",             // lifestyle | photodiary | music | travel
  cover: { src: "/photos/box-2.jpg", alt: "Describe the photograph", width: 420, height: 280 },
  authorId: "lamia",                 // see src/content/authors.ts
  publishedAt: "2026-11-09",
  tags: ["mornings"],
  featured: false,                   // the featured article becomes the cover story
  body: [
    { type: "p", text: "A paragraph." },
    { type: "h2", text: "A subheading" },
    { type: "quote", text: "A pull quote.", cite: "Someone" },
    { type: "image", src: "/photos/box-1.jpg", alt: "…", caption: "…" },
  ],
}),
```

`readMinutes` is calculated automatically. With MongoDB connected, run `npm run seed` to add new articles to the database.

## Option 2: the API

Administrators can publish and remove articles without touching code. See the example in [AUTH.md](AUTH.md).

## Photographs

Put images in `public/photos`. Use the real width and height in the article, and write a meaningful `alt` text.
The template photographs are small (420 px wide) and look best at card size; use larger originals (1600 px or more)
for cover images.

## Photo diary, letters and contributors

Edit `src/content/photodiary.ts`, `letters.ts` and `authors.ts`. The reader letters and contributors that ship with the
project are **samples**: replace them with real people before publishing.
