/** Halcyon Studio content (fictional, original). */
export const cases = [
  { slug: "kora-banking", client: "Kora", title: "Banking that feels human", tags: ["Brand", "Product", "Web"], year: 2026, color: "#2B3BFF", ink: "#fff", result: "+212% sign-ups in 90 days", brief: "Kora wanted to be the first bank people recommend to friends. We rebuilt its identity, app and website around one idea: money with a pulse.", outcome: ["New identity system with a living, data-driven logo", "Redesigned onboarding: 11 steps → 4", "Website with real-time savings stories"] },
  { slug: "fieldwork-coffee", client: "Fieldwork", title: "Coffee with a conscience", tags: ["Brand", "Packaging"], year: 2026, color: "#E8D5B5", ink: "#1a1a1a", result: "Stocked in 400 stores", brief: "A direct-trade roaster ready to move from farmers' markets to supermarket shelves without losing its soul.", outcome: ["Packaging system for 18 single origins", "Farmer portraits printed with the harvest date", "Shelf-impact study: 3× faster recognition"] },
  { slug: "orbit-mobility", client: "Orbit", title: "Micromobility for every street", tags: ["Product", "Motion"], year: 2025, color: "#111111", ink: "#C6FF4A", result: "4.9★ App Store", brief: "Orbit's scooter app worked, but nobody loved it. We gave it a motion language as smooth as the ride.", outcome: ["Motion system with 40 micro-interactions", "Ride-summary stories shared 1.2M times", "Accessibility AA across the app"] },
  { slug: "aster-health", client: "Aster", title: "Calm, clinical, kind", tags: ["Web", "Content"], year: 2025, color: "#DDEBF7", ink: "#0d2a4a", result: "–38% support calls", brief: "A telehealth platform whose website created more questions than it answered.", outcome: ["Information architecture rebuilt with patients", "Symptom-checker UX tested with 200 users", "Reading level lowered from grade 12 to 7"] },
  { slug: "nocturne-festival", client: "Nocturne", title: "A festival after dark", tags: ["Brand", "Motion", "Web"], year: 2024, color: "#2A0E3F", ink: "#FF9EDB", result: "Sold out in 6 hours", brief: "A new night-time arts festival needed a brand that glowed — literally.", outcome: ["Light-reactive identity and posters", "WebGL ticket site", "Projection-mapped opening night"] },
];
export const services = [
  { name: "Brand identity", text: "Strategy, naming, visual identity and guidelines that scale from favicon to billboard.", items: ["Brand strategy", "Naming", "Logo & identity", "Guidelines"] },
  { name: "Digital product", text: "Research-led UX and UI for apps and platforms, from first sketch to shipped release.", items: ["UX research", "Product design", "Design systems", "Prototyping"] },
  { name: "Websites", text: "Marketing sites and web experiences with motion that earns attention and converts.", items: ["Creative development", "CMS", "WebGL", "Performance"] },
  { name: "Motion & content", text: "Launch films, motion systems and social content that make brands move.", items: ["Motion systems", "3D", "Launch films", "Social"] },
];
export const team = [
  { name: "Mia Laurent", role: "Founder, Creative Director", color: "#2B3BFF" },
  { name: "Kenji Ito", role: "Design Director", color: "#FF6A3D" },
  { name: "Zara Okoye", role: "Strategy Lead", color: "#C6FF4A" },
  { name: "Lukas Brandt", role: "Technical Director", color: "#111111" },
  { name: "Priya Nair", role: "Motion Lead", color: "#FF9EDB" },
  { name: "Tomás Ruiz", role: "Producer", color: "#E8D5B5" },
];
export const clients = ["Kora", "Fieldwork", "Orbit", "Aster", "Nocturne", "Mercato", "Lumen", "Northwind", "Pebble", "Atlas"];
export const getCase = (s: string) => cases.find((c) => c.slug === s);
