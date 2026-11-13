"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Route-level error boundary: a calm message, a retry button and a way home. */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col justify-center px-5 pb-10 pt-32 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <p className="label text-accent">Something slipped</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-medium leading-[1.04] sm:text-7xl">The printing press jammed.</h1>
        <p className="mt-8 max-w-xl text-xl text-muted">An unexpected error stopped this page. It is nobody&apos;s fault, and trying again usually works.</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="label cursor-pointer bg-ink px-8 py-4 text-paper transition-colors hover:bg-accent"
          >
            Try again
          </button>
          <Link href="/" className="label border border-ink px-8 py-4 transition-colors hover:bg-ink hover:text-paper">
            Back to the cover
          </Link>
        </div>
      </div>
    </div>
  );
}
