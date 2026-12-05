import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";

export const revalidate = 3600;

export async function GET() {
  const baseUrl = getBaseUrl();
  const lastmod = new Date().toISOString();
  const parts = [
    "pages.xml",
    "products.xml",
    "industries.xml",
    "solutions.xml",
    "blogs.xml",
    "images.xml",
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${parts
  .map(
    (name) => `  <sitemap>
    <loc>${baseUrl}/sitemaps/${name}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
