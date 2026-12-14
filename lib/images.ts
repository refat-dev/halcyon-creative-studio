/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export function photoUrl(img: Photo, w: number, h?: number) {
  return `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;
}

/** Case-study key visuals, keyed by case slug. */
export const casePhotos: Record<string, Photo> = {
  "kora-banking": p("1605165566807-508fb529cf3e", "Person holding a smartphone with a banking app", "dunc_in"),
  "fieldwork-coffee": p("1695245503558-5cdb37f49092", "Brown paper coffee bag on a white table", "withmahdy"),
  "orbit-mobility": p("1559305268-41f546f187a0", "Two people riding kick scooters through the city", "marulla"),
  "aster-health": p("1648775507324-b48dd3791fa5", "Calm white room with a tree at its centre", "rawkkim"),
  "nocturne-festival": p("1773294904410-5df5a799cdf1", "Colourful illuminated archway at night with people", "winstonchen"),
};

export const studioPhotos = {
  team: p("1681949287382-052ea3954a51", "The Halcyon team collaborating in a sunlit studio", "sableflow"),
  workshop: p("1560831340-b9679dc9e9f0", "Team gathered around a table during a workshop", "emily_webster"),
};

/** Team portraits, keyed by name. */
export const teamPhotos: Record<string, Photo> = {
  "Mia Laurent": p("1589729132389-8f0e0b55b91e", "Portrait of Mia Laurent", "fresh_studio"),
  "Kenji Ito": p("1624395213043-fa2e123b2656", "Portrait of Kenji Ito", "nartan"),
  "Zara Okoye": p("1662850886700-4ec19bd30d11", "Portrait of Zara Okoye", "nolanrmanning"),
  "Lukas Brandt": p("1568316674077-d72ee56de61c", "Portrait of Lukas Brandt", "dmumma"),
  "Priya Nair": p("1463335361701-e90f4c5045d0", "Portrait of Priya Nair", "oricasas"),
  "Tomás Ruiz": p("1791573454554-97062d350ab0", "Portrait of Tomás Ruiz", "ernestflowerss"),
};
