import { NextResponse } from "next/server";
import { runLiveSeoAudit } from "@/lib/seo-audit-engine";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const report = await runLiveSeoAudit();
    return NextResponse.json({ success: true, data: report });
  } catch (err) {
    console.error("SEO Audit error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to run technical SEO audit." },
      { status: 500 }
    );
  }
}
