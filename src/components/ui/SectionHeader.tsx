import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeaderProps {
  /** Small section marker such as "01 - Latest". */
  label: string;
  title: string;
  /** Short introduction under the title. */
  intro?: string;
  /** Link or button shown on the right of the title. */
  action?: ReactNode;
  className?: string;
}

/** Magazine section heading: marker, big serif title, a rule that draws itself, optional action. */
export default function SectionHeader({ label, title, intro, action, className = "" }: SectionHeaderProps) {
  return (
    <Reveal className={className}>
      <p className="label text-accent">{label}</p>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="max-w-3xl text-4xl font-medium sm:text-5xl lg:text-6xl">{title}</h2>
        {action}
      </div>
      <div className="mt-6 h-px w-full bg-rule">
        <div className="draw-line h-px bg-ink" />
      </div>
      {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
    </Reveal>
  );
}
