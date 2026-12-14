"use client";
/**
 * "Multiplayer" cursors (ohhmydesign.com pattern, P12): a labelled
 * "You" cursor follows the pointer, while two teammates wander the
 * hero on smooth Lissajous paths — the studio as a live design file.
 */
import { useEffect, useRef } from "react";

const Arrow = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M1 1l6 15 2.4-6.2L16 7.5z" fill={color} stroke="#fff" strokeWidth="1.2" /></svg>
);

export default function Collaborators() {
  const you = useRef<HTMLDivElement>(null), a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth * 0.6, y = innerHeight * 0.5, cx = x, cy = y, id = 0;
    const fine = matchMedia("(pointer: fine)").matches;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
    if (fine) addEventListener("pointermove", move);
    const loop = (t: number) => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      if (you.current) you.current.style.transform = `translate(${cx}px, ${cy}px)`;
      const s = t / 1000, w = innerWidth, h = innerHeight;
      if (a.current) a.current.style.transform = `translate(${w * 0.25 + Math.sin(s * 0.5) * w * 0.12}px, ${h * 0.62 + Math.cos(s * 0.7) * h * 0.12}px)`;
      if (b.current) b.current.style.transform = `translate(${w * 0.75 + Math.cos(s * 0.4) * w * 0.1}px, ${h * 0.3 + Math.sin(s * 0.6) * h * 0.1}px)`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); removeEventListener("pointermove", move); };
  }, []);
  return (
    <div className="collab" aria-hidden>
      <div ref={you} className="cc cc-you"><Arrow color="#2B3BFF" /><span style={{ background: "#2B3BFF" }}>You</span></div>
      <div ref={a} className="cc"><Arrow color="#FF6A3D" /><span style={{ background: "#FF6A3D" }}>Kenji · editing</span></div>
      <div ref={b} className="cc"><Arrow color="#111" /><span style={{ background: "#111" }}>Mia</span></div>
    </div>
  );
}
