import CircularBadge from "../ui/CircularBadge";
import NewsletterForm from "../ui/NewsletterForm";
import Reveal from "../ui/Reveal";

/** Newsletter invitation with a turning stamp. */
export default function SundayLetter() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden border border-ink px-6 py-14 sm:px-14 sm:py-20">
        <CircularBadge
          text="Free every Sunday • Never any spam • "
          className="absolute -right-10 -top-10 h-40 w-40 opacity-70 sm:right-8 sm:top-8 sm:h-44 sm:w-44"
        />
        <p className="label text-accent">06 · The Sunday letter</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-medium sm:text-5xl lg:text-6xl">
          One story and one photograph, every Sunday morning.
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Join the readers who start their week slowly. Each letter holds the best story of the week, a photograph worth
          lingering over and a playlist for the day. Leave whenever you like.
        </p>
        <div className="mt-10">
          <NewsletterForm />
        </div>
      </Reveal>
    </section>
  );
}
