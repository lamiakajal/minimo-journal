interface CircularBadgeProps {
  text?: string;
  className?: string;
}

/** A round stamp with text running along its edge. The ring turns slowly in a loop. */
export default function CircularBadge({ text = "Read the journal • Stories worth slowing down for • ", className = "" }: CircularBadgeProps) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-ink font-sans" style={{ fontSize: 15, letterSpacing: "0.32em", textTransform: "uppercase" }}>
          <textPath href="#badge-circle" startOffset="0">
            {text.repeat(2)}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-[30%] flex items-center justify-center rounded-full bg-ink text-paper">
        <span className="text-2xl">↗</span>
      </span>
    </div>
  );
}
