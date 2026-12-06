"use client";

import { useState } from "react";
import { pad } from "../../lib/format";
import type { ReaderLetter } from "../../types";
import Reveal from "../ui/Reveal";

interface LettersProps {
  letters: ReaderLetter[];
}

/** Reader letters that crossfade on a timer. Hover, focus or touch pauses them. */
export default function Letters({ letters }: LettersProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const goTo = (index: number) => setCurrent((index + letters.length) % letters.length);

  return (
    <section
      className="bg-wash px-5 py-20 sm:px-8 sm:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="label text-accent">03 · From the inbox</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl lg:text-6xl">Letters from readers</h2>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative mt-12 grid" aria-roledescription="carousel" aria-label="Letters from readers">
            {letters.map((letter, index) => (
              <figure
                key={letter.id}
                inert={index !== current}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${letters.length}`}
                className={`col-start-1 row-start-1 transition-all duration-700 ${
                  index === current ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                }`}
              >
                <blockquote className="font-display text-2xl font-medium italic leading-snug sm:text-4xl sm:leading-snug">
                  “{letter.quote}”
                </blockquote>
                <figcaption className="label mt-8 flex items-center gap-4">
                  <span className="h-px w-12 bg-ink" aria-hidden="true" />
                  {letter.name}, <span className="text-muted">{letter.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous letter"
              onClick={() => goTo(current - 1)}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-ink text-xl transition-all hover:bg-ink hover:text-paper active:scale-90"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next letter"
              onClick={() => goTo(current + 1)}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-ink text-xl transition-all hover:bg-ink hover:text-paper active:scale-90"
            >
              →
            </button>
            <span className="label tabular-nums text-muted">
              {pad(current + 1)} / {pad(letters.length)}
            </span>
          </div>

          {/* Timer line: its CSS animation is the timer. When it ends, the next letter shows. */}
          <div aria-hidden="true" className="h-px w-full bg-rule sm:w-56">
            <div
              key={current}
              onAnimationEnd={() => goTo(current + 1)}
              style={{ animationPlayState: paused ? "paused" : "running" }}
              className="carousel-progress h-px bg-ink"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
