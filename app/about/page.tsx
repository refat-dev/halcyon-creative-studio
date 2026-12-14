import type { Metadata } from "next";
import { team } from "@/lib/content";
import Photo from "@/components/Photo";
import { studioPhotos, teamPhotos } from "@/lib/images";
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
        <div className="studio-photos" data-reveal="stagger">
          <div><Photo img={studioPhotos.team} w={1000} ratio={0.62} sizes="(max-width: 760px) 100vw, 60vw" /></div>
          <div><Photo img={studioPhotos.workshop} w={700} ratio={0.88} sizes="(max-width: 760px) 100vw, 40vw" /></div>
        </div>
        <dl className="stats" data-reveal="stagger">{[["120+", "Projects shipped"], ["38", "Awards"], ["22", "Humans"], ["2", "Studios"]].map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="sec">
        <h2 className="h2" data-split>The team</h2>
        <div className="team-grid" data-reveal="stagger">
          {team.map((m) => (
            <figure key={m.name} className="member"><div className="avatar" style={{ background: m.color }}><Photo img={teamPhotos[m.name]} w={500} ratio={1.25} sizes="(max-width: 760px) 100vw, 33vw" /></div><figcaption><b>{m.name}</b><span>{m.role}</span></figcaption></figure>
          ))}
        </div>
      </section>
    </>
  );
}
