import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** /robots.txt: open to all crawlers on the live site. Preview deploys (NOINDEX=1) block everything. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NOINDEX) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
