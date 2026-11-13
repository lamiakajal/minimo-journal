import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../../components/layout/LegalPage";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Minimo stores about you, why, and how to have it removed.",
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    title: "What we collect",
    body: [
      "If you create an account we store your name, your email address and a scrambled (hashed) version of your password. We never store the password itself and cannot read it.",
      "If you like or save a story, or write a comment, we store that activity together with your account so it can be shown back to you and to other readers where relevant (comments are public).",
      "If you join the Sunday letter we store your email address and nothing else.",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "When you sign in, one cookie keeps you signed in. It is marked HttpOnly, so scripts on the page cannot read it, and it expires after a few days. We use no advertising cookies and no third-party trackers.",
      "Your choice between the day and the night edition is kept in your browser's local storage so the page looks right when you return.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "Only to run the magazine: to sign you in, to show your reading list and comments, and to send the letter you asked for. We do not sell data, and we do not share it with advertisers.",
    ],
  },
  {
    title: "Fonts",
    body: [
      "The typefaces are loaded from Google Fonts. Google may therefore receive your IP address when a page opens. Self-hosting the fonts removes this and is described in the project documentation.",
    ],
  },
  {
    title: "Your rights",
    body: [
      `You can ask to see, correct or delete your data at any time by writing to the editor through ${siteConfig.author.website}. Deleting your account removes your profile, your reading list and your reactions.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="November 8, 2026"
      intro="Minimo collects as little as it can. This page explains exactly what, in plain language."
      sections={sections}
    />
  );
}
