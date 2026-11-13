import type { CSSProperties } from "react";

interface LineRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Seconds before the first line starts. */
  delay?: number;
}

/**
 * A headline whose lines slide up one after another from behind a mask.
 * Pure CSS, so it also plays before any JavaScript has loaded.
 */
export default function LineReveal({ lines, as: Tag = "h2", className = "", delay = 0.1 }: LineRevealProps) {
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={line} className="line-mask">
          <span style={{ "--line-delay": `${delay + index * 0.12}s` } as CSSProperties}>
            {line}
            {index < lines.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
