import { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/utils";
import { readSeoCrawlerPolicy } from "@/lib/seo-redirects";

export const revalidate = 300;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = getBaseUrl();
  const policy = await readSeoCrawlerPolicy();

  const rules: MetadataRoute.Robots["rules"] = [
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/login", "/_next/"],
    },
    {
      userAgent: "Googlebot",
      allow: "/",
      disallow: ["/api/", "/admin/", "/login"],
    },
    {
      userAgent: "Bingbot",
      allow: "/",
      disallow: ["/api/", "/admin/", "/login"],
    },
    // AI Search / Live Retrieval Crawlers (Answer Engine Discovery)
    {
      userAgent: "OAI-SearchBot",
      allow: policy.allowAiSearchBots ? "/" : [],
      disallow: policy.allowAiSearchBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "ChatGPT-User",
      allow: policy.allowAiSearchBots ? "/" : [],
      disallow: policy.allowAiSearchBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "PerplexityBot",
      allow: policy.allowAiSearchBots ? "/" : [],
      disallow: policy.allowAiSearchBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "Claude-SearchBot",
      allow: policy.allowAiSearchBots ? "/" : [],
      disallow: policy.allowAiSearchBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    // AI Model-Training Crawlers (Explicitly governed separately from search discovery)
    {
      userAgent: "GPTBot",
      allow: policy.allowAiTrainingBots ? "/" : [],
      disallow: policy.allowAiTrainingBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "Google-Extended",
      allow: policy.allowAiTrainingBots ? "/" : [],
      disallow: policy.allowAiTrainingBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "CCBot",
      allow: policy.allowAiTrainingBots ? "/" : [],
      disallow: policy.allowAiTrainingBots ? ["/api/", "/admin/", "/login"] : "/",
    },
    {
      userAgent: "Bytespider",
      allow: policy.allowAiTrainingBots ? "/" : [],
      disallow: policy.allowAiTrainingBots ? ["/api/", "/admin/", "/login"] : "/",
    },
  ];

  return {
    rules,
    sitemap: [`${baseUrl}/sitemap-index.xml`, `${baseUrl}/sitemap.xml`],
    host: baseUrl,
  };
}
