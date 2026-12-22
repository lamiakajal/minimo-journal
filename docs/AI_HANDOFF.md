# AI Handoff: Minimo

> Read this before changing the project. It is the project-specific part of the owner's master handoff.

## 0. Owner and working agreement

- **Owner:** Lamia Kajal. GitHub `lamiakajal`, website `lamiakajal.com`.
- **Language:** she writes in Bengali (often dictated, colloquial). Reply in Bengali. Code, comments, commit messages, README and docs stay in English.
- **She works on Windows (PowerShell, VS Code).** Give copy-paste commands. In PowerShell use `curl.exe` (not `curl`), `Copy-Item`, `Remove-Item`.
- **She wants:** professional, complete, full-stack work; exact files or exact edits; honesty about what was and was not verified.
- **Content rule:** no lorem ipsum and no dummy text. All copy is original English written for the site.
- **Every website is a separate project with its own repo, folder, design and speciality.** They must never look alike.
- **Each finished site is delivered as a zip** (project folder with its `.git` history inside, no remote configured). She unzips it, runs `npm install`, then pushes to a new empty GitHub repo.
- **SEO goal:** searching "Lamia Kajal" or `lamiakajal.com` should surface these projects. All sites carry her name in metadata, JSON-LD (`Person`, `sameAs`), `rel="author"` links, sitemap and robots.
- **Git style:** Conventional Commits, one small real change per commit, one feature per branch merged with `git merge --no-ff` (`Merge branch 'x' into main`), tags `v0.1.0`, `v0.5.0`, `v1.0.0`. Target about 200 commits per project. **Never backdate commits and never invent "Merge pull request #N" messages.**
- **Git identity used in every repo:** `Lamia Kajal <136801889+lamiakajal@users.noreply.github.com>`.

## 1. Environment facts (important for anyone continuing the work)

- The sandbox Claude works in has **no internet**: `npm install` and `next build` cannot run there. Because of this, work is verified in other ways (listed below) and the owner runs `npm install`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` on her computer. **Never claim `next build` passed unless it really ran.**
- Verification methods used: (1) TypeScript compiler with hand-written ambient stubs for packages that are not installed (React, Next, MongoDB/Mongoose), but with the **real Zod types**; (2) tests bundled with esbuild and run with `node --test`; (3) server-side rendering of every page with `react-dom/server`; (4) a **preview harness** that runs the real pages, the real compiled Tailwind CSS (Tailwind 4 core compiler) and the real API route handlers in headless Chromium (Playwright). The harness produced the screenshots, GIFs and the visual QA of Minimo (4 screen sizes x 2 editions, no overflow, no console errors).
- The working folder `/home/claude` can be reset at any time. Only `/mnt/user-data/outputs` survives, and files placed there may be re-encoded (images change), so do git work in `/home/claude/work` and keep zip checkpoints in outputs.
- `git` needs `git config --global --add safe.directory '*'` on mounted folders. Use `git config core.fileMode false` there.
- Google Fonts are loaded with a `<link>` in `layout` (not `next/font/google`) because a build-time font download failed in GitHub Actions. Keep it that way.

## 2. Project index

| # | Project | Folder / repo name | Language | Backend | Status |
| - | ------- | ------------------ | -------- | ------- | ------ |
| 1 | Lucid (SaaS theme landing page) | `lucid-fullstack-landing-page` | JavaScript | Next.js route handlers, JSON-file store, admin API key | delivered (already pushed by the owner) |
| 2 | Quick. (digital studio) | `quick-digital-studio` | TypeScript | Next.js route handlers, Store interface (MongoDB driver or JSON file), admin API key | delivered |
| 3 | Minimo (magazine) | `minimo-journal` | TypeScript | Next.js route handlers, Mongoose, JWT, Zod | delivered |
| 4 | Tinyone (app landing) | planned | TypeScript | planned: Express server | not started |
| 5 | E-School (school) | planned | TypeScript | planned: Express server | not started |

Original uploads: `lucid-landing-page.zip`, `1__Quick.zip`, `2__Minimo.zip`, `3__Tinyone.zip`, `4__E-School.zip` (static HTML/Bootstrap templates). The earlier `coding-school.zip` and Cat-Hermione assignment are separate topics.

## 3. Architecture decision for the next two sites

Tinyone and E-School will use **one repository with two folders**: `client/` (Next.js, TypeScript, Tailwind) and `server/` (Express, TypeScript, Mongoose, JWT, Zod), plus root scripts and one CI workflow. Reasons: one link, one README and one history for a portfolio; atomic commits that change API and UI together; the Express server is a visible, separate skill; client deploys to Vercel and server to Render/Railway independently. Two repositories only make sense for separate teams or release cycles. Lucid, Quick and Minimo stay as single Next.js full-stack apps unless the owner asks to convert them.

## 6. Minimo: `minimo-journal`

**What it is:** a black-and-white **editorial magazine** (lifestyle, photodiary, music, travel) rebuilt from the owner's template. It is a small publishing platform: articles in MongoDB, readers with accounts, likes, bookmarks and comments. TypeScript strict.
**Stack:** Next.js 16.3.8, React 19 with React Compiler, Tailwind CSS 4, **Mongoose** ^8.9, **Zod** ^3.25, react-icons, `tsx`. **Auth = custom JWT** (HS256, 70 lines, `src/lib/jwt.ts`) in an httpOnly cookie `minimo_session`, passwords hashed with **scrypt** (`src/lib/password.ts`). The owner said "Better Auth"; it was **not** used because its API could not be verified offline (offer to migrate later; `jose` is a drop-in for `jwt.ts`).

**Design (very different from Quick):** paper `#f7f4ee`, ink `#141414`, accent terracotta `#b4532a`; night edition warm black `#0e0e0f` with amber `#e0a36b`. Fonts: Playfair Display (display), Source Serif 4 (text), Ubuntu (labels). Tokens `paper, card, wash, ink, muted, rule, accent`. Logo: letter-spaced MINIM + aperture "O" (`public/images/logo*.svg`). Favicon: ink square with aperture. Photos are the owner's originals (`public/photos`, 420 px wide) plus two drawn SVG covers (`vinyl.svg`, `map.svg`).
**Pages:** `/` (cover story hero, ticker, latest stories grid, polaroid photo-diary carousel + lightbox, word-by-word pull quote, reader-letters carousel, contributors, Sunday letter), `/journal` (filter, search, load more), `/journal/[slug]` (drop cap, floating minutes-left pill, like/save/share, comments, related), `/photodiary` (masonry + lightbox), `/about`, `/login`, `/register`, `/account` (reading list), `/privacy`, `/terms`, contact-sheet `404`, error pages.
**Motion:** darkroom Preloader with big percentage and curtain wipe, `RouteProgress`, vertical `ScrollRail` (top hairline on phones), headline line masks, Ken Burns, rotating `CircularBadge` stamp (text fitted with `textLength`), outlined `Ticker`, floating polaroids, heart burst, Day/Night half-disc `ThemeToggle` (key `minimo-theme`), reduced-motion support.

