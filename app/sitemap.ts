import type { MetadataRoute } from "next";
import { notes, site } from "@/lib/data";

// Static routes plus one entry per note. Update dates when content changes.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/about", "/notes", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const articles = notes.map((note) => ({
    url: `${site.url}/notes/${note.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...routes, ...articles];
}
