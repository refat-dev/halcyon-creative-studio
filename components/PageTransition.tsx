"use client";
/** Route change: ultramarine panel slides up and away, then content rises in (P18). */
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const panel = useRef<HTMLDivElement>(null), wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.set(panel.current, { display: "none" }); return; }
    const tl = gsap.timeline();
    tl.set(panel.current, { yPercent: 0 }).to(panel.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" })
      .fromTo(wrap.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", clearProps: "transform" }, "-=0.45");
    return () => { tl.kill(); };
  }, [path]);
  return <><div ref={panel} className="pt-panel" aria-hidden><span>Halcyon</span></div><div ref={wrap}>{children}</div></>;
}
