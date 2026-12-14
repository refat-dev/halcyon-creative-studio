import type { MetadataRoute } from "next";
import { cases } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const b = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3006";
  return ["", "/work", "/services", "/about", "/contact"].map((p) => ({ url: b + p })).concat(cases.map((c) => ({ url: `${b}/work/${c.slug}` })));
}
