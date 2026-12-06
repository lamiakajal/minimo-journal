"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { pad } from "../../lib/format";
import type { PhotoEntry } from "../../types";
import ArrowLink from "../ui/ArrowLink";
import Lightbox from "../ui/Lightbox";
import Reveal from "../ui/Reveal";

interface PhotoCarouselProps {
  photos: PhotoEntry[];
}

/**
 * The photo diary as a row of polaroids you can swipe, scroll or step through with the arrows.
 * Clicking a photo opens it full screen.
 */
export default function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  // Keep the counter and the progress line in sync with the scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      setProgress(ratio);
      setActive(Math.round(ratio * (photos.length - 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [photos.length]);

  const step = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    track.scrollBy({ left: direction * (first.offsetWidth + 24), behavior: "smooth" });
  }, []);

  const buttonClass =
    "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-current text-xl transition-all duration-300 hover:bg-paper hover:text-ink active:scale-90 dark:hover:bg-ink dark:hover:text-paper";

  return (
    <section className="overflow-hidden bg-ink py-20 text-paper dark:bg-card dark:text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label text-accent">02 · Photodiary</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-medium sm:text-5xl lg:text-6xl">Pictures first, words second</h2>
            <p className="mt-5 max-w-xl text-lg opacity-75">
              Frames from the road, the festival field and the kitchen table. Scroll sideways, or tap a photograph to see it large.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous photographs" onClick={() => step(-1)} className={buttonClass}>
              ←
            </button>
            <button type="button" aria-label="Next photographs" onClick={() => step(1)} className={buttonClass}>
              →
            </button>
          </div>
        </Reveal>
      </div>

      <ul
        ref={trackRef}
        aria-label="Photodiary photographs"
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-10 pt-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))" }}
      >
        {photos.map((photo, index) => (
          <li
            key={photo.id}
            className="w-[78vw] shrink-0 snap-center transition-[rotate] duration-500 [rotate:var(--tilt)] hover:rotate-0 sm:w-[22rem]"
            style={{ "--tilt": `${index % 2 === 0 ? -2 : 2}deg` } as CSSProperties}
          >
            <button
              type="button"
              onClick={() => setLightbox(index)}
              aria-label={`Open photograph: ${photo.title}`}
              className="animate-float block w-full cursor-pointer bg-paper p-3 pb-14 text-left text-ink shadow-2xl shadow-black/40 transition-transform duration-500 hover:-translate-y-3"
              style={{ animationDelay: `${index * -1.3}s` }}
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-wash">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 640px) 352px, 78vw"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <span aria-hidden="true" className="grain absolute inset-0" />
              </span>
              <span className="mt-4 block font-display text-xl font-medium italic">{photo.title}</span>
              <span className="label mt-1 block text-muted">{photo.place}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-1 items-center gap-5">
          <span className="label tabular-nums">
            {pad(active + 1)} / {pad(photos.length)}
          </span>
          <div className="relative h-px flex-1 bg-current opacity-30" aria-hidden="true">
            <div className="absolute inset-y-0 left-0 h-px origin-left bg-accent opacity-100" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
        <ArrowLink
          href="/photodiary"
          variant="outline"
          className="border-current! text-current! hover:bg-paper! hover:text-ink! dark:hover:bg-ink! dark:hover:text-paper!"
        >
          The full diary
        </ArrowLink>
      </div>

      <Lightbox photos={photos} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />
    </section>
  );
}
