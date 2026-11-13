import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AuthProvider } from "../components/auth/AuthProvider";
import Footer from "../components/layout/Footer";
import Masthead from "../components/layout/Masthead";
import JsonLd from "../components/seo/JsonLd";
import Preloader from "../components/ui/Preloader";
import RouteProgress from "../components/ui/RouteProgress";
import ScrollRail from "../components/ui/ScrollRail";
import { siteJsonLd } from "../lib/jsonld";
import { siteConfig } from "../lib/site";
import { themeInitScript } from "../lib/theme";

const title = `${siteConfig.name} | ${siteConfig.tagline} by ${siteConfig.author.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.website }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: "magazine",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    title,
    description: siteConfig.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${siteConfig.name}, a magazine edited by ${siteConfig.author.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  // Optional: set GOOGLE_SITE_VERIFICATION to prove ownership in Google Search Console
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The browser UI (address bar on phones) matches the system theme
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0f" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved (or system) theme before the first paint, so there is no flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/*
          Fonts are loaded by the visitor's browser instead of during `next build`,
          so a slow or blocked connection to Google can never break the build (CI).
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Ubuntu:wght@300;400;500&display=swap"
        />
      </head>
      {/* suppressHydrationWarning: browser extensions often add attributes to <body> */}
      <body suppressHydrationWarning>
        {/* Without JavaScript the scroll-reveal never runs and the loading screen never closes */}
        <noscript>
          <style>{".reveal,.quote-word{opacity:1!important;transform:none!important}.preloader{display:none!important}"}</style>
        </noscript>

        <JsonLd data={siteJsonLd()} />
        <Preloader />
        <ScrollRail />
        <RouteProgress />

        {/* Lets keyboard users jump straight past the navigation */}
        <a
          href="#main"
          className="label sr-only z-[3000] bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        <AuthProvider>
          <Masthead />
          <main id="main">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
