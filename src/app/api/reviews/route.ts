import { NextResponse } from "next/server";
import { INITIAL_REVIEWS, ReviewItem } from "@/lib/reviews-data";

// In-memory reviews store fallback for serverless environment
let globalReviews: ReviewItem[] = [...INITIAL_REVIEWS];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: globalReviews,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newReview: ReviewItem = {
      id: Date.now(),
      company_name: body.company_name || "Enterprise Partner",
      company_logo_text: body.company_logo_text || body.company_name?.toUpperCase() || "FLOWZEN",
      client_name: body.client_name || "Verified Client",
      designation: body.designation || "Director / Founder",
      review: body.review || "",
      rating: Number(body.rating) || 5,
      avatar: body.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      status: body.status || "active",
      created_at: new Date().toISOString(),
    };

    globalReviews = [newReview, ...globalReviews];

    return NextResponse.json({
      success: true,
      message: "Review added successfully",
      data: newReview,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid review payload" },
      { status: 400 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const id = body.id;

    globalReviews = globalReviews.map((r) =>
      r.id === id ? { ...r, ...body } : r
    );

    return NextResponse.json({
      success: true,
      message: "Review updated successfully",
      data: globalReviews.find((r) => r.id === id),
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update review" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (id) {
      globalReviews = globalReviews.filter((r) => r.id !== id);
    }

    return NextResponse.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete review" },
      { status: 400 }
    );
  }
}
