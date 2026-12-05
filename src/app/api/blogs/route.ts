import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { BlogPost } from "@/lib/blog-types";
import {
  getAllBlogSummaries,
  getFullBlogBySlug,
  upsertCustomBlog,
  toggleCustomBlogStatus,
  deleteCustomBlog,
} from "@/lib/blog-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const includeDrafts = searchParams.get("includeDrafts") === "true";

    if (slug) {
      const post = await getFullBlogBySlug(slug, includeDrafts);
      if (!post) {
        return NextResponse.json(
          { success: false, message: "Blog article not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: post,
      });
    }

    const category = searchParams.get("category") || "all";
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const limitParam = searchParams.get("limit") || "12";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);

    let summaries = await getAllBlogSummaries(includeDrafts);

    const categorySet = new Set<string>();
    summaries.forEach((s) => {
      if (s.category) categorySet.add(s.category);
    });

    if (category !== "all") {
      summaries = summaries.filter(
        (s) => s.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      summaries = summaries.filter(
        (s) =>
          s.title.toLowerCase().includes(search) ||
          s.summary.toLowerCase().includes(search) ||
          s.slug.toLowerCase().includes(search) ||
          (s.primary_keyword || "").toLowerCase().includes(search) ||
          (s.tags || []).some((t) => t.toLowerCase().includes(search))
      );
    }

    const total = summaries.length;
    if (limitParam === "all") {
      return NextResponse.json({
        success: true,
        data: summaries,
        total,
        page: 1,
        totalPages: 1,
        categories: Array.from(categorySet),
      });
    }

    const limit = Math.min(100, Math.max(1, parseInt(limitParam, 10) || 12));
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;

    return NextResponse.json({
      success: true,
      data: summaries.slice(start, start + limit),
      total,
      page: safePage,
      totalPages,
      categories: Array.from(categorySet),
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to load blog posts" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const action = (body?.action || "upsert") as "upsert" | "toggleStatus" | "delete";

    if (action === "upsert") {
      const post = body?.post as BlogPost | undefined;
      if (!post || !post.title?.trim() || !post.slug?.trim()) {
        return NextResponse.json(
          { success: false, message: "Valid blog post title and slug are required." },
          { status: 400 }
        );
      }

      await upsertCustomBlog(post);

      try {
        revalidatePath("/blog");
        revalidatePath(`/blog/${post.slug}`);
        revalidatePath("/sitemap.xml");
      } catch {
        // Ignore revalidation errors in unsupported runtimes
      }

      const summaries = await getAllBlogSummaries(true);
      return NextResponse.json({
        success: true,
        message: "Blog article saved successfully.",
        data: summaries,
      });
    }

    if (action === "toggleStatus") {
      const slug = body?.slug as string | undefined;
      if (!slug) {
        return NextResponse.json(
          { success: false, message: "Slug is required." },
          { status: 400 }
        );
      }

      await toggleCustomBlogStatus(slug);

      try {
        revalidatePath("/blog");
        revalidatePath(`/blog/${slug}`);
        revalidatePath("/sitemap.xml");
      } catch {
        // Ignore
      }

      const summaries = await getAllBlogSummaries(true);
      return NextResponse.json({
        success: true,
        message: "Blog visibility updated.",
        data: summaries,
      });
    }

    if (action === "delete") {
      const slug = body?.slug as string | undefined;
      if (!slug) {
        return NextResponse.json(
          { success: false, message: "Slug is required." },
          { status: 400 }
        );
      }

      await deleteCustomBlog(slug);

      try {
        revalidatePath("/blog");
        revalidatePath(`/blog/${slug}`);
        revalidatePath("/sitemap.xml");
      } catch {
        // Ignore
      }

      const summaries = await getAllBlogSummaries(true);
      return NextResponse.json({
        success: true,
        message: "Blog post removed.",
        data: summaries,
      });
    }

    return NextResponse.json(
      { success: false, message: `Unsupported blog action: ${action}` },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid payload or failed to save blog data" },
      { status: 400 }
    );
  }
}
