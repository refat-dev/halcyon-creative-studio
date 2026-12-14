import type { Metadata } from "next";
import CaseCard from "@/components/CaseCard";
import { cases } from "@/lib/content";
export const metadata: Metadata = { title: "Work", description: "Case studies in brand identity, digital product and web design." };
export default function Work() {
  return (
    <section className="sec page-top">
      <p className="eyebrow">Work</p>
      <h1 className="h1" data-split>Brands, products and sites we're proud of.</h1>
      <div className="work-grid" data-reveal="stagger">{cases.map((c, i) => <CaseCard key={c.slug} c={c} big={i % 3 === 0} />)}</div>
    </section>
  );
}
