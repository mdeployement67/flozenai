import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";
import { getShortBrandName } from "@/lib/brand";
import { readSiteContent } from "@/lib/content-store";
import { getAllBlogSummaries } from "@/lib/blog-server";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const [{ settings }, blogs] = await Promise.all([
    readSiteContent(),
    getAllBlogSummaries(false),
  ]);
  const brand = getShortBrandName(settings);
  const baseUrl = getBaseUrl();

  const itemsXml = blogs
    .slice(0, 50)
    .map((b) => {
      const link = `${baseUrl}/blog/${b.slug}`;
      const pubDate = new Date(b.published_at || "2026-12-04").toUTCString();
      return `    <item>
      <title>${escapeXml(b.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(b.summary)}</description>
      <category>${escapeXml(b.category)}</category>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <author>${escapeXml(b.author || `${brand} Editorial`)}</author>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${brand} CRM, ERP & Compliance Insights`)}</title>
    <link>${escapeXml(`${baseUrl}/blog`)}</link>
    <atom:link href="${escapeXml(`${baseUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(`Deep technical guides, pricing comparisons, and India GST/DPDP/TRAI compliance playbooks from ${brand}.`)}</description>
    <language>en-IN</language>
    <lastBuildDate>${escapeXml(new Date().toUTCString())}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
