import type { Post, PostBlock } from "../types";

/** Roughly how many minutes an article takes to read (about 200 words per minute). */
export function estimateReadMinutes(body: PostBlock[]): number {
  const words = body.reduce((total, block) => {
    const text = block.type === "image" ? block.caption : block.text;
    return total + text.split(/\s+/).filter(Boolean).length;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

type PostInput = Omit<Post, "readMinutes">;

const define = (input: PostInput): Post => ({ ...input, readMinutes: estimateReadMinutes(input.body) });

/** The magazine's launch issue. These articles also seed an empty database. */
export const posts: Post[] = [
  define({
    slug: "the-perfect-weekend-getaway",
    title: "The perfect weekend getaway",
    excerpt:
      "A perfect weekend away is rarely about the destination. It is about leaving the version of yourself that checks the phone behind.",
    category: "photodiary",
    cover: {
      src: "/photos/banner.jpg",
      alt: "Two friends standing together on pale sand dunes in strong wind",
      width: 1062,
      height: 509,
    },
    authorId: "lamia",
    publishedAt: "2026-11-02",
    tags: ["weekend", "friendship", "slow living"],
    featured: true,
    body: [
      {
        type: "p",
        text: "We left on a Friday evening with a bag each, no booking and one rule: whoever chose the road had to defend the choice. By ten o'clock we were three towns away from the city and arguing, happily, about whether a petrol station sandwich counts as dinner.",
      },
      {
        type: "p",
        text: "The perfect weekend getaway, I have come to believe, has very little to do with where you end up. It has to do with permission. For two days nobody needs a reply from you. The calendar is somebody else's problem. The only schedule is the sun, and it keeps surprisingly good time.",
      },
      { type: "h2", text: "Pack for the weather, not the photographs" },
      {
        type: "p",
        text: "Every trip I over-pack the outfits I imagine myself wearing and under-pack the one thing that matters, a warm layer. This time I brought a single wool jumper and wore it for forty hours straight. It is in half of our pictures and I have no regrets. When the wind came across the dunes on Saturday morning, it was the best-dressed thing on the coast.",
      },
      {
        type: "quote",
        text: "We were not escaping anything. We were just making room for the people we usually only text.",
        cite: "Lamia Kajal",
      },
      {
        type: "p",
        text: "On Saturday we walked until the road signs ran out. There is a kind of friendship that only opens up at walking pace, side by side, looking at the same horizon instead of at each other. We talked about work for the first mile, about our parents for the second, and by the third we were just naming the shapes the wind was making in the sand.",
      },
      {
        type: "p",
        text: "We drove home on Sunday with sandy shoes and an unreasonable amount of silence. It was the good kind. The kind you only share with people you do not have to impress. If you plan one thing this month, plan this: a Friday night, a full tank and somebody who will argue about sandwiches with you.",
      },
    ],
  }),
  define({
    slug: "more-than-just-a-music-festival",
    title: "More than just a music festival",
    excerpt:
      "Between the headliners and the overpriced noodles, a festival field is where strangers briefly agree to be happy at the same time.",
    category: "music",
    cover: {
      src: "/photos/box-1.jpg",
      alt: "A woman with sunglasses raising her hand in a festival crowd",
      width: 420,
      height: 280,
    },
    authorId: "rafi",
    publishedAt: "2026-10-27",
    tags: ["festival", "live music", "crowds"],
    featured: false,
    body: [
      {
        type: "p",
        text: "Ask people why they go to music festivals and they will name the line-up. Ask them what they remember a year later and the answer changes. They remember the stranger who shared an umbrella, the song nobody knew until the whole field knew it, and the walk back to the tent with ringing ears and a head full of other people's laughter.",
      },
      {
        type: "p",
        text: "I have been going to festivals for twelve summers, and the best sets I have seen were rarely on the biggest stage. They happened in tents with sagging roofs, at three in the afternoon, to audiences small enough to count. The band could hear every word you shouted back, and you could hear them breathe between verses.",
      },
      { type: "h2", text: "The in-between hours" },
      {
        type: "p",
        text: "The in-between hours are the real festival. The queue for coffee that turns into a twenty-minute conversation. The grass where you lie down because your feet have finally given up. The moment the sun drops behind the main stage and the whole crowd turns, without agreeing to, to face the same colour in the sky.",
      },
      {
        type: "quote",
        text: "A festival is a city that exists for three days, built entirely out of people who chose to be there.",
      },
      {
        type: "p",
        text: "There are practical rules, of course. Bring earplugs; your future self will thank you. Carry a paper map because the signal disappears the moment the first act starts. Drink more water than you think is sensible. And when the band you came for finally plays, put the phone away for at least one song. Nobody ever replayed a shaky video and felt what they felt standing there.",
      },
      {
        type: "p",
        text: "What a festival really gives you is a few days where nobody asks what you do for a living. You are simply someone with a wristband, a pair of tired legs and a place near the front. That is more than enough.",
      },
    ],
  }),
  define({
    slug: "the-quiet-art-of-a-slow-morning",
    title: "The quiet art of a slow morning",
    excerpt:
      "Ten unhurried minutes with a warm cup can change the shape of the whole day. Here is how to protect them.",
    category: "lifestyle",
    cover: {
      src: "/photos/box-2.jpg",
      alt: "Knitted mittens wrapped around a white cup of hot coffee",
      width: 420,
      height: 280,
    },
    authorId: "lamia",
    publishedAt: "2026-10-21",
    tags: ["rituals", "coffee", "mornings"],
    featured: false,
    body: [
      {
        type: "p",
        text: "For years my mornings were a relay race. Alarm, phone, shower, inbox, door. By the time I sat down at my desk I had already been awake for ninety minutes without once noticing that I was alive. The change began, as most good changes do, by accident: a power cut, a cold flat and a single cup of coffee that I had to make on a camping stove.",
      },
      {
        type: "p",
        text: "Standing in the dark kitchen, watching a small blue flame, I realised I had nowhere to be for ten minutes. Nothing on my phone could be refreshed because the router was off. So I simply held the cup in both hands, felt it warm my fingers through woollen gloves, and watched the window turn from black to grey to pale gold.",
      },
      { type: "h2", text: "Make it small enough to survive a bad day" },
      {
        type: "p",
        text: "A slow morning does not need an hour, a yoga mat or a gratitude journal. It needs a boundary. Mine is simple: the first ten minutes belong to nobody. No screens, no news, no planning. I make the coffee the slow way, I drink it by the window, and I let my mind wander wherever it wants to go before it is given a job.",
      },
      {
        type: "p",
        text: "Some days the ten minutes shrink to three. That is fine. A ritual only has to be small enough to survive your worst week. What matters is that you showed up and told your day, quietly, that it would start on your terms.",
      },
      {
        type: "quote",
        text: "You cannot always control what the day brings. You can control the first ten minutes of it.",
      },
      {
        type: "p",
        text: "I still have the camping stove. It sits on the shelf next to the good mugs, a reminder that sometimes the best things arrive when everything else is switched off.",
      },
    ],
  }),
];

export const featuredPost: Post = posts.find((post) => post.featured) ?? posts[0];
