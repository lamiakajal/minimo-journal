import ArrowLink from "../ui/ArrowLink";
import Reveal from "../ui/Reveal";

export interface LegalSection {
  title: string;
  body: string[];
}

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

/** Shared layout of the privacy policy and the terms: a calm, numbered, easy-to-scan document. */
export default function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="label animate-fade-up text-accent">Small print</p>
        <h1 className="animate-fade-up mt-4 text-5xl font-medium sm:text-7xl" style={{ animationDelay: "0.1s" }}>
          {title}
        </h1>
        <p className="label animate-fade-up mt-4 text-muted" style={{ animationDelay: "0.2s" }}>
          Last updated {updated}
        </p>
        <p className="animate-fade-up mt-8 text-xl text-muted" style={{ animationDelay: "0.3s" }}>
          {intro}
        </p>

        <div className="mt-14 space-y-12">
          {sections.map((section, index) => (
            <Reveal key={section.title}>
              <section className="border-t border-ink pt-6">
                <p className="label text-accent">0{index + 1}</p>
                <h2 className="mt-2 text-3xl font-medium">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lg text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <ArrowLink href="/" variant="outline">
            Back to the cover
          </ArrowLink>
        </div>
      </div>
    </div>
  );
}
