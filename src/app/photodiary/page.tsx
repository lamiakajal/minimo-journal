import type { Metadata } from "next";
import PhotoGallery from "../../components/photo/PhotoGallery";
import ArrowLink from "../../components/ui/ArrowLink";
import Ticker from "../../components/ui/Ticker";
import { photodiary } from "../../content/photodiary";

export const metadata: Metadata = {
  title: "Photodiary",
  description: "Black and white photographs from the road, the festival field and the kitchen table, each with the story behind it.",
  alternates: { canonical: "/photodiary" },
};

export default function PhotodiaryPage() {
  return (
    <>
      <header className="px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="label animate-fade-up text-accent">Photodiary</p>
          <h1 className="animate-fade-up mt-4 max-w-4xl text-5xl font-medium leading-[1.04] sm:text-7xl" style={{ animationDelay: "0.1s" }}>
            Pictures first, words second.
          </h1>
          <p className="animate-fade-up mt-8 max-w-2xl text-xl text-muted" style={{ animationDelay: "0.25s" }}>
            Every photograph here was taken by someone who stopped walking for a moment. Most are in black and white,
            because colour tells you what a place looks like and monochrome tells you how it felt. Tap any picture to see it
            large, with the story behind it.
          </p>
        </div>
      </header>

      <section className="border-y border-ink py-6 sm:py-8" aria-hidden="true">
        <Ticker items={["Golden hour", "Fog", "Strangers", "Dust", "Snow", "Warm hands"]} reverse duration={55} />
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <PhotoGallery photos={photodiary} />
        </div>
      </section>

      <section className="px-5 pb-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-ink pt-10 sm:flex-row sm:items-center">
          <p className="max-w-xl font-display text-3xl font-medium italic">Want the words that go with them?</p>
          <ArrowLink href="/journal">Read the stories</ArrowLink>
        </div>
      </section>
    </>
  );
}
