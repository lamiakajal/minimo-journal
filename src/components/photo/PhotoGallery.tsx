"use client";

import Image from "next/image";
import { useState } from "react";
import type { PhotoEntry } from "../../types";
import Lightbox from "../ui/Lightbox";
import Reveal from "../ui/Reveal";

interface PhotoGalleryProps {
  photos: PhotoEntry[];
}

/** Masonry-style gallery. Every photograph opens in the full-screen viewer with its caption. */
export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => (
          <li key={photo.id} className="mb-10 break-inside-avoid">
            <Reveal delay={(index % 3) * 100}>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`Open photograph: ${photo.title}`}
                className="group block w-full cursor-zoom-in text-left"
              >
                <span className="relative block overflow-hidden bg-wash">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="grain absolute inset-0" />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl font-medium italic">
                    <span className="link-sweep">{photo.title}</span>
                  </span>
                  <span className="label shrink-0 text-muted">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <span className="label mt-1 block text-accent">{photo.place}</span>
                <span className="mt-3 block text-muted">{photo.caption}</span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  );
}
