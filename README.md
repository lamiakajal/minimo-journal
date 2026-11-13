<div align="center">

<img src="docs/images/cover.png" alt="Minimo - a quiet magazine in black and white" width="100%" />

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

---

## ✨ What makes Minimo special

Most portfolio sites are a page of cards. Minimo is a small **publishing platform** that happens to look like a printed magazine.

- **A real journal.** Articles live in MongoDB, with categories, search, pagination ("Load more"), reading time, related stories and a table of contents on the cover.
- **Readers, not just visitors.** Sign up, then like stories, save them to a reading list and join the conversation. Sessions use **JWT in an httpOnly cookie**.
- **Day and Night editions.** Two hand-tuned palettes (warm paper and black ink, or warm black and amber), no flash on load, and it follows your system setting until you choose.
- **Editorial motion.** A "darkroom" loading screen with a live percentage, headlines that slide up from behind a mask, slow Ken Burns photographs, a turning round stamp, endless outlined tickers, swipeable polaroids, a pull quote whose words fade in one by one and a vertical scroll rail with a pulsing dot.
- **Works without a database.** No `MONGODB_URI`? Minimo starts in demo mode with an in-memory database, so you can try everything in one command.

![Day and night palettes](docs/images/palette.png)

