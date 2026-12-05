import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp", "svg"]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size > 3 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "Logo file must be under 3 MB." },
        { status: 400 }
      );
    }

    const originalName = file.name || "logo.png";
    const ext = originalName.split(".").pop()?.toLowerCase() || "png";
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { success: false, message: "Supported logo formats: PNG, JPG, WEBP, SVG." },
        { status: 400 }
      );
    }

    const imagesDir = path.join(process.cwd(), "public", "images");
    await fs.mkdir(imagesDir, { recursive: true });

    const filename = `custom-brand-logo.${ext}`;
    const targetPath = path.join(imagesDir, filename);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(targetPath, buffer);

    const versionedUrl = `/images/${filename}?v=${Date.now()}`;
    return NextResponse.json({
      success: true,
      url: versionedUrl,
      message: "Brand logo uploaded successfully.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to save uploaded logo." },
      { status: 500 }
    );
  }
}
