# Screenshots and Recordings

The images in the README live in `docs/images/screens` and `docs/media`. They show the real site, so they should be
retaken whenever the design changes.

## Retake them from your own machine

1. Start the site: `npm run dev` (leave it running).
2. Install Playwright once: `npm install -D playwright` and `npx playwright install chromium`.
3. Capture:

   ```bash
   node scripts/capture-media.mjs
   ```

   Screenshots are written to `docs/images/screens`. Use another address with `BASE_URL=http://localhost:3001`.

## Turn a recording into a GIF

Record a short clip (Playwright's `recordVideo`, or any screen recorder), then:

```bash
ffmpeg -i clip.webm -vf "fps=9,scale=720:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96[p];[s1][p]paletteuse" -loop 0 docs/media/clip.gif
```

Keep each GIF under 5 MB: shorter clips, a lower frame rate (8 to 10) and a narrower width (640 to 720 px) help most.

## About the current images

They were captured from the real components, styles and API route handlers running in headless Chromium. In that
environment the Google Fonts could not load, so headlines show a system serif instead of Playfair Display.
Retaking them on your machine gives the exact typography.
