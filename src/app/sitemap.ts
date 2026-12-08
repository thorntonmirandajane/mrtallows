import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** /sitemap.xml: every page on the site. Add new routes here as they are built. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/the-people`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/ranchers-and-farmers`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
