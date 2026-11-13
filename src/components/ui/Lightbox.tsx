"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { pad } from "../../lib/format";
import type { PhotoEntry } from "../../types";

interface LightboxProps {
  photos: PhotoEntry[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/** Full-screen photo viewer: Esc closes, the arrow keys (or buttons) move, and the page behind stays still. */
export default function Lightbox({ photos, index, onClose, onIndexChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (index === null) return undefined;

    const total = photos.length;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndexChange((index + 1) % total);
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, photos.length, onClose, onIndexChange]);

  if (index === null) return null;
  const photo = photos[index];
  const total = photos.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph: ${photo.title}`}
      className="fixed inset-0 z-[1800] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="label flex items-center justify-between px-5 py-4 sm:px-8" onClick={(event) => event.stopPropagation()}>
        <span className="tabular-nums">
          {pad(index + 1)} / {pad(total)}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="cursor-pointer transition-colors hover:text-accent" aria-label="Close photograph">
          Close ✕
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
        <button
          type="button"
          aria-label="Previous photograph"
          onClick={(event) => {
            event.stopPropagation();
            onIndexChange((index - 1 + total) % total);
          }}
          className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-paper/30 text-xl transition-colors hover:bg-paper hover:text-ink sm:left-6"
        >
          ←
        </button>

        <Image
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="90vw"
          onClick={(event) => event.stopPropagation()}
          className="animate-fade-up max-h-full w-auto max-w-full object-contain"
          priority
        />

        <button
          type="button"
          aria-label="Next photograph"
          onClick={(event) => {
            event.stopPropagation();
            onIndexChange((index + 1) % total);
          }}
          className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-paper/30 text-xl transition-colors hover:bg-paper hover:text-ink sm:right-6"
        >
          →
        </button>
      </div>

      <div className="mx-auto w-full max-w-2xl px-6 py-6 text-center" onClick={(event) => event.stopPropagation()}>
        <p className="label text-accent">{photo.place}</p>
        <h2 className="mt-2 text-2xl font-medium">{photo.title}</h2>
        <p className="mt-2 font-serif italic text-paper/80">{photo.caption}</p>
      </div>
    </div>
  );
}
