import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3006"),
  title: { default: "Halcyon Studio — Brand, Product & Web Design Agency", template: "%s — Halcyon Studio" },
  description: "Halcyon is an independent creative agency in Lisbon and Berlin designing brands, digital products and websites that people love to use.",
  openGraph: { type: "website", siteName: "Halcyon Studio" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <Motion />
        <PageTransition><main id="main">{children}</main></PageTransition>
        <footer className="ftr">
          <div className="ftr-top">
            <p className="ftr-big" data-split>Let's make something <em>worth talking about.</em></p>
            <Link href="/contact" className="pill pill-lg" data-magnetic>hello@halcyon.studio →</Link>
          </div>
          <div className="ftr-cols">
            <div><b>Lisbon</b><p>Rua da Boavista 72<br />1200-066 Lisboa</p></div>
            <div><b>Berlin</b><p>Torstraße 140<br />10119 Berlin</p></div>
            <div><b>Follow</b><p><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a><br /><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></p></div>
            <div><b>Sitemap</b><p><Link href="/work">Work</Link> · <Link href="/services">Services</Link><br /><Link href="/about">Studio</Link> · <Link href="/contact">Contact</Link></p></div>
          </div>
          <p className="ftr-word" aria-hidden>Halcyon</p>
          <p className="ftr-copy">© {new Date().getFullYear()} Halcyon Studio Lda. Crafted with care.</p>
        </footer>
      </body>
    </html>
  );
}
