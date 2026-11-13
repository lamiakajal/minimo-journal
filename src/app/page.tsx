import Contributors from "../components/home/Contributors";
import Hero from "../components/home/Hero";
import LatestStories from "../components/home/LatestStories";
import Letters from "../components/home/Letters";
import PhotoCarousel from "../components/home/PhotoCarousel";
import PullQuote from "../components/home/PullQuote";
import SundayLetter from "../components/home/SundayLetter";
import TickerBand from "../components/home/TickerBand";
import { letters } from "../content/letters";
import { photodiary } from "../content/photodiary";
import { loadPosts } from "../lib/posts";

// Rebuilt at most every five minutes, so new articles appear without a redeploy
export const revalidate = 300;

export default async function HomePage() {
  const { items } = await loadPosts({ limit: 12 });
  const cover = items.find((post) => post.featured) ?? items[0];
  const others = items.filter((post) => post.slug !== cover?.slug);

  return (
    <>
      {cover && <Hero post={cover} picks={others.slice(0, 3)} />}
      <TickerBand />
      <LatestStories posts={others.slice(0, 6)} />
      <PhotoCarousel photos={photodiary} />
      <PullQuote
        quote="We were not escaping anything. We were just making room for the people we usually only text."
        cite="Lamia Kajal"
        source="The perfect weekend getaway"
      />
      <Letters letters={letters} />
      <Contributors />
      <SundayLetter />
    </>
  );
}
