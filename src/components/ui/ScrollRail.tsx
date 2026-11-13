"use client";

import { useEffect, useRef } from "react";

/**
 * Animated scroll indicator.
 * - Large screens: a slim vertical rail on the right with a pulsing dot, the percentage read
 *   out in small type and a "back to top" arrow.
 * - Small screens: a hairline bar along the top edge.
 * Everything is updated through refs, so scrolling never re-renders React.
 */
export default function ScrollRail() {
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${ratio})`;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${ratio})`;
      if (dotRef.current) dotRef.current.style.top = `${ratio * 100}%`;
      if (percentRef.current) percentRef.current.textContent = `${Math.round(ratio * 100)}`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* Top hairline for small screens */}
      <div aria-hidden="true" className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] md:hidden">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-accent" />
      </div>

      {/* Vertical rail for larger screens */}
      <div className="fixed right-3 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-5">
        <span className="label tabular-nums text-muted" aria-hidden="true">
          <span ref={percentRef}>0</span>
          <span className="text-accent">%</span>
        </span>
        <div aria-hidden="true" className="relative h-32 w-px bg-rule">
          <div ref={fillRef} className="absolute inset-0 origin-top scale-y-0 bg-ink" />
          <span ref={dotRef} className="absolute left-1/2 top-0 -ml-[5px] -mt-[5px] h-[10px] w-[10px]">
            <span className="pulse-dot absolute inset-0 rounded-full" />
            <span className="absolute inset-0 rounded-full bg-accent" />
          </span>
        </div>
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="label cursor-pointer text-muted transition-colors hover:text-accent"
        >
          ↑
        </button>
      </div>
    </>
  );
}
