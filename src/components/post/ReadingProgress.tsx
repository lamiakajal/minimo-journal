"use client";

import { useEffect, useRef } from "react";

interface ReadingProgressProps {
  /** id of the element that contains the article text. */
  targetId: string;
  minutes: number;
}

/**
 * A small pill that floats at the bottom while you read: how far you are and how many minutes
 * are left. It only appears while the article is on screen. Updated through refs, never re-renders.
 */
export default function ReadingProgress({ targetId, minutes }: ReadingProgressProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const target = document.getElementById(targetId);
      if (!target || !pillRef.current) return;

      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const ratio = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
      const visible = rect.top < window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.4;

      pillRef.current.classList.toggle("opacity-0", !visible);
      pillRef.current.classList.toggle("translate-y-4", !visible);
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${ratio})`;
      if (textRef.current) {
        const left = Math.ceil(minutes * (1 - ratio));
        textRef.current.textContent = ratio >= 0.98 ? "Finished" : `${left} min left`;
      }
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
  }, [targetId, minutes]);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 left-1/2 z-40 w-56 -translate-x-1/2 translate-y-4 overflow-hidden border border-ink bg-paper opacity-0 shadow-xl shadow-black/10 transition-all duration-500"
    >
      <p className="label px-5 py-3 text-center">
        <span ref={textRef}>{minutes} min left</span>
      </p>
      <span ref={fillRef} className="block h-[3px] origin-left scale-x-0 bg-accent" />
    </div>
  );
}
