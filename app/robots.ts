import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Filtered, sorted, searched and paginated views are generated fresh on every visit and
      // aren't meant for search results (they're noindex anyway). Keeping crawlers off them saves
      // Vercel origin transfer. Plain category pages, package pages and /compare?p=… stay crawlable.
      // /og stays crawlable: X, LinkedIn and Slack fetch share images from it.
      disallow: ["/api/", "/explore?", "/explore/f", "/c/*?", "/c/*/f", "/request?"],
    },
    sitemap: abs("/sitemap.xml"),
  };
}
