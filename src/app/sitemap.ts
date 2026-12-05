import { MetadataRoute } from "next";
import { PRODUCTS, INDUSTRIES, AI_SEO_PAGES } from "@/lib/seo-data";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import { getAllBlogSummaries } from "@/lib/blog-server";
import { getAllCustomSeoPages } from "@/lib/content-store";
import { normalizeSeoPath, readSeoGovernance } from "@/lib/seo-redirects";
import { getBaseUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const currentDate = new Date();

  // 1. Static Core Landing Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/features`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // 2. Product Detail SSG/ISR Pages
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((prod) => ({
    url: `${baseUrl}/products/${prod.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // 3. Industry Specific Vertical Landing Pages
  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 4. AI-Generated Programmatic SEO Landing Pages
  const aiSeoRoutes: MetadataRoute.Sitemap = AI_SEO_PAGES.map((page) => ({
    url: `${baseUrl}/solutions/${page.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 5. Location-Specific Programmatic SEO Pages (Noida, Delhi, India, USA, Dubai, etc.)
  const [customSeoPages, publishedBlogs, gov] = await Promise.all([
    getAllCustomSeoPages(),
    getAllBlogSummaries(false),
    readSeoGovernance(),
  ]);
  const noindexSet = new Set(gov.noindexPaths.map(normalizeSeoPath));
  const isIndexable = (relativePath: string) =>
    !noindexSet.has(normalizeSeoPath(relativePath));

  const locationSlugSet = new Set([
    ...GENERATED_LOCATION_SEO_PAGES.map((p) => p.slug),
    ...customSeoPages.map((p) => p.slug),
  ]);

  const locationSeoRoutes: MetadataRoute.Sitemap = Array.from(locationSlugSet)
    .filter((slug) => isIndexable(`/solutions/${slug}`))
    .map((slug) => ({
      url: `${baseUrl}/solutions/${slug}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.82,
    }));

  // 6. SEO Blog Playbooks & Articles
  const blogRoutes: MetadataRoute.Sitemap = publishedBlogs
    .filter((b) => isIndexable(`/blog/${b.slug}`))
    .map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(b.updated_at || b.published_at || currentDate),
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...industryRoutes,
    ...aiSeoRoutes,
    ...locationSeoRoutes,
    ...blogRoutes,
  ].filter((entry) => {
    const rel = entry.url.replace(baseUrl, "") || "/";
    return isIndexable(rel);
  });
}
