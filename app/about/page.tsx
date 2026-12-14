import type { Metadata } from "next";
import { team } from "@/lib/content";
export const metadata: Metadata = { title: "Studio", description: "Meet the Halcyon team in Lisbon and Berlin." };
export default function About() {
  return (
    <>
      <section className="sec page-top">
        <p className="eyebrow">Studio</p>
        <h1 className="h1" data-split>Twenty-two people who care a little too much.</h1>
        <div className="about-cols" data-reveal="stagger">
          <p className="lead">Halcyon was founded in 2016 by Mia Laurent after a decade at global agencies. The idea was simple: senior people doing the work, not just selling it.</p>
          <p className="muted">Today we're 22 strategists, designers, developers and producers across two cities. We take on around twelve projects a year, so each one gets our full attention.</p>
        </div>
        <dl className="stats" data-reveal="stagger">{[["120+", "Projects shipped"], ["38", "Awards"], ["22", "Humans"], ["2", "Studios"]].map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="sec">
        <h2 className="h2" data-split>The team</h2>
        <div className="team-grid" data-reveal="stagger">
          {team.map((m) => (
            <figure key={m.name} className="member"><div className="avatar" style={{ background: m.color, color: m.color === "#111111" || m.color === "#2B3BFF" ? "#fff" : "#111" }}>{m.name.split(" ").map((x) => x[0]).join("")}</div><figcaption><b>{m.name}</b><span>{m.role}</span></figcaption></figure>
          ))}
        </div>
      </section>
    </>
  );
}
