import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { readSiteContent, writeSiteContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await readSiteContent();
  return NextResponse.json({
    success: true,
    data,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;
    const current = await readSiteContent();

    switch (type) {
      case "hero":
        current.hero = { ...current.hero, ...data };
        break;
      case "products":
        current.products = Array.isArray(data)
          ? [...data].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
          : current.products;
        break;
      case "industries":
        current.industries = Array.isArray(data)
          ? [...data].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
          : current.industries;
        break;
      case "settings":
        current.settings = { ...current.settings, ...data };
        break;
      case "seoPages":
        current.seoPages = Array.isArray(data) ? data : current.seoPages || [];
        break;
      default:
        return NextResponse.json(
          { success: false, message: `Unknown content type: ${type}` },
          { status: 400 }
        );
    }

    await writeSiteContent(current);

    try {
      revalidatePath("/", "layout");
      revalidatePath("/");
      revalidatePath("/products");
      revalidatePath("/pricing");
      revalidatePath("/industries");
      revalidatePath("/solutions");
      revalidatePath("/blog");
      revalidatePath("/about");
      revalidatePath("/contact");
      revalidatePath("/features");
      revalidatePath("/sitemap.xml");
    } catch {
      // Ignore revalidation errors in non-standard runtimes
    }

    return NextResponse.json({
      success: true,
      message: `${type} updated successfully`,
      data: current[type as keyof typeof current],
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid payload or failed to save content" },
      { status: 400 }
    );
  }
}
