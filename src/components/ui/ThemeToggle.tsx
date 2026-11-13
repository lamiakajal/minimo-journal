"use client";

import { useEffect } from "react";
import { applyTheme, readStoredTheme } from "../../lib/theme";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Day / Night switch. A disc with one half filled turns around when the page changes edition.
 * Only CSS (the `dark:` variant) draws the state, so there is nothing to hydrate and no flash.
 * Without a saved choice the page follows the operating system, live.
 */
export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme() === null) applyTheme(event.matches ? "dark" : "light", { persist: false });
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between day and night edition"
      title="Switch between day and night edition"
      className={`group inline-flex cursor-pointer items-center gap-2.5 ${className}`}
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-ink transition-transform duration-500 group-hover:rotate-45">
        <span className="absolute inset-[3px] rounded-full bg-ink transition-transform duration-700 ease-out [clip-path:inset(0_50%_0_0)] dark:rotate-180" />
      </span>
      <span className="label hidden w-11 text-left sm:inline">
        <span className="dark:hidden">Day</span>
        <span className="hidden dark:inline">Night</span>
      </span>
    </button>
  );
}
