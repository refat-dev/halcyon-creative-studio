# Halcyon Studio — Creative Agency (Website 06)

An agency site for a fictional Lisbon/Berlin studio. It combines patterns from **orizon.co** (split headings, pinned horizontal work, hide-on-scroll header) and **ohhmydesign.com** (design-tool hero, multiplayer cursors, blur-in pinned section) with a full-screen statement menu from **themarcus.com**.

## Pages
Home · Work · 5 case studies (`/work/[slug]`, static) · Services · Studio (about + team) · Contact (inquiry form) · 404 · sitemap.xml · robots.txt

## Motion
| Effect | Where / how |
|---|---|
| Design-file hero: dot grid, pixel ruler, animated selection frame with handles + layer tag | CSS |
| Multiplayer cursors: "You" follows the pointer; two teammates wander on Lissajous paths | `Collaborators.tsx` (rAF) |
| SplitType line + word mask reveals | `data-split` → `Motion.tsx` |
| Pinned horizontal case track (desktop); native swipe row (mobile) | `data-hscroll` (ScrollTrigger pin + scrub) |
| Manifesto that pins and de-blurs word by word | `data-blur` (scrubbed `filter: blur`) |
| Stacked sticky process cards | CSS sticky |
| Service rows with fill wipe, case cards with morphing shapes + spinning arrow, nav text-roll hover | CSS |
| Magnetic pills | `data-magnetic` (GSAP quickTo, elastic) |
| Full-screen circular clip-path menu with staggered serif links | `Header.tsx` |
| Route transition panel | `PageTransition.tsx` |
| Lenis smooth scroll, hide-on-scroll header, infinite client marquee (pauses on hover) | — |

Everything respects `prefers-reduced-motion`.

## Inquiry form
Service chips (multi-select), budget chips, name, email, company and details → `POST /api/inquiry`. The server validates input, returns per-field errors (fields are highlighted), uses a honeypot, and stores entries in `DATA_FILE`.

## Stack
Next.js 14 (App Router) + TypeScript · GSAP 3 + ScrollTrigger · SplitType · Lenis · self-hosted Instrument Serif + Inter · a single hand-written stylesheet (`app/globals.css`, organised by component).

## Run
```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3006
npm run build && npm start
```
