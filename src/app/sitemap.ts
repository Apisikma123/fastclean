import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_CONFIG.siteUrl}/`,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
