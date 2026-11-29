import type { MetadataRoute } from "next";

// Needed so the GitHub Pages static export writes it out as a file
export const dynamic = "force-static";
import { caseStudies } from "@/case-studies";

// Served at /sitemap.xml. Only indexable pages: unlisted cases are noindex, and
// /writing/[slug] posts are canonical to Medium, so neither is listed here.
const BASE = "https://www.rebeccasun.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/writing", "/play"].map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const work = caseStudies.map((c) => ({
    url: `${BASE}/work/${c.meta.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...work];
}
