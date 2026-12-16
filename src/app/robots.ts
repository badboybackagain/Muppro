import type { MetadataRoute } from "next";
import { requireProductionSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

const SEARCH_AND_AI_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
] as const;

export default function robots(): MetadataRoute.Robots {
  const siteUrl = requireProductionSiteUrl();

  return {
    rules: [
      ...SEARCH_AND_AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : "/sitemap.xml",
  };
}
