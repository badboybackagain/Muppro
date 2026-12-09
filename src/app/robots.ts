import type { MetadataRoute } from "next";
import { requireProductionSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = requireProductionSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : "/sitemap.xml",
  };
}
