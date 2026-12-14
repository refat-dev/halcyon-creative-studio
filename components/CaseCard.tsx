import Link from "next/link";
import type { cases } from "@/lib/content";
import Photo from "./Photo";
import { casePhotos } from "@/lib/images";
type Case = (typeof cases)[number];
/** Case card with the key visual on a brand-colour ground. Hover: photo scales, arrow spins, tags slide. */
export default function CaseCard({ c, big }: { c: Case; big?: boolean }) {
  return (
    <Link href={`/work/${c.slug}`} className={`case ${big ? "case-big" : ""}`}>
      <div className="case-art" style={{ background: c.color, color: c.ink }}>
        <Photo img={casePhotos[c.slug]} w={big ? 1200 : 800} ratio={big ? 0.8 : 0.75} sizes={big ? "(max-width: 760px) 100vw, 90vw" : "(max-width: 760px) 100vw, 45vw"} className="case-photo" />
        <b className="case-client">{c.client}</b>
        <span className="case-go" aria-hidden>↗</span>
      </div>
      <div className="case-meta"><h3>{c.title}</h3><p>{c.tags.join(" · ")} — {c.year}</p></div>
    </Link>
  );
}
