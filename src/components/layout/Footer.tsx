import Link from "next/link";
import { FaFacebookF, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";
import Logo from "../ui/Logo";
import { siteConfig } from "../../lib/site";

const sections = [
  { label: "Lifestyle", href: "/journal?category=lifestyle" },
  { label: "Photodiary", href: "/photodiary" },
  { label: "Music", href: "/journal?category=music" },
  { label: "Travel", href: "/journal?category=travel" },
];

const magazine = [
  { label: "About Minimo", href: "/about" },
  { label: "All stories", href: "/journal" },
  { label: "Your account", href: "/account" },
  { label: "Sign in", href: "/login" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
];

const social = [
  { id: "facebook", label: "Facebook", Icon: FaFacebookF, href: "https://facebook.com" },
  { id: "twitter", label: "Twitter", Icon: FaTwitter, href: "https://twitter.com" },
  { id: "instagram", label: "Instagram", Icon: FaInstagram, href: "https://instagram.com" },
  { id: "github", label: "GitHub", Icon: FaGithub, href: siteConfig.author.github },
];

/** Magazine colophon: a huge outlined wordmark, link columns, social links and the small print. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-7" />
            <p className="mt-6 max-w-sm text-lg text-muted">
              A quiet magazine about lifestyle, photography, music and slow travel. Edited by {siteConfig.author.name} and read
              everywhere.
            </p>
            <ul className="mt-8 flex gap-3">
              {social.map(({ id, label, Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-paper"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {[
              { title: "Sections", links: sections },
              { title: "Magazine", links: magazine },
              { title: "Small print", links: legal },
            ].map((group) => (
              <div key={group.title}>
                <h2 className="label text-accent">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="link-sweep font-serif text-lg">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Giant outlined wordmark */}
        <p
          aria-hidden="true"
          className="text-outline mt-14 select-none text-center font-display text-[26vw] font-semibold italic leading-[0.8] tracking-tight sm:text-[length:min(22vw,20rem)]"
        >
          Minimo
        </p>

        <div className="label flex flex-col items-center justify-between gap-3 border-t border-rule py-6 text-center text-muted sm:flex-row sm:text-left">
          <p>
            &copy; {year} Minimo. All photographs and words belong to their makers.
          </p>
          <p>
            Edited by{" "}
            <a
              href={siteConfig.author.website}
              target="_blank"
              rel="author noopener noreferrer"
              className="link-sweep text-ink"
            >
              {siteConfig.author.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
