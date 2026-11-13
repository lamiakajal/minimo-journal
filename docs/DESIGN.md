# Design System

Minimo is designed like a printed magazine: warm paper, black ink, a single terracotta accent, generous white space,
hairline rules and big serif type.

![Day and night palettes](images/palette.png)

## Type

| Role | Font | Used for |
| ---- | ---- | -------- |
| Display | Playfair Display | headlines, numbers, pull quotes (often italic) |
| Text | Source Serif 4 | article text and long paragraphs |
| Labels | Ubuntu | small uppercase markers (`.label`), buttons, metadata |

## Colour tokens

Defined once in `src/app/globals.css` and redefined in the `.dark` block for the night edition.

| Token | Day | Night | Use |
| ----- | --- | ----- | --- |
| `paper` | `#f7f4ee` | `#0e0e0f` | page background |
| `card` | `#fffdf9` | `#161617` | raised surfaces |
| `wash` | `#eee9dd` | `#1b1b1c` | image placeholders, soft bands |
| `ink` | `#141414` | `#ece8df` | text, borders, solid buttons |
| `muted` | `#6a655a` | `#9d988c` | secondary text |
| `rule` | `#d8d2c4` | `#2d2d2f` | hairlines |
| `accent` | `#b4532a` | `#e0a36b` | markers, links on hover, highlights |

Use the tokens (`bg-paper`, `text-ink`, `border-rule`, `text-accent`) instead of fixed colours.

## Motion catalogue

| Effect | Where | Technique |
| ------ | ----- | --------- |
| Darkroom loading screen with percentage | `ui/Preloader.tsx` | `requestAnimationFrame` counter, film strip, curtain wipe with `clip-path` |
| Route loading bar | `ui/RouteProgress.tsx` | starts on internal link clicks, completes when `usePathname()` changes |
| Scroll rail | `ui/ScrollRail.tsx` | one ref-driven update per frame, pulsing dot, percentage read-out |
| Headline lines | `ui/LineReveal.tsx` | lines slide up from behind an `overflow: hidden` mask (pure CSS) |
| Ken Burns photographs | `.animate-kenburns` | slow alternating zoom |
| Round stamp | `ui/CircularBadge.tsx` | SVG `textPath` rotating forever |
| Tickers | `ui/Ticker.tsx` | list rendered twice, translated by -50% |
| Polaroid carousel | `home/PhotoCarousel.tsx` | CSS scroll snap, floating cards, progress line |
| Pull quote | `home/PullQuote.tsx` | words fade in one by one (`animation-delay` per word) |
| Letters carousel | `home/Letters.tsx` | crossfade, the CSS timer's `onAnimationEnd` advances the slide |
| Day / Night switch | `ui/ThemeToggle.tsx` | half-filled disc that turns over, colours fade through a temporary class |
| Heart burst | `post/ReactionBar.tsx` | ring that expands and fades |
| 404 | `app/not-found.tsx` | contact sheet with one flickering frame |

Rules: animate only `transform`, `opacity` or `clip-path`; every loop must be safe under `prefers-reduced-motion`
(a single media query at the end of `globals.css` handles most, JavaScript-driven effects check it themselves).

## Responsive behaviour

Mobile first. The masthead becomes a full-screen numbered menu below 1024 px, the scroll rail becomes a hairline along
the top edge below 768 px, and the grids move from one column to two and three.
