import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Before launch, pages carry a noindex tag. Crawling stays open so that Google can read it.
  return { rules: { userAgent: "*", allow: "/" }, sitemap: site.live ? `${site.url}/sitemap.xml` : undefined };
}
