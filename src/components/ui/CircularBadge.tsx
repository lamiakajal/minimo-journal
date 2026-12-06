"use client";

import { useId } from "react";

interface CircularBadgeProps {
  text?: string;
  /** Size and position (for example "absolute -right-10 top-4 h-36 w-36"). */
  className?: string;
}

/** A round stamp with text running along its edge. The ring turns slowly in a loop. */
export default function CircularBadge({ text = "Read the journal • Stories worth slowing down for •", className = "" }: CircularBadgeProps) {
  // A unique id per stamp, so several stamps can share one page
  const pathId = `badge-${useId().replace(/:/g, "")}`;

  return (
    <div className={className} aria-hidden="true">
      <div className="relative h-full w-full">
        <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
          <defs>
            <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text className="fill-ink font-sans" style={{ fontSize: 12.5, textTransform: "uppercase" }}>
            {/* textLength stretches the words to fill exactly one lap (2 x pi x 78 = 490), so the end never overlaps the start */}
            <textPath href={`#${pathId}`} startOffset="0" textLength="484" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </svg>
        <span className="absolute inset-[30%] flex items-center justify-center rounded-full bg-ink text-paper">
          <span className="text-2xl">↗</span>
        </span>
      </div>
    </div>
  );
}
