import type { Metadata } from "next";
import Image from "next/image";
import Contributors from "../../components/home/Contributors";
import SundayLetter from "../../components/home/SundayLetter";
import ArrowLink from "../../components/ui/ArrowLink";
import LineReveal from "../../components/ui/LineReveal";
import Reveal from "../../components/ui/Reveal";
import { authors } from "../../content/authors";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "About Minimo",
  description: `Minimo is a quiet black-and-white magazine edited by ${siteConfig.author.name}. Read how it started and what it believes.`,
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "One story at a time",
    text: "We publish less than we could. A story only goes live when we would be happy to read it twice, on a slow Sunday, with nothing else open.",
  },
  {
    title: "Photographs are not decoration",
    text: "Every picture carries part of the story. We choose them first, caption them honestly and never crop away the awkward, human edges.",
  },
  {
    title: "No hurry, no bait",
    text: "You will not find countdown timers, shouting headlines or pop-ups here. If a title promises something, the story delivers it.",
  },
  {
    title: "Readers come first",
    text: "Accounts are free and optional, your data stays minimal, and every letter that arrives in the inbox gets read by a person.",
  },
];

export default function AboutPage() {
  const editor = authors[0];

  return (
    <>
      <header className="px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label animate-fade-up text-accent">About Minimo</p>
            <LineReveal
              as="h1"
              lines={["A magazine for", "people who stop", "to look."]}
              className="mt-5 text-5xl font-medium leading-[1.02] sm:text-7xl lg:text-8xl"
            />
          </div>
          <div className="animate-fade-up lg:col-span-5 lg:pt-16" style={{ animationDelay: "0.6s" }}>
            <p className="text-xl text-muted">
              Minimo is a small, independent magazine about the ordinary things that deserve attention: a warm cup, a long road,
              a song that follows you home. It is edited by {siteConfig.author.name} and made by a handful of friends who
              believe the internet can still feel like a printed page.
            </p>
          </div>
        </div>
      </header>

      <section className="px-5 pb-20 sm:px-8">
        <Reveal className="relative mx-auto aspect-[16/8] max-w-7xl overflow-hidden bg-wash">
          <Image
            src="/photos/banner.jpg"
            alt="Two friends standing together on pale sand dunes in strong wind"
            width={1062}
            height={509}
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="animate-kenburns h-full w-full object-cover"
          />
          <span aria-hidden="true" className="grain absolute inset-0" />
        </Reveal>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label text-accent">Our story</p>
            <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Started on a train, finished on a Sunday</h2>
          </Reveal>
          <Reveal delay={150} className="space-y-6 text-xl leading-[1.8] lg:col-span-7 lg:col-start-6">
            <p className="drop-cap">
              Minimo began as a notebook of train-window photographs and the sentences that went with them. Friends asked to
              read it, then friends of friends, and one winter the notebook turned into a website that was meant to feel like
              a paperback: calm margins, good type, nothing flashing.
            </p>
            <p>
              Our name means “the least”, and it is also a promise. The least noise, the least clutter, the most room for the
              story and the photograph. We chose black and white because it removes the loudest decisions and leaves light,
              shape and feeling.
            </p>
            <p>
              Today Minimo has four sections, a small circle of writers and photographers, and readers in more countries than
              we can list. We still publish when a story is ready, not when a calendar says so.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-ink px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="label text-accent">What we believe</p>
            <h2 className="mt-3 text-4xl font-medium sm:text-6xl">Four small rules</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {principles.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={(index % 2) * 120}>
                  <span className="font-display text-6xl font-medium italic text-accent">0{index + 1}</span>
                  <div className="my-5 h-px bg-rule">
                    <div className="draw-line h-px bg-ink" />
                  </div>
                  <h3 className="text-2xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-lg text-muted">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-56 w-56 items-center justify-center">
              <span aria-hidden="true" className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-ink" />
              <span aria-hidden="true" className="animate-spin-reverse absolute inset-5 rounded-full border border-rule" />
              <span className="font-display text-7xl font-medium italic">{editor.initials}</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="label text-accent">The editor</p>
            <h2 className="mt-3 text-4xl font-medium sm:text-5xl">{editor.name}</h2>
            <p className="label mt-2 text-muted">{editor.role}</p>
            <p className="mt-6 max-w-2xl text-xl text-muted">{editor.bio}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ArrowLink href={siteConfig.author.website} variant="outline">
                lamiakajal.com
              </ArrowLink>
              <ArrowLink href="/journal" variant="text">
                Read the journal
              </ArrowLink>
            </div>
          </div>
        </Reveal>
      </section>

      <Contributors />
      <SundayLetter />
    </>
  );
}
