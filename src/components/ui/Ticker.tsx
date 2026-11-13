import type { CSSProperties } from "react";

interface TickerProps {
  items: string[];
  /** Draw the words as outlines instead of solid ink. */
  outline?: boolean;
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
}

/** Endless horizontally scrolling line of big words. The list is rendered twice for a seamless loop. */
export default function Ticker({ items, outline = false, reverse = false, duration = 40, className = "" }: TickerProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`marquee overflow-hidden ${className}`} role="presentation">
      <div
        className={`marquee-track ${reverse ? "reverse" : ""} items-center`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className={`flex shrink-0 items-center font-display text-5xl font-medium italic leading-none sm:text-7xl lg:text-8xl ${
              outline ? "text-outline" : ""
            }`}
          >
            {item}
            <span className="mx-6 text-accent not-italic sm:mx-10" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
