import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "text";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const variants: Record<Variant, string> = {
  solid: "bg-ink px-7 py-3.5 text-paper hover:bg-accent hover:text-paper",
  outline: "border border-ink px-7 py-3.5 text-ink hover:bg-ink hover:text-paper",
  text: "px-0 py-1 text-ink hover:text-accent",
};

/** Link styled like a magazine call to action: uppercase label and an arrow that slides on hover. */
export default function ArrowLink({ href, children, variant = "solid", className = "" }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group label inline-flex items-center gap-3 transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      <span className={variant === "text" ? "link-sweep" : ""}>{children}</span>
      <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}
