import { authors } from "../../content/authors";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

/** The people behind the pages, each with a monogram inside a slowly turning ring. */
export default function Contributors() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="05 · The makers"
          title="Who writes and photographs"
          intro="Minimo is made by a small group who would rather publish one good story than ten quick ones."
        />

        <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((author, index) => (
            <li key={author.id}>
              <Reveal delay={index * 120} className="group">
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <span aria-hidden="true" className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-ink" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-3 rounded-full bg-wash transition-colors duration-500 group-hover:bg-ink"
                  />
                  <span className="relative font-display text-3xl font-medium italic transition-colors duration-500 group-hover:text-paper">
                    {author.initials}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-medium">{author.name}</h3>
                <p className="label mt-1 text-accent">{author.role}</p>
                <p className="mt-4 text-muted">{author.bio}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
