"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../../lib/site";
import { useAuth } from "../auth/AuthProvider";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

/**
 * The magazine masthead: category links on the left, the wordmark in the middle, day/night
 * switch and account on the right. On small screens it becomes a full-screen menu with large
 * numbered links. It tightens and gains a rule once the page is scrolled.
 */
export default function Masthead() {
  const pathname = usePathname();
  const { user, status } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Escape closes the menu, growing to desktop size closes it too, and the page behind stays still while it is open
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isCurrent = (href: string): boolean => !href.includes("?") && pathname === href;
  const left = navLinks.slice(0, 4);
  const about = navLinks[4];

  const accountLink =
    status === "ready" && user ? (
      <Link href="/account" className="group label flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[0.65rem] text-paper transition-colors group-hover:bg-accent">
          {user.name.slice(0, 1).toUpperCase()}
        </span>
        <span className="hidden xl:inline link-sweep">Account</span>
      </Link>
    ) : (
      <Link href="/login" className="label link-sweep">
        Sign in
      </Link>
    );

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled || open ? "border-b border-rule bg-paper/92 py-3 backdrop-blur-md" : "border-b border-transparent bg-paper py-5"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: sections (desktop) */}
        <nav aria-label="Magazine sections" className="hidden items-center gap-7 lg:flex">
          {left.map((item) => (
            <Link key={item.id} href={item.href} className="label link-sweep">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Centre: wordmark */}
        <div className="lg:justify-self-center">
          <Logo className={scrolled ? "h-5" : "h-6 sm:h-7"} />
        </div>

        {/* Right: about, day/night, account (desktop) and the menu button (mobile) */}
        <div className="flex items-center justify-end gap-5 sm:gap-6">
          <Link
            href={about.href}
            aria-current={isCurrent(about.href) ? "page" : undefined}
            className="label link-sweep hidden lg:inline"
          >
            {about.label}
          </Link>
          <ThemeToggle />
          <div className="hidden lg:block">{accountLink}</div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label cursor-pointer lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Full-screen menu (inert while closed so hidden links cannot be tabbed to) */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-[var(--menu-top,4.25rem)] overflow-y-auto bg-paper transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex min-h-full max-w-7xl flex-col justify-between px-5 pb-10 pt-8 sm:px-8">
          <ul className="space-y-1">
            {navLinks.map((item, index) => (
              <li key={item.id} className="overflow-hidden border-b border-rule">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${120 + index * 70}ms` : "0ms" }}
                  className={`group flex items-baseline gap-4 py-4 transition-all duration-700 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                >
                  <span className="label text-accent">0{index + 1}</span>
                  <span className="font-display text-4xl font-medium italic transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center justify-between">
            <div onClick={() => setOpen(false)}>{accountLink}</div>
            <p className="label text-muted">Issue Nº 47</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
