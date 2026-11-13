"use client";

import { useRouter } from "next/navigation";

/** Outlined button that returns to the previous page (or to the home page when there is none). */
export default function GoBackButton({ className = "" }: { className?: string }) {
  const router = useRouter();

  const handleClick = () => {
    // history.length is 1 when the visitor opened this URL directly
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`label group inline-flex cursor-pointer items-center gap-3 border border-ink px-7 py-3.5 transition-colors duration-300 hover:bg-ink hover:text-paper ${className}`}
    >
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1.5">
        ←
      </span>
      Go back
    </button>
  );
}
