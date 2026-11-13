"use client";

import { useEffect, useState } from "react";

const MIN_VISIBLE_MS = 1700; // long enough to enjoy the animation, short enough to never annoy
const MAX_WAIT_MS = 5000; // never keep visitors waiting on a slow asset
const WIPE_MS = 900; // must match the clip-path transition below

type Phase = "loading" | "leaving" | "gone";

function captionFor(progress: number): string {
  if (progress < 25) return "Loading the negatives";
  if (progress < 55) return "Developing";
  if (progress < 85) return "Fixing the prints";
  if (progress < 100) return "Hanging them to dry";
  return "Ready to read";
}

/**
 * Full-screen "darkroom" loading screen with a big percentage counter.
 * It is part of the server HTML, so it covers the page from the first paint. The number eases
 * towards 90% while the page loads and runs to 100% when the browser reports that it finished.
 * Then the screen wipes upwards like a curtain.
 */
export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const startedAt = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = 0;
    let value = 0;
    let loaded = document.readyState === "complete";
    let finished = false;

    const onLoad = () => {
      loaded = true;
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const ready = (loaded && elapsed >= MIN_VISIBLE_MS) || elapsed >= MAX_WAIT_MS;
      const target = ready ? 100 : Math.min(90, (elapsed / MIN_VISIBLE_MS) * 90);
      value += (target - value) * (ready ? 0.2 : 0.07);

      const rounded = ready && value > 99.4 ? 100 : Math.floor(value);
      setProgress(rounded);

      if (rounded >= 100 && !finished) {
        finished = true;
        timers.push(
          setTimeout(() => {
            setPhase("leaving");
            timers.push(setTimeout(() => setPhase("gone"), WIPE_MS));
          }, 450)
        );
        return; // stop the animation loop
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="preloader fixed inset-0 z-[2000] flex flex-col justify-between overflow-hidden bg-paper px-6 py-6 text-ink sm:px-10 sm:py-8"
      style={{
        clipPath: phase === "leaving" ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
        transition: `clip-path ${WIPE_MS}ms cubic-bezier(0.77, 0, 0.18, 1)`,
      }}
    >
      <div className="label flex items-center justify-between text-muted">
        <span>Minimo</span>
        <span>Issue Nº 47</span>
      </div>

      <div className="relative">
        <p className="font-display text-[34vw] font-medium leading-[0.8] tabular-nums sm:text-[22vw]" aria-hidden="true">
          {String(progress).padStart(2, "0")}
          <span className="text-accent">%</span>
        </p>
        <p className="label mt-6 text-muted">
          {captionFor(progress)}
          <span className="caret" aria-hidden="true" />
        </p>
        <span className="sr-only">Loading, {progress} percent</span>
      </div>

      <div>
        {/* Hairline progress rule */}
        <div className="mb-6 h-px w-full bg-rule" aria-hidden="true">
          <div className="h-px bg-accent" style={{ width: `${progress}%`, transition: "width 0.15s linear" }} />
        </div>

        {/* Film frames sliding by */}
        <div className="overflow-hidden" aria-hidden="true">
          <div className="film-track gap-3">
            {[...Array(24).keys()].map((n) => (
              <span
                key={n}
                className={`h-10 w-14 shrink-0 border border-rule ${n % 4 === 0 ? "bg-ink/10" : ""} sm:h-14 sm:w-20`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
