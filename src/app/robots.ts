import type { MetadataRoute } from "next";

// Needed so the GitHub Pages static export writes it out as a file
export const dynamic = "force-static";

// Served at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/system"] },
    sitemap: "https://www.rebeccasun.me/sitemap.xml",
  };
}
