# Halcyon Studio — Creative Agency 

> **Live demo:** https://refat-dev.github.io/halcyon-creative-studio/  
> **Repository:** https://github.com/refat-dev/halcyon-creative-studio

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/halcyon-creative-studio/
```

`build:pages` builds the site under the `/halcyon-creative-studio/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `lib/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Person using a banking app on a smartphone | [@freestocks](https://unsplash.com/@freestocks) | [image](https://images.unsplash.com/photo-1526045612212-70caf35c14df) |
| Brown paper coffee bag on a white table | [@withmahdy](https://unsplash.com/@withmahdy) | [image](https://images.unsplash.com/photo-1695245503558-5cdb37f49092) |
| Two people riding kick scooters through the city | [@marulla](https://unsplash.com/@marulla) | [image](https://images.unsplash.com/photo-1559305268-41f546f187a0) |
| Calm white room with a tree at its centre | [@rawkkim](https://unsplash.com/@rawkkim) | [image](https://images.unsplash.com/photo-1648775507324-b48dd3791fa5) |
| Colourful illuminated archway at night with people | [@winstonchen](https://unsplash.com/@winstonchen) | [image](https://images.unsplash.com/photo-1773294904410-5df5a799cdf1) |
| The Halcyon team collaborating in a sunlit studio | [@sableflow](https://unsplash.com/@sableflow) | [image](https://images.unsplash.com/photo-1681949287382-052ea3954a51) |
| Team gathered around a table during a workshop | [@emily_webster](https://unsplash.com/@emily_webster) | [image](https://images.unsplash.com/photo-1560831340-b9679dc9e9f0) |
| Portrait of Mia Laurent | [@fresh_studio](https://unsplash.com/@fresh_studio) | [image](https://images.unsplash.com/photo-1589729132389-8f0e0b55b91e) |
| Portrait of Kenji Ito | [@nartan](https://unsplash.com/@nartan) | [image](https://images.unsplash.com/photo-1624395213043-fa2e123b2656) |
| Portrait of Zara Okoye | [@nolanrmanning](https://unsplash.com/@nolanrmanning) | [image](https://images.unsplash.com/photo-1662850886700-4ec19bd30d11) |
| Portrait of Lukas Brandt | [@dmumma](https://unsplash.com/@dmumma) | [image](https://images.unsplash.com/photo-1568316674077-d72ee56de61c) |
| Portrait of Priya Nair | [@oricasas](https://unsplash.com/@oricasas) | [image](https://images.unsplash.com/photo-1463335361701-e90f4c5045d0) |
| Portrait of Tomás Ruiz | [@ernestflowerss](https://unsplash.com/@ernestflowerss) | [image](https://images.unsplash.com/photo-1791573454554-97062d350ab0) |
