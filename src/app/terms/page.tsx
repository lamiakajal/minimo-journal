import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../../components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The simple rules for reading, commenting and sharing on Minimo.",
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    title: "Reading and sharing",
    body: [
      "Minimo is free to read. You are welcome to share links to any story. Please do not copy whole articles or photographs elsewhere without asking the person who made them.",
    ],
  },
  {
    title: "Words and photographs",
    body: [
      "Every article and photograph belongs to its author or photographer. Quoting a short passage with a clear credit and a link back is always fine.",
    ],
  },
  {
    title: "Your account",
    body: [
      "Keep your password private and choose one that is not used anywhere else. You are responsible for what happens under your account. We may close accounts that are used to harass others or to send spam.",
    ],
  },
  {
    title: "Comments",
    body: [
      "Comments are public. Be kind, stay on topic and write only what you would say to someone sitting across the table. We may remove comments that are abusive, misleading or promotional, and we are not obliged to explain each decision.",
    ],
  },
  {
    title: "No guarantees",
    body: [
      "We take care over every story, but Minimo is provided as it is. Travel notes reflect personal experience, so please check local conditions before you set out. We may change or pause the site at any time.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="November 8, 2026"
      intro="A short list of fair rules for everyone who reads, comments and shares on Minimo."
      sections={sections}
    />
  );
}
