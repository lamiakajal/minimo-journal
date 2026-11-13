import type { CSSProperties } from "react";
import Reveal from "../ui/Reveal";

interface PullQuoteProps {
  quote: string;
  cite: string;
  source: string;
}

/** A giant quotation whose words fade in one after another as the section scrolls into view. */
export default function PullQuote({ quote, cite, source }: PullQuoteProps) {
  const words = quote.split(" ");

  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="mx-auto max-w-5xl text-center">
        <span aria-hidden="true" className="block font-display text-8xl leading-none text-accent sm:text-9xl">
          “
        </span>
        <blockquote className="-mt-6 font-display text-3xl font-medium italic leading-snug sm:text-5xl sm:leading-tight lg:text-6xl">
          <span className="sr-only">{quote}</span>
          <span aria-hidden="true">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="quote-word inline-block" style={{ "--i": index } as CSSProperties}>
                {word}&nbsp;
              </span>
            ))}
          </span>
        </blockquote>
        <p className="label mt-10 text-muted">
          {cite} · <span className="text-accent">{source}</span>
        </p>
      </Reveal>
    </section>
  );
}
