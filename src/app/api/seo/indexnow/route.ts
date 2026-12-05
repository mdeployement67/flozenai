import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const key = process.env.INDEXNOW_KEY;
    if (!key) {
      return NextResponse.json(
        {
          success: false,
          code: "INDEXNOW_KEY_MISSING",
          message: "Configure INDEXNOW_KEY in server environment variables before submitting URLs.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const rawUrls: string[] = Array.isArray(body.urls) ? body.urls : [];
    const baseUrl = getBaseUrl();
    const host = new URL(baseUrl).host;

    const urlList = rawUrls
      .map((u) => (u.startsWith("http") ? u : `${baseUrl}${u.startsWith("/") ? u : `/${u}`}`))
      .slice(0, 10000);

    if (urlList.length === 0) {
      return NextResponse.json(
        { success: false, message: "At least one URL is required." },
        { status: 400 }
      );
    }

    const resp = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${baseUrl}/${key}.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      success: resp.ok,
      status: resp.status,
      submittedCount: urlList.length,
    });
  } catch (err) {
    console.error("IndexNow ping error:", err);
    return NextResponse.json({ success: false, message: "IndexNow request failed." }, { status: 500 });
  }
}
