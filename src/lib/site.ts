import type { NavLink } from "../types";

/** Central site configuration: one place for names, URLs and SEO text. */
export interface SiteConfig {
  name: string;
  tagline: string;
  url: string;
  description: string;
  keywords: string[];
  author: {
    name: string;
    github: string;
    website: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Minimo",
  tagline: "A quiet magazine in black and white",
  // No trailing slash, so paths can be appended safely
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://minimo.lamiakajal.com").replace(/\/+$/, ""),
  description:
    "Minimo is a black-and-white magazine about lifestyle, photography, music and slow travel, edited by Lamia Kajal.",
  keywords: [
    "Minimo magazine",
    "Lamia Kajal",
    "Lamia Kajal editor",
    "lamiakajal.com",
    "lifestyle magazine",
    "photo diary",
    "music stories",
    "slow travel",
    "black and white photography",
  ],
  author: {
    name: "Lamia Kajal",
    github: "https://github.com/lamiakajal",
    website: "https://lamiakajal.com",
  },
};

/** The four sections of the magazine double as the main navigation. */
export const navLinks: NavLink[] = [
  { label: "Lifestyle", href: "/journal?category=lifestyle", id: "lifestyle" },
  { label: "Photodiary", href: "/photodiary", id: "photodiary" },
  { label: "Music", href: "/journal?category=music", id: "music" },
  { label: "Travel", href: "/journal?category=travel", id: "travel" },
  { label: "About", href: "/about", id: "about" },
];
