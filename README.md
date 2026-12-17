<div align="center">

<img src="docs/images/devices.png" alt="Minimo on desktop, tablet and phone, in the day and night editions" width="100%" />

# Minimo

**A quiet, black-and-white magazine about lifestyle, photography, music and slow travel.**
A full-stack Next.js app with TypeScript, MongoDB (Mongoose), JWT sign-in, a day and a night edition and a lot of careful motion.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![CI](https://img.shields.io/github/actions/workflow/status/lamiakajal/minimo-journal/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/lamiakajal/minimo-journal/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[Live site](https://minimo.lamiakajal.com) · [Report a bug](https://github.com/lamiakajal/minimo-journal/issues/new?template=bug_report.md) · [Request a feature](https://github.com/lamiakajal/minimo-journal/issues/new?template=feature_request.md)

</div>

Designed and developed by **[Lamia Kajal](https://github.com/lamiakajal)** · [lamiakajal.com](https://lamiakajal.com)

<details>
<summary><b>Table of contents</b></summary>

- [See it in motion](#-see-it-in-motion)
- [Screenshots](#-screenshots)
- [What makes Minimo special](#-what-makes-minimo-special)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [API at a glance](#-api-at-a-glance)
- [Project structure](#-project-structure)
- [Quality](#-quality)
- [Roadmap](#-roadmap)
- [Deployment](#-deployment) · [SEO](#-seo) · [Contributing](#-contributing) · [License](#-license)

</details>

---

## 🎬 See it in motion

Everything below is the real site running in a browser, recorded as it is.

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/media/loading.gif" alt="The darkroom loading screen counting up to 100 percent, then wiping away to reveal the cover" /><br /><sub><b>Darkroom loading screen</b> with a live percentage and a curtain wipe</sub></td>
    <td width="50%" align="center"><img src="docs/media/theme.gif" alt="Switching between the day and night editions" /><br /><sub><b>Day and Night editions</b>, one click, no flash</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/media/reader.gif" alt="Creating an account, liking and saving a story and writing a comment" /><br /><sub><b>Reader flow:</b> sign up, like, save and comment (JWT session)</sub></td>
    <td width="50%" align="center"><img src="docs/media/mobile.gif" alt="The mobile menu, scrolling and the night edition on a phone" /><br /><sub><b>On a phone:</b> full-screen menu, swipeable polaroids, night edition</sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/media/tour.gif" alt="A scroll tour through the home page" width="80%" />
  <br /><sub><b>A scroll tour</b>: headline masks, tickers, polaroid carousel, word-by-word pull quote and the vertical scroll rail</sub>
</div>

---

## 📸 Screenshots

| Day edition | Night edition |
| ----------- | ------------- |
| ![Home, day](docs/images/screens/home-light.png) | ![Home, night](docs/images/screens/home-night.png) |
| ![An article with a drop cap](docs/images/screens/article.png) | ![The journal with filters and search](docs/images/screens/journal.png) |
| ![Photo diary lightbox](docs/images/screens/photodiary-lightbox.png) | ![About page, night](docs/images/screens/about.png) |

<table>
  <tr>
    <td align="center"><img src="docs/images/screens/mobile-light.png" width="200" alt="Phone, day" /><br /><sub>Phone, day</sub></td>
    <td align="center"><img src="docs/images/screens/mobile-night.png" width="200" alt="Phone, night" /><br /><sub>Phone, night</sub></td>
    <td align="center"><img src="docs/images/screens/mobile-menu.png" width="200" alt="Phone menu" /><br /><sub>Full-screen menu</sub></td>
    <td align="center"><img src="docs/images/screens/tablet.png" width="240" alt="Tablet" /><br /><sub>Tablet</sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/images/screens/notfound.png" width="70%" alt="The 404 page: a contact sheet where one frame never developed" />
  <br /><sub>The 404 page: a contact sheet where one frame never developed</sub>
</div>

> The screenshots and recordings were captured from the real components, styles and API handlers running in headless Chromium.
> Typefaces fall back to system serifs in that environment; with Google Fonts the headlines use Playfair Display.
> See [docs/MEDIA.md](docs/MEDIA.md) to recapture them from your own `npm run dev`.

---

## ✨ What makes Minimo special

Most portfolio sites are a page of cards. Minimo is a small **publishing platform** that happens to look like a printed magazine.

- **A real journal.** Articles live in MongoDB, with categories, search, pagination ("Load more"), reading time, related stories and a table of contents on the cover.
- **Readers, not just visitors.** Sign up, then like stories, save them to a reading list and join the conversation. Sessions use **JWT in an httpOnly cookie**.
- **Day and Night editions.** Two hand-tuned palettes (warm paper and black ink, or warm black and amber), no flash on load, and it follows your system setting until you choose.
- **Editorial motion.** A "darkroom" loading screen with a live percentage, headlines that slide up from behind a mask, slow Ken Burns photographs, a turning round stamp, endless outlined tickers, swipeable polaroids, a pull quote whose words fade in one by one and a vertical scroll rail with a pulsing dot.
- **Works without a database.** No `MONGODB_URI`? Minimo starts in demo mode with an in-memory database, so you can try everything in one command.

![Day and night palettes](docs/images/palette.png)

---

## 🧭 Features

**Reading experience**

- Home page: cover story, table of contents, ticker, latest stories grid, photo diary carousel with lightbox, pull quote, reader letters carousel, contributors and the Sunday newsletter.
- `/journal`: filter by section, search, load more. `/journal/[slug]`: drop cap, quotes, floating "minutes left" pill, like and save, share, comments, author card and related stories.
- `/photodiary`: masonry gallery with a full-screen viewer (keyboard and touch friendly).
- `/about`, `/privacy`, `/terms`, a contact-sheet style **404 page** and friendly error pages.

**Accounts and API**

- Register, sign in and sign out with Zod validation, scrypt password hashing and a hand-written, tested HS256 JWT.
- Likes, bookmarks and comments (readers delete their own, administrators delete any).
- Administrators publish or remove articles through the API.
- Rate limiting, same-origin checks, honeypot spam trap, request size limits and security headers.

**Quality**

- Strict TypeScript, ESLint, **48 automated tests** (JWT, passwords, validation, both database layers, every API flow) and a GitHub Actions pipeline.
- Accessible: skip link, labelled forms, keyboard navigation, focus styles and full `prefers-reduced-motion` support.
- SEO: metadata, Open Graph, per-article structured data (`BlogPosting`), search box markup, dynamic `sitemap.xml`, `robots.txt` and a web manifest.

---

## 🏗️ Architecture

```mermaid
flowchart LR
  Browser["Browser"] --> Next["Next.js App Router"]
  Next --> Pages["Pages<br/>Server Components + client islands"]
  Next --> API["API route handlers"]
  API --> Guard["Same-origin check<br/>Rate limit<br/>Zod validation"]
  Guard --> Auth["JWT cookie check"]
  Auth --> Repos{"getRepos()"}
  Repos -- "MONGODB_URI set" --> Mongo[("MongoDB<br/>via Mongoose")]
  Repos -- "otherwise" --> Memory[("In-memory<br/>demo database")]
```

```mermaid
sequenceDiagram
  participant R as Reader
  participant B as Browser
  participant A as /api/auth/login
  participant D as Database
  R->>B: Email and password
  B->>A: POST (JSON)
  A->>A: Validate with Zod, rate limit
  A->>D: Find user by email
  A->>A: Verify with scrypt (constant time)
  A-->>B: 200 and Set-Cookie minimo_session (httpOnly JWT)
  B->>A: Any later request (cookie sent automatically)
  A->>A: Verify HS256 signature and expiry
  A->>D: Load the user again (deleted accounts lose access)
  A-->>B: Personalised response
```

Two database implementations sit behind one interface and pass the **same contract tests**. More in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/AUTH.md](docs/AUTH.md).

---

## 🛠️ Tech stack

| Area | Technology |
| ---- | ---------- |
| Framework | Next.js 16 (App Router), React 19 with React Compiler |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 and hand-written CSS keyframes |
| Database | MongoDB with Mongoose (in-memory demo database as a fallback) |
| Auth | JWT (HS256, httpOnly cookie), scrypt password hashing |
| Validation | Zod |
| Tests | `node:test` with `tsx` |
| CI/CD | GitHub Actions and Vercel |

---

## 🚀 Getting started

**Requirements:** Node.js 22 or newer.

```bash
# 1. Clone and install
git clone https://github.com/lamiakajal/minimo-journal.git
cd minimo-journal
npm install

# 2. Create your environment file and generate a JWT secret
cp .env.example .env.local
npm run keygen          # paste the JWT_SECRET line into .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without `MONGODB_URI` the site runs in **demo mode**: accounts, likes and comments live in memory and disappear when the server restarts. To keep them, follow [docs/MONGODB.md](docs/MONGODB.md), then run `npm run seed` once.

### Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Check types with TypeScript |
| `npm test` | Run the test suite |
| `npm run seed` | Publish the launch issue and create the administrator |
| `npm run keygen` | Print a random `JWT_SECRET` |

### Environment variables

| Variable | Required | Description |
| -------- | -------- | ----------- |
| `JWT_SECRET` | production | At least 32 characters. Signs login tokens |
| `MONGODB_URI` | production | MongoDB connection string. Empty = demo mode |
| `MONGODB_DB` | optional | Database name (default `minimo`) |
| `NEXT_PUBLIC_SITE_URL` | recommended | Public URL for canonical links and the sitemap |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for `npm run seed` | Creates the administrator account |
| `SESSION_DAYS` | optional | Login lifetime in days (default 7) |
| `RATE_LIMIT_MAX` | optional | Write requests per minute per IP (default 10) |
| `GOOGLE_SITE_VERIFICATION` | optional | Google Search Console token |

---

## 📡 API at a glance

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/auth/register` · `/login` · `/logout` | Account and session |
| GET | `/api/auth/me` | The signed-in user (or `null`) |
| GET | `/api/posts` | List articles (`category`, `q`, `page`, `limit`) |
| POST | `/api/posts` | Publish an article (administrator) |
| GET · DELETE | `/api/posts/:slug` | Read an article with its reactions · remove it (administrator) |
| POST | `/api/posts/:slug/like` · `/bookmark` | Toggle a reaction (signed in) |
| GET · POST | `/api/posts/:slug/comments` | Read comments · add one (signed in) |
| DELETE | `/api/comments/:id` | Delete your comment |
| GET | `/api/me/bookmarks` | Your reading list |
| POST | `/api/newsletter` | Join the Sunday letter |
| GET | `/api/health` · `/api/admin/stats` | Health · totals (administrator) |

Full reference with examples: [docs/API.md](docs/API.md). How sign-in works: [docs/AUTH.md](docs/AUTH.md).

---

## 📂 Project structure

```text
minimo-journal/
├── .github/                   # CI, issue and pull request templates
├── docs/                      # Architecture, API, auth, MongoDB, design, SEO, media and deployment guides
├── public/                    # Photographs, illustrations, logo and Open Graph image
├── scripts/                   # seed.ts, generate-secret.mjs, capture-media.mjs
├── src/
│   ├── app/                   # Routes: pages, API route handlers, SEO files
│   ├── components/
│   │   ├── home/              # Hero, ticker, stories grid, carousels, quote, newsletter
│   │   ├── post/              # Article body, reactions, comments, reading progress
│   │   ├── auth/              # AuthProvider, forms
│   │   ├── layout/            # Masthead, footer, legal page
│   │   ├── ui/                # Preloader, scroll rail, reveal, lightbox, cards ...
│   │   └── seo/               # JSON-LD
│   ├── content/               # Launch issue: articles, photo diary, letters, authors
│   ├── lib/                   # Config, JWT, passwords, validation, HTTP helpers, db layer
│   └── types/                 # Shared TypeScript types
└── tests/                     # Unit and API tests
```

More in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DESIGN.md](docs/DESIGN.md).

---

## ✅ Quality

| Check | What it covers |
| ----- | -------------- |
| `npm test` | 48 tests: JWT (expiry, tampering, `alg: none`), scrypt, Zod schemas, both database implementations through one contract, every API flow including admin and rate limits |
| `npm run typecheck` | Strict TypeScript across the app, tests and scripts |
| `npm run lint` | ESLint with the Next.js and TypeScript rule sets |
| Visual QA | Every page was checked at 390, 820, 1280 and 1920 px in both editions: no horizontal overflow and no console errors |
| Accessibility | Skip link, labelled fields, focus rings, `aria-*` on custom controls, reduced-motion support |

---

## 🗺️ Roadmap

- [ ] Rich-text editor for administrators (today articles are published through the API or `src/content`)
- [ ] Email delivery for the Sunday letter
- [ ] Article drafts and scheduled publishing
- [ ] Self-hosted fonts option
- [ ] Optional Better Auth / OAuth providers

Ideas and pull requests are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## ☁️ Deployment

Deploy on [Vercel](https://vercel.com), add the environment variables and a MongoDB Atlas database. Step by step: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

---

## 🔎 SEO

The site is prepared so that searches for **Lamia Kajal** and for Minimo find it: names in metadata and structured data, `rel="author"` links, article markup and a dynamic sitemap. Checklist: [docs/SEO.md](docs/SEO.md).

---

## 🤝 Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Security issues: [SECURITY.md](SECURITY.md).

---

## 📄 License

Released under the [MIT License](LICENSE). The photographs in `public/photos` come from the original Minimo template; replace them with your own before publishing commercially.

<div align="center">

**Designed & developed by [Lamia Kajal](https://github.com/lamiakajal)**

</div>
