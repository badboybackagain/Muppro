import type { MetadataRoute } from "next";
import { requireProductionSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = requireProductionSiteUrl();

  return [
    {
      url: siteUrl ? `${siteUrl}/` : "/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