**Backend (`src/app/api`):** `auth/register|login|logout|me`; `posts` (GET list with `category`, `q`, `page`, `limit`; POST admin upsert), `posts/[slug]` (GET with reactions, DELETE admin), `posts/[slug]/like|bookmark|comments`, `comments/[id]` (DELETE owner or admin), `me/bookmarks`, `newsletter`, `health`, `admin/stats`. Pipeline: same-origin, `requireUser/requireAdmin`, rate limit, Zod, repository, `withErrorHandling`.
**Data layer:** one `Repos` interface (`src/lib/db/types.ts`), two implementations tested by the **same contract tests**: `memoryRepos.ts` (demo mode when no `MONGODB_URI`, also used in tests) and `mongoRepos.ts` on Mongoose models. `mongoModels.ts` exposes only a small `LooseModel` surface to avoid Mongoose generics. The launch issue (`src/content`) is auto-inserted when the posts collection is empty; `npm run seed` also creates the admin from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. `src/lib/posts.ts` falls back to built-in articles if the database fails.
**SEO:** per-article metadata and `BlogPosting` JSON-LD, site JSON-LD (Person, Blog, WebSite with SearchAction), dynamic `sitemap.ts`, robots (account and auth pages disallowed), manifest. Default URL `https://minimo.lamiakajal.com`.
**Tests:** 48 (`npm test`): password, JWT (expiry, tampering, `alg:none`), validation, repository contract (memory and fake-Mongoose), theme script, every API flow.
**Docs:** README with real GIFs, screenshots, device mockup, Mermaid diagrams; `docs/` ARCHITECTURE, API, AUTH, MONGODB, DEPLOYMENT, DESIGN, SEO, CONTENT, GITHUB_SETUP, MEDIA; `scripts/capture-media.mjs` (Playwright) retakes screenshots.
**Git:** 217 commits, 26 branches, tags v0.1.0, v0.5.0, v1.0.0, v1.0.1. No `package-lock.json` in the zip.

**Change history (A to Z):** (1) analysed the template (monochrome photos, Playfair, categories as navigation); (2) typed content and 9 original articles (~2500 words), authors, letters, photo diary; (3) drew vinyl and map SVGs, logo, favicon, OG image; (4) backend core then routes then tests (48); (5) design system CSS, theme, UI primitives, loading and progress, auth UI, layout, home sections, journal, pages, SEO, docs, CI, in separate branches; (6) real browser QA with the preview harness found and fixed: stamp text overlapping itself and stamp positioned wrongly (Tailwind class conflict between `relative` and `absolute`), cover photo shorter than its column, section numbers with a gap, footer wordmark overflowing, uneven stories grid, polaroid row alignment, article text and drop cap too big on phones (all on `fix/*` branches, release v1.0.1); (7) README rewritten with recorded GIFs and screenshots.
**Known limits:** sample reader letters and contributors are invented (replace). Photos are small. Fonts fall back to system serif in the recordings (no internet there). Mongoose code verified with a fake, not a real Atlas cluster. Real `next build` not run in the sandbox.

## 8. Prompt to give another Claude

> You are a Principal Full-Stack Architect and Senior Code Reviewer. Read `PROJECT_HANDOFF.md` (or `docs/AI_HANDOFF.md` in the repo) first. The project is one of Lamia Kajal's separate websites; keep its style, stack and conventions. Before changing code, state what you will change. After changing, run what you can (type check, tests, render) and say honestly what you could not verify. Commit with Conventional Commits on a feature branch and merge with `--no-ff`; never backdate commits. Reply to the owner in Bengali, write code, comments and docs in English, give copy-paste PowerShell commands, and never use lorem ipsum.
