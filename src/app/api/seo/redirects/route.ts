import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  normalizeSeoPath,
  readSeoGovernance,
  writeSeoGovernance,
  type RedirectRule,
} from "@/lib/seo-redirects";

export const dynamic = "force-dynamic";

export async function GET() {
  const gov = await readSeoGovernance();
  return NextResponse.json({ success: true, data: gov });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const gov = await readSeoGovernance();

    if (body.action === "upsertRedirect") {
      const sourcePath = normalizeSeoPath(String(body.source_path || ""));
      const status = ([301, 302, 410].includes(Number(body.status_code))
        ? Number(body.status_code)
        : 301) as 301 | 302 | 410;
      const targetUrl =
        status === 410 ? "" : String(body.target_url || "/").trim();

      if (status !== 410 && normalizeSeoPath(targetUrl) === sourcePath) {
        return NextResponse.json(
          { success: false, message: "Redirect loop blocked: source and target cannot match." },
          { status: 400 }
        );
      }

      const existingIdx = gov.redirects.findIndex(
        (r) => normalizeSeoPath(r.source_path) === sourcePath
      );
      const nextRule: RedirectRule = {
        id: body.id || (existingIdx >= 0 ? gov.redirects[existingIdx].id : `red-${Date.now()}`),
        source_path: sourcePath,
        target_url: targetUrl,
        status_code: status,
        is_active: body.is_active !== false,
        hits: existingIdx >= 0 ? gov.redirects[existingIdx].hits : 0,
        notes: String(body.notes || "").trim(),
        updated_at: new Date().toISOString(),
      };

      if (existingIdx >= 0) {
        gov.redirects[existingIdx] = nextRule;
      } else {
        gov.redirects.unshift(nextRule);
      }
      await writeSeoGovernance(gov);
      return NextResponse.json({ success: true, data: gov });
    }

    if (body.action === "deleteRedirect") {
      gov.redirects = gov.redirects.filter((r) => r.id !== String(body.id || ""));
      await writeSeoGovernance(gov);
      return NextResponse.json({ success: true, data: gov });
    }

    if (body.action === "updateCrawlerPolicy") {
      gov.crawlerPolicy = {
        ...gov.crawlerPolicy,
        allowAiSearchBots: Boolean(body.allowAiSearchBots),
        allowAiTrainingBots: Boolean(body.allowAiTrainingBots),
        enforceWwwCanonical:
          body.enforceWwwCanonical === "strip-www" || body.enforceWwwCanonical === "add-www"
            ? body.enforceWwwCanonical
            : "none",
        securityContactEmail:
          String(body.securityContactEmail || gov.crawlerPolicy.securityContactEmail).trim(),
      };
      await writeSeoGovernance(gov);
      revalidatePath("/robots.txt");
      revalidatePath("/.well-known/security.txt");
      return NextResponse.json({ success: true, data: gov });
    }

    if (body.action === "toggleNoindex") {
      const p = normalizeSeoPath(String(body.path || ""));
      if (p && p !== "/") {
        if (gov.noindexPaths.includes(p)) {
          gov.noindexPaths = gov.noindexPaths.filter((x) => x !== p);
        } else {
          gov.noindexPaths.push(p);
        }
        await writeSeoGovernance(gov);
        revalidatePath("/sitemap.xml");
        revalidatePath("/sitemap-index.xml");
      }
      return NextResponse.json({ success: true, data: gov });
    }

    if (body.action === "updateIntegrations") {
      gov.integrations = {
        gscPropertyUrl: String(body.gscPropertyUrl || "").trim(),
        ga4MeasurementId: String(body.ga4MeasurementId || "").trim(),
        bingSiteUrl: String(body.bingSiteUrl || "").trim(),
        indexNowEndpoint:
          String(body.indexNowEndpoint || "https://api.indexnow.org/indexnow").trim(),
      };
      await writeSeoGovernance(gov);
      return NextResponse.json({ success: true, data: gov });
    }

    return NextResponse.json({ success: false, message: "Unsupported action" }, { status: 400 });
  } catch (err) {
    console.error("SEO governance update failed:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
