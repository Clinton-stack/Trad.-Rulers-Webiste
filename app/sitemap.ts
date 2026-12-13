import type { MetadataRoute } from "next";

const pages = ["/", "/aboutus", "/summit", "/ctra", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `https://ndmstr.com${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
