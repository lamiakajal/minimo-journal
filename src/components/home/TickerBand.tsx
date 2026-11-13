import Ticker from "../ui/Ticker";

const words = ["Lifestyle", "Photodiary", "Music", "Travel", "Slow living", "Black and white"];

/** Big outlined words drifting across the page: the four sections of the magazine, forever. */
export default function TickerBand() {
  return (
    <section aria-label="Sections of the magazine" className="border-y border-ink py-6 sm:py-8">
      <Ticker items={words} outline duration={50} />
    </section>
  );
}
