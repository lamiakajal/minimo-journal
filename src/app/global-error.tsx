"use client";

import "./globals.css";

/**
 * Last-resort error page. It replaces the root layout, so it must render its
 * own <html> and <body>. (Route-level errors are handled by error.tsx.)
 */
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
        <h1 className="text-4xl font-medium sm:text-6xl">Something went seriously wrong</h1>
        <p className="mt-4 max-w-md text-lg text-muted">The magazine hit an unexpected error. Please try again.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="label cursor-pointer bg-ink px-8 py-4 text-paper transition-colors hover:bg-accent"
          >
            Try again
          </button>
          {/* A plain link on purpose: it reloads everything from the server */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="label border border-ink px-8 py-4 transition-colors hover:bg-ink hover:text-paper">
            Back to the cover
          </a>
        </div>
      </body>
    </html>
  );
}
