import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";
import { getShortBrandName } from "@/lib/brand";
import { readSiteContent } from "@/lib/content-store";
import { getMergedProducts, getMergedIndustries } from "@/lib/content-store";
import { getAllBlogSummaries } from "@/lib/blog-server";

export const revalidate = 3600;

export async function GET() {
  const [{ settings }, products, industries, blogs] = await Promise.all([
    readSiteContent(),
    getMergedProducts(true),
    getMergedIndustries(true),
    getAllBlogSummaries(false),
  ]);

  const brand = getShortBrandName(settings);
  const company = settings.company_name || `${brand} Technologies`;
  const baseUrl = getBaseUrl();

  const lines: string[] = [
    `# ${company} — Official Enterprise CRM, ERP & AI Automation Overview`,
    ``,
    `> ${settings.tagline || `${brand} provides industry-tailored CRM, Manufacturing ERP, Healthcare EHR, Optical POS, Travel CRM, HRMS Payroll, and AI voice/WhatsApp automation software.`}`,
    ``,
    `## Canonical Site Information`,
    `- Primary Website: ${baseUrl}`,
    `- Contact Email: ${settings.email || "support@flowzen.in"}`,
    `- Sales Phone / WhatsApp: ${settings.phone || "+91 98210 12345"}`,
    `- Full Context Index: ${baseUrl}/llms-full.txt`,
    `- XML Sitemap Index: ${baseUrl}/sitemap-index.xml`,
    `- RSS Playbook Feed: ${baseUrl}/feed.xml`,
    ``,
    `## Core Products & Software Suites`,
    ...products.map(
      (p) => `- [${p.name}](${baseUrl}/products/${p.slug}): ${p.tagline || p.description.slice(0, 140)}`
    ),
    ``,
    `## Industry Verticals Served`,
    ...industries.map(
      (ind) => `- [${ind.title}](${baseUrl}/industries/${ind.slug}): ${ind.heroSubheadline.slice(0, 140)}`
    ),
    ``,
    `## Key Commercial Pages`,
    `- [Platform Features & Omnichannel APIs](${baseUrl}/features)`,
    `- [Transparent Plans & Pricing](${baseUrl}/pricing)`,
    `- [Book a Live Demo / Contact](${baseUrl}/contact)`,
    `- [About ${company}](${baseUrl}/about)`,
    ``,
    `## Latest Technical Playbooks & Compliance Guides (${blogs.length} Total Articles)`,
    ...blogs.slice(0, 20).map(
      (b) => `- [${b.title}](${baseUrl}/blog/${b.slug}) — ${b.category} (${b.read_time})`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
