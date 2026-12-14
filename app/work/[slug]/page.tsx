import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/lib/content";
import Photo from "@/components/Photo";
import { casePhotos } from "@/lib/images";
export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCase(params.slug); return c ? { title: `${c.client} — ${c.title}`, description: c.brief } : {};
}
export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug); if (!c) notFound();
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  return (
    <article>
      <section className="sec page-top">
        <p className="eyebrow">{c.client} · {c.year}</p>
        <h1 className="h1" data-split>{c.title}</h1>
        <div className="case-facts" data-reveal="stagger"><div><b>Services</b>{c.tags.join(", ")}</div><div><b>Result</b>{c.result}</div><div><b>Year</b>{c.year}</div></div>
      </section>
      <div className="case-hero" style={{ background: c.color, color: c.ink }} data-reveal><Photo img={casePhotos[c.slug]} w={1600} ratio={0.56} priority sizes="100vw" className="case-photo" /><b>{c.client}</b></div>
      <section className="sec case-text">
        <h2 className="h3">The brief</h2><p className="lead" data-reveal>{c.brief}</p>
        <h2 className="h3">What we did</h2>
        <ul className="outcomes" data-reveal="stagger">{c.outcome.map((o) => <li key={o}>{o}</li>)}</ul>
      </section>
      <Link href={`/work/${next.slug}`} className="next-case has-photo" style={{ background: next.color, color: next.ink }}><Photo img={casePhotos[next.slug]} w={1600} ratio={0.5} sizes="100vw" className="case-photo" /><span>Next case</span><b>{next.client} — {next.title}</b></Link>
    </article>
  );
}
