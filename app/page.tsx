/**
 * Home: design-file hero (selection frame + multiplayer cursors) → client marquee →
 * pinned horizontal case track → blur-in manifesto → services list → stacked process cards → team teaser.
 */
import Link from "next/link";
import Collaborators from "@/components/Collaborators";
import CaseCard from "@/components/CaseCard";
import { cases, clients, services, team } from "@/lib/content";
import Photo from "@/components/Photo";
import { teamPhotos } from "@/lib/images";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Collaborators />
        <p className="hero-kicker">Independent creative studio — Lisbon & Berlin</p>
        <div className="sel" aria-hidden><i /><i /><i /><i /><span className="sel-tag">H1 · Instrument Serif · 160</span></div>
        <h1 className="hero-title" data-split>We design brands people <em>actually</em> fall for.</h1>
        <div className="hero-row">
          <p className="hero-lead" data-reveal>Strategy, identity, digital product and web for ambitious companies — built by a small team that sweats every pixel.</p>
          <Link href="/work" className="pill pill-dark" data-magnetic>See our work ↘</Link>
        </div>
        <div className="ruler" aria-hidden>{Array.from({ length: 40 }, (_, i) => <span key={i}>{i % 5 === 0 ? i * 50 : ""}</span>)}</div>
      </section>

      <section className="marquee" aria-label="Clients">
        <div className="mq-track">{[...clients, ...clients].map((c, i) => <span key={i}>{c}<i>✳</i></span>)}</div>
      </section>

      <section className="hwork" data-hscroll aria-labelledby="hw-title">
        <div className="h-track">
          <div className="h-intro"><p className="eyebrow">Selected work</p><h2 id="hw-title" className="h2">Recent <em>work</em></h2><p className="muted">A selection from 120+ engagements across brand, product and web.</p><Link href="/work" className="pill">All projects →</Link></div>
          {cases.map((c) => <CaseCard key={c.slug} c={c} big />)}
        </div>
      </section>

      <section className="manifesto" data-blur>
        <p>We believe the best brands feel inevitable. Clear in strategy, bold in craft, human in every detail — and fast. That's the standard we hold ourselves to on every project, big or small.</p>
      </section>

      <section className="sec">
        <div className="sec-head"><p className="eyebrow">What we do</p><h2 className="h2" data-split>Four disciplines, one team</h2></div>
        <ul className="svc-list" data-reveal="stagger">
          {services.map((s, i) => (
            <li key={s.name}><Link href="/services"><span className="n">0{i + 1}</span><b>{s.name}</b><span className="muted">{s.text}</span><span className="arr">→</span></Link></li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="sec-head"><p className="eyebrow">How we work</p><h2 className="h2" data-split>A process without the theatre</h2></div>
        <div className="stack">
          {[["Discover", "Two weeks of interviews, audits and workshops to find the one idea worth building around."], ["Define", "Strategy, positioning and a creative platform the whole company can rally behind."], ["Design", "Identity, product and web designed in parallel — tested with real people every sprint."], ["Deliver", "Production-ready code, guidelines and a team trained to keep the brand alive."]].map(([t, d], i) => (
            <article key={t} className="stack-card" style={{ top: `${110 + i * 22}px`, background: ["#2B3BFF", "#FF6A3D", "#C6FF4A", "#111"][i], color: i === 2 ? "#111" : "#fff" }}>
              <span className="n">0{i + 1}</span><h3>{t}</h3><p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec team-teaser">
        <h2 className="h2" data-split>Small team. Big output.</h2>
        <div className="faces" data-reveal="stagger">{team.map((m) => <span key={m.name} title={`${m.name} — ${m.role}`} style={{ background: m.color }}><Photo img={teamPhotos[m.name]} w={168} ratio={1} sizes="84px" /></span>)}</div>
        <Link href="/about" className="pill">Meet the studio →</Link>
      </section>
    </>
  );
}
