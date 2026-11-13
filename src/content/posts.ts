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
  define({
    slug: "two-days-one-bridge-no-plan",
    title: "Two days, one bridge, no plan",
    excerpt:
      "We arrived in a foggy city with a single landmark on our list. Everything good that happened came from the hours we left empty.",
    category: "travel",
    cover: {
      src: "/photos/box-3.jpg",
      alt: "Two friends making peace signs in front of a bridge in fog",
      width: 420,
      height: 280,
    },
    authorId: "nusrat",
    publishedAt: "2026-10-14",
    tags: ["city breaks", "walking", "fog"],
    featured: false,
    body: [
      {
        type: "p",
        text: "The plan was to see one bridge. That was it. A friend had told us it was the most photographed structure in the country and we wanted to find out why, so we booked two nights, packed light and promised each other not to build an itinerary.",
      },
      {
        type: "p",
        text: "Naturally, the fog arrived first. We walked to the viewpoint on the first morning and found a white wall where the bridge should have been. People around us sighed and checked their phones. We laughed, made peace signs at the nothing and took a photograph of ourselves in front of it, which is now my favourite picture of the whole trip.",
      },
      { type: "h2", text: "What the empty hours gave us" },
      {
        type: "p",
        text: "With the main attraction hidden, we had no choice but to wander. We found a bakery that sold cardamom buns still warm from the oven. We found a bookshop with a cat asleep on the poetry shelf. We found a hill with a bench and a view of rooftops, where an old man told us which chimney belonged to which family, a lesson in local history that no guidebook could match.",
      },
      {
        type: "p",
        text: "On the second afternoon the fog finally lifted, quickly, as if someone had pulled a curtain. The bridge appeared, enormous and orange against the blue, and it was every bit as impressive as promised. But we had already got what we came for, without noticing. We had learned to read a city at walking speed.",
      },
      {
        type: "p",
        text: "If you visit somewhere famous, leave at least half your hours unplanned. The postcard sight will be there tomorrow. The bakery, the cat and the old man on the bench might not.",
      },
    ],
  }),
  define({
    slug: "what-the-fog-taught-me-about-walking",
    title: "What the fog taught me about walking",
    excerpt:
      "On a misty ridge with no view at all, I finally understood why people say the journey matters more than the summit.",
    category: "lifestyle",
    cover: {
      src: "/photos/box-4.jpg",
      alt: "A hiker in a woollen beanie and jacket looking into misty hills",
      width: 420,
      height: 280,
    },
    authorId: "tanvir",
    publishedAt: "2026-10-07",
    tags: ["hiking", "mindfulness", "photography"],
    featured: false,
    body: [
      {
        type: "p",
        text: "I climbed the ridge for the view. Everybody does. A photographer's reputation is built on the sunrise he caught from the top, and I had carried a tripod, two lenses and a thermos up four hundred metres of wet stone to earn mine.",
      },
      {
        type: "p",
        text: "At the summit there was nothing. A grey wall of mist, soft and total, closed around us at arm's length. My friend stood in front of it with his hands in his pockets, looking at nothing, and I raised the camera out of habit. Then I lowered it again. There was something in that stillness that I did not want to interrupt with a shutter.",
      },
      { type: "h2", text: "Seeing less, noticing more" },
      {
        type: "p",
        text: "Without a horizon to chase, my attention fell back to small things. The sound of our boots on gravel. The wet smell of moss. Droplets of water lined up on the strap of my bag like tiny lenses. I realised I had been walking for years with my eyes fixed on the next landmark, missing the ground that carried me there.",
      },
      {
        type: "quote",
        text: "Fog does not hide the world. It edits it down to what is close enough to matter.",
        cite: "Tanvir Alam",
      },
      {
        type: "p",
        text: "We waited an hour. The mist never lifted. We ate sandwiches in near silence, took one photograph, this one, and walked back down feeling oddly rich. I have shot sunrises since, and some are better pictures. But none taught me as much as the morning I came home with a single frame and a quieter head.",
      },
    ],
  }),
  define({
    slug: "a-playlist-for-dirt-roads",
    title: "A playlist for dirt roads",
    excerpt:
      "Some songs only make sense with the windows down and gravel under the tyres. These are the ones we keep for the long way home.",
    category: "music",
    cover: {
      src: "/photos/box-5.jpg",
      alt: "A woman in a wide-brimmed hat and patterned poncho walking down a country path",
      width: 420,
      height: 280,
    },
    authorId: "rafi",
    publishedAt: "2026-09-30",
    tags: ["playlists", "road trips", "folk"],
    featured: false,
    body: [
      {
        type: "p",
        text: "A good road playlist has a shape. It begins with something gentle that lets the engine settle, builds to a song everyone can shout, dips into a stretch of quiet and saves the best for the last forty minutes, when the light goes golden and no one wants to talk.",
      },
      {
        type: "p",
        text: "I have been refining mine for years, mostly by testing it on the same dirt road behind my grandfather's village. The rules are simple. Acoustic guitars sound better on gravel. Female harmonies sound better at dusk. And anything with a slide guitar belongs to the last hour, when the dust catches the sunlight and the car feels like it is floating.",
      },
      { type: "h2", text: "How to build your own" },
      {
        type: "p",
        text: "Start with ten songs you could sing without the lyrics. Add three that make you slightly sad in a pleasant way. Remove anything that needs a screen to appreciate. Then drive the route once, listening for the songs that fight the landscape, and replace them with ones that agree with it.",
      },
      {
        type: "p",
        text: "Pay attention to the transitions as well. A song that ends in a fade will make the next one feel like a fresh start. A song that ends abruptly feels like a cliff. You are not just choosing music; you are choosing the pauses between the music, and that is where the road gets to speak.",
      },
      {
        type: "p",
        text: "My current favourite closer is a six-minute instrumental that I will not name, because the point is to find your own. Park somewhere safe, switch off the engine and let the last chord fade into the sound of wind in the grass. That silence is the final track.",
      },
    ],
  }),
  define({
    slug: "driving-north-until-the-road-ends",
    title: "Driving north until the road ends",
    excerpt:
      "Three hours without another car, a curve in the tarmac and a landscape so white it looked unfinished.",
    category: "travel",
    cover: {
      src: "/photos/box-6.jpg",
      alt: "An empty tarmac road curving through a snowy landscape",
      width: 420,
      height: 280,
    },
    authorId: "nusrat",
    publishedAt: "2026-09-22",
    tags: ["road trip", "winter", "solitude"],
    featured: false,
    body: [
      {
        type: "p",
        text: "There is a road in the far north that simply stops. No sign announces it. The tarmac narrows, the snow takes over and the horizon folds into a pale blue line. We drove towards it for three hours, passing one farmhouse, a flock of sheep in jackets of frost and not a single other vehicle.",
      },
      {
        type: "p",
        text: "The silence in the car changed as the miles stacked up. At first we chatted. Then we described what we saw in short sentences. By the last hour we were simply driving, sharing a flask of tea and taking turns to say, quietly, look at that.",
      },
      { type: "h2", text: "Practical notes for the empty road" },
      {
        type: "p",
        text: "Fill the tank when you see a petrol station; you will not see another. Carry a blanket, a shovel and more food than you expect to eat. Tell somebody your route. Download the maps before you leave because the signal fades long before the road does. And drive slower than feels necessary: ice does not announce itself either.",
      },
      {
        type: "quote",
        text: "Solitude is not the absence of people. It is the presence of enough space to hear yourself think.",
      },
      {
        type: "p",
        text: "When the tarmac finally gave way, we parked and stepped out. The cold was so clean it felt like a new sense. We stood for ten minutes without photographing anything, then turned around and drove south with the heater on and the radio off, carrying a small, private piece of white silence home with us.",
      },
    ],
  }),
  define({
    slug: "why-we-still-buy-vinyl",
    title: "Why we still buy vinyl",
    excerpt:
      "Streaming made every song available. Records made one album matter again. A short defence of the slow way to listen.",
    category: "music",
    cover: {
      src: "/photos/vinyl.svg",
      alt: "A black and white drawing of a vinyl record with concentric grooves",
      width: 800,
      height: 534,
    },
    authorId: "rafi",
    publishedAt: "2026-09-15",
    tags: ["vinyl", "listening", "collecting"],
    featured: false,
    body: [
      {
        type: "p",
        text: "Last winter I bought a record I did not need. It was a second-hand pressing of an album I already owned on three different services, and it cost more than a month of my streaming subscription. I carried it home under my coat like contraband and, for the first time in years, listened to an album from the first note to the last.",
      },
      {
        type: "p",
        text: "That is the real appeal of vinyl, and it is not about sound quality, whatever the forums argue. It is about friction. A record asks something of you. You have to choose it, take it out of the sleeve, lower the needle and, twenty minutes later, stand up and turn it over. That small effort is a promise that you are really going to listen.",
      },
      { type: "h2", text: "Owning less, hearing more" },
      {
        type: "p",
        text: "When every song in the world is one tap away, none of them feels precious. A shelf of two hundred records is the opposite of infinite, and that limit is a gift. You start to know each album the way you know a friend's handwriting: the crackle before track three, the scratch that makes the piano jump, the cover you have stared at so long it feels like a place.",
      },
      {
        type: "p",
        text: "I am not saying streaming is the enemy. I use it daily to discover music and to listen in the car. But I also keep a ritual that no algorithm can offer: a Sunday afternoon, one side of one record and a cup of tea going cold on the arm of the sofa. When the needle lifts at the end of the side, the silence that follows is the best bit of the whole experience.",
      },
    ],
  }),
  define({
    slug: "a-beginners-guide-to-slow-travel",
    title: "A beginner's guide to slow travel",
    excerpt:
      "Stay longer, see less, and let one place work its way into you. Six habits that turn a holiday into a journey.",
    category: "travel",
    cover: {
      src: "/photos/map.svg",
      alt: "A black and white drawing of a folded map with a dotted route",
      width: 800,
      height: 534,
    },
    authorId: "nusrat",
    publishedAt: "2026-09-08",
    tags: ["slow travel", "guides", "planning"],
    featured: false,
    body: [
      {
        type: "p",
        text: "Slow travel is not a trend. It is what travelling used to be before cheap flights made it possible to see five countries in a week. The idea is simple: spend more time in fewer places, travel over land where you can, and let a destination reveal itself instead of ticking it off a list.",
      },
      { type: "h2", text: "Six habits worth borrowing" },
      {
        type: "p",
        text: "First, book your first two nights only. Everything after that can be decided once you have met the place. Second, choose a base and make day trips; unpacking once is a small luxury that changes your mood. Third, eat where the menu is short and the room is full of people who live nearby.",
      },
      {
        type: "p",
        text: "Fourth, use local transport and give it time. A slow train between two towns teaches you more about a country than any tour. Fifth, learn ten words of the language, and use them badly and cheerfully. People respond to effort, not accuracy. Sixth, leave one afternoon a week completely empty and sit somewhere with a notebook.",
      },
      {
        type: "quote",
        text: "You do not discover a place by crossing it. You discover it by staying until it forgets you are a visitor.",
        cite: "Nusrat Jahan",
      },
      {
        type: "p",
        text: "You will see fewer sights. You will also remember more of them. Ask anyone who has spent a week in one village what they know about it and they will talk for an hour. Ask someone who saw eight cities in the same time and they will show you a photograph of a fountain.",
      },
    ],
  }),
];

export const featuredPost: Post = posts.find((post) => post.featured) ?? posts[0];
