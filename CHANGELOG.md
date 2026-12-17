# Changelog

All notable changes are documented here. The format follows [Keep a Changelog](https://keepachangelog.com),
and the project uses [Semantic Versioning](https://semver.org).

## [1.0.1]

### Fixed
- The round stamp no longer overlaps its own text, and its position can be set by the page that uses it.
- The cover photograph fills the height of its column instead of leaving a gap.
- Home sections are numbered without gaps, the stories grid is balanced and the polaroid row lines up with the page.
- The footer wordmark stays inside the page width on wide screens.
- Article text and the drop cap are sized for small screens.

### Added
- README with motion recordings, screenshots, a device banner and architecture diagrams.
- Guide and script for retaking the screenshots (`docs/MEDIA.md`, `scripts/capture-media.mjs`).

## [1.0.0]

### Added
- Complete rebuild of the static Minimo template as a full-stack TypeScript magazine.
- Home page, journal with search and pagination, article pages, photo diary, about page, legal pages,
  sign-in, sign-up and account pages.
- JWT sign-in (httpOnly cookie), scrypt password hashing, Zod validation, likes, bookmarks and comments.
- MongoDB storage with Mongoose, plus an in-memory demo database used when no connection string is set.
- "Darkroom" loading screen with percentage, route loading bar, animated scroll rail, day and night editions.
- Editorial animation set: headline masks, Ken Burns photographs, tickers, polaroid carousel, letters carousel,
  word-by-word pull quote and a contact-sheet 404 page.
- Rate limiting, same-origin checks, honeypot, request size limits and security headers.
- SEO: metadata, structured data, dynamic sitemap, robots and manifest.
- 48 automated tests, strict TypeScript, ESLint and a GitHub Actions workflow.
- Documentation: architecture, API, auth, MongoDB, design, SEO, deployment and GitHub setup guides.
