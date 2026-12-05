import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";
import { readSiteContent } from "@/lib/content-store";
import { readSeoCrawlerPolicy } from "@/lib/seo-redirects";

export const revalidate = 3600;

export async function GET() {
  const [{ settings }, policy] = await Promise.all([
    readSiteContent(),
    readSeoCrawlerPolicy(),
  ]);
  const baseUrl = getBaseUrl();
  const contactEmail = policy.securityContactEmail || settings.email || "security@flowzen.in";
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

  const body = [
    `Contact: mailto:${contactEmail}`,
    `Canonical: ${baseUrl}/.well-known/security.txt`,
    `Preferred-Languages: en`,
    `Expires: ${expires}`,
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400",
    },
  });
}
