"use client";
/**
 * Global motion runtime for Halcyon (agency patterns from orizon.co + ohhmydesign.com)
 *  - Lenis smooth scroll synced to ScrollTrigger
 *  - [data-split]  SplitType line+word mask reveal
 *  - [data-reveal] fade-up (+ "stagger")
 *  - [data-blur]   pinned statement that de-blurs word by word while scrolling (P13)
 *  - [data-hscroll] pinned horizontal track (P4)
 *  - [data-magnetic] magnetic hover
 *  - Header hide-on-scroll (P7)
 * Re-initialises on every route change; disabled for reduced motion.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
let lenis: Lenis | null = null;

export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.2 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis!.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    // Header hide on scroll down
    let last = 0;
    const onScroll = () => { const y = scrollY; document.documentElement.classList.toggle("hdr-hide", y > 300 && y > last); document.documentElement.classList.toggle("hdr-solid", y > 40); last = y; };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const splits: SplitType[] = [];
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const s = new SplitType(el, { types: "lines,words" }); splits.push(s);
        s.lines?.forEach((l) => { const w = document.createElement("span"); w.className = "line-mask"; l.parentNode!.insertBefore(w, l); w.appendChild(l); });
        gsap.fromTo(s.words, { yPercent: 120, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.025, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const t = el.dataset.reveal === "stagger" ? Array.from(el.children) : el;
        gsap.fromTo(t, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      document.querySelectorAll<HTMLElement>("[data-blur]").forEach((el) => {
        const s = new SplitType(el.querySelector("p")!, { types: "words" }); splits.push(s);
        gsap.fromTo(s.words, { filter: "blur(10px)", opacity: 0.12 }, { filter: "blur(0px)", opacity: 1, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "+=140%", scrub: true, pin: true } });
      });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        document.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((sec) => {
          const track = sec.querySelector<HTMLElement>(".h-track")!;
          const dist = () => track.scrollWidth - innerWidth + 48;
          gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, pin: true, scrub: 1, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true } });
        });
      });
      if (matchMedia("(pointer: fine)").matches) document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,.4)" }), yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,.4)" });
        el.onpointermove = (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.4); yTo((e.clientY - r.top - r.height / 2) * 0.4); };
        el.onpointerleave = () => { xTo(0); yTo(0); };
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => { clearTimeout(t); ctx.revert(); splits.forEach((s) => s.revert()); };
  }, [path]);

  return null;
}
