import Link from "next/link";
import type { cases } from "@/lib/content";
type Case = (typeof cases)[number];
/** Case card with abstract art generated from the brand colours. Hover: art scales, arrow spins, tags slide. */
export default function CaseCard({ c, big }: { c: Case; big?: boolean }) {
  return (
    <Link href={`/work/${c.slug}`} className={`case ${big ? "case-big" : ""}`}>
      <div className="case-art" style={{ background: c.color, color: c.ink }}>
        <span className="case-shape s1" style={{ borderColor: c.ink }} /><span className="case-shape s2" style={{ background: c.ink }} />
        <b className="case-client">{c.client}</b>
        <span className="case-go" aria-hidden>↗</span>
      </div>
      <div className="case-meta"><h3>{c.title}</h3><p>{c.tags.join(" · ")} — {c.year}</p></div>
    </Link>
  );
}
