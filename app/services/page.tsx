import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/content";
export const metadata: Metadata = { title: "Services", description: "Brand identity, digital product, websites and motion design services." };
export default function Services() {
  return (
    <section className="sec page-top">
      <p className="eyebrow">Services</p>
      <h1 className="h1" data-split>Everything a brand needs to move.</h1>
      <div className="svc-blocks">
        {services.map((s, i) => (
          <article key={s.name} className="svc-block" data-reveal>
            <span className="n">0{i + 1}</span>
            <div><h2 className="h2">{s.name}</h2><p className="lead">{s.text}</p></div>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="center"><Link href="/contact" className="pill pill-dark pill-lg" data-magnetic>Tell us about your project →</Link></div>
    </section>
  );
}
