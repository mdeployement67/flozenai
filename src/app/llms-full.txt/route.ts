import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";
import { getShortBrandName } from "@/lib/brand";
import { readSiteContent, getMergedProducts, getMergedIndustries, getBrandedAiSeoPages } from "@/lib/content-store";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import { getAllBlogSummaries } from "@/lib/blog-server";

export const revalidate = 3600;

export async function GET() {
  const [{ settings }, products, industries, aiPages, blogs] = await Promise.all([
    readSiteContent(),
    getMergedProducts(true),
    getMergedIndustries(true),
    getBrandedAiSeoPages(),
    getAllBlogSummaries(false),
  ]);

  const brand = getShortBrandName(settings);
  const company = settings.company_name || `${brand} Technologies`;
  const baseUrl = getBaseUrl();

  const sections: string[] = [
    `# ${company} (${brand}) — Full Structured Knowledge Index (GEO / AEO)`,
    ``,
    `Website: ${baseUrl}`,
    `Headquarters / Support: ${settings.address || "India"} | Email: ${settings.email || "support@flowzen.in"} | Phone: ${settings.phone || "+91 98210 12345"}`,
    ``,
    `## 1. Software Products`,
    ...products.flatMap((p) => [
      `### ${p.name}`,
      `- URL: ${baseUrl}/products/${p.slug}`,
      `- Category: ${p.category}`,
      `- Tagline: ${p.tagline}`,
      `- Overview: ${p.description}`,
      `- Key Capabilities: ${(p.features || []).join("; ")}`,
      ``,
    ]),
    `## 2. Industry Solutions`,
    ...industries.flatMap((ind) => [
      `### ${ind.title}`,
      `- URL: ${baseUrl}/industries/${ind.slug}`,
      `- Target Audience: ${ind.targetAudience}`,
      `- Summary: ${ind.heroHeadline} — ${ind.heroSubheadline}`,
      ``,
    ]),
    `## 3. Solution Guides & City Landing Pages (${aiPages.length + GENERATED_LOCATION_SEO_PAGES.length} URLs)`,
    ...aiPages.map((pg) => `- [${pg.title}](${baseUrl}/solutions/${pg.slug}): ${pg.metaDescription}`),
    ...GENERATED_LOCATION_SEO_PAGES.slice(0, 30).map(
      (loc) => `- [${loc.h1Title}](${baseUrl}/solutions/${loc.slug})`
    ),
    ``,
    `## 4. Published Technical Blogs & Compliance Library (${blogs.length} URLs)`,
    ...blogs.slice(0, 60).map(
      (b) => `- [${b.title}](${baseUrl}/blog/${b.slug}) | Category: ${b.category} | Focus Keyword: ${b.primary_keyword || b.category}`
    ),
  ];

  return new NextResponse(sections.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
