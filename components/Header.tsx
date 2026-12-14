"use client";
/** Header with animated full-screen menu (themarcus.com pattern, P9): clip-path wipe + staggered links. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [["/", "Home"], ["/work", "Work"], ["/services", "Services"], ["/about", "Studio"], ["/contact", "Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [open]);
  return (
    <>
      <header className="hdr">
        <Link href="/" className="brand" aria-label="Halcyon Studio home"><span className="brand-mark" aria-hidden />Halcyon<em>studio</em></Link>
        <nav className="hdr-nav" aria-label="Main">{links.slice(1).map(([h, l]) => <Link key={h} href={h} className={path.startsWith(h) ? "on" : ""}><span data-hover={l}>{l}</span></Link>)}</nav>
        <div className="hdr-right">
          <Link href="/contact" className="pill" data-magnetic>Start a project</Link>
          <button className={`burger ${open ? "x" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}><span /><span /></button>
        </div>
      </header>
      <div id="menu" className={`menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Menu">{links.map(([h, l], i) => <Link key={h} href={h} style={{ transitionDelay: open ? `${0.25 + i * 0.06}s` : "0s" }} tabIndex={open ? 0 : -1}><sup>0{i + 1}</sup>{l}</Link>)}</nav>
        <p className="menu-foot">hello@halcyon.studio · Lisbon & Berlin</p>
      </div>
    </>
  );
}
