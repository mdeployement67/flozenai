"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, MessageSquarePlus, CheckCircle2, X, Send, Sparkles, ShieldCheck } from "lucide-react";
import { INITIAL_REVIEWS, ReviewItem } from "@/lib/reviews-data";

interface ReviewsSectionProps {
  skipInitialFetch?: boolean;
}

export default function ReviewsSection({ skipInitialFetch = false }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [newReview, setNewReview] = useState({
    client_name: "",
    designation: "",
    company_name: "",
    company_logo_text: "",
    review: "",
    rating: 5,
  });

  // Sync reviews with localStorage & optional background API refresh
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("flowzen_crm_reviews");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setReviews(parsed);
          }
        } catch {
          // fallback to initial
        }
      }
    }

    if (skipInitialFetch) return;

    const fetchApi = async () => {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const json = await res.json();
          if (json.data && Array.isArray(json.data) && json.data.length > 0) {
            setReviews(json.data);
            if (typeof window !== "undefined") {
              localStorage.setItem("flowzen_crm_reviews", JSON.stringify(json.data));
            }
          }
        }
      } catch {
        // use local
      }
    };
    fetchApi();
  }, [skipInitialFetch]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const reviewPayload: ReviewItem = {
      id: Date.now(),
      company_name: newReview.company_name || "Enterprise Partner",
      company_logo_text: newReview.company_logo_text || newReview.company_name?.toUpperCase() || "FLOWZEN",
      client_name: newReview.client_name,
      designation: newReview.designation,
      review: newReview.review,
      rating: newReview.rating,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      status: "active",
      created_at: new Date().toISOString(),
    };

    const updated = [reviewPayload, ...reviews];
    setReviews(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("flowzen_crm_reviews", JSON.stringify(updated));
    }

    try {
      await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewPayload),
      });
    } catch {
      // ignore
    }

    setSubmitting(false);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setShowModal(false);
      setNewReview({
        client_name: "",
        designation: "",
        company_name: "",
        company_logo_text: "",
        review: "",
        rating: 5,
      });
    }, 1800);
  };

  const activeReviews = reviews.filter((r) => r.status === "active");

  return (
    <section className="py-20 bg-[#fef8f0] border-y border-amber-200/60 relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Matching Reference Screenshot) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14 text-center md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100/90 border border-amber-200 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Real Customer Testimonials &bull; Verified ROI</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Staying relevant and driving innovation, since 2005
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl">
              From factory floor BOM tracking to omnichannel WhatsApp sales pipelines, see why India&apos;s leading enterprises run on Flowzen.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="px-5 py-2.5 rounded-full text-xs font-black text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] shadow-md shadow-[#0FD4C0]/25 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>+ Write a Review</span>
            </button>

            <Link
              href="/admin"
              className="px-4 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-amber-200/80 shadow-xs transition-colors"
            >
              Admin Panel &rarr;
            </Link>
          </div>
        </div>

        {/* 4-Card Testimonial Grid (Exact Style from Uploaded Image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeReviews.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl p-7 bg-[#fbeedc]/75 hover:bg-[#fae7ce] border border-amber-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Brand Logo Header */}
                <div className="h-10 flex items-center mb-5">
                  <div className="text-sm font-black tracking-wider text-slate-900 uppercase font-mono border-b-2 border-slate-900/80 pb-0.5 inline-block">
                    {item.company_logo_text || item.company_name}
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(item.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Detailed Quotation Text */}
                <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed font-normal">
                  {item.review}
                </p>
              </div>

              {/* Reviewer Bio Footer with Avatar */}
              <div className="mt-8 pt-5 border-t border-amber-200/70 flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-xs bg-amber-200/80">
                  <Image
                    src={item.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                    alt={item.client_name}
                    width={44}
                    height={44}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-slate-900 truncate">
                    {item.client_name}
                  </div>
                  <div className="text-[11px] text-slate-600 truncate mt-0.5">
                    {item.designation}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Review Submission Modal (Client Facing) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-lg neu-card-lg bg-[#f0f3f8] rounded-3xl p-6 sm:p-8 border border-white/90 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full neu-btn text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-full neu-pill text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  Thank You for Your Review!
                </h3>
                <p className="text-xs text-slate-600">
                  Your feedback has been successfully published to our testimonials wall.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0FD4C0]/20 text-slate-900 border border-[#0FD4C0]/40 mb-2">
                    Verified Customer Feedback
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    Share Your Flowzen CRM Experience
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Your real review helps peers across manufacturing, healthcare &amp; sales make informed software decisions.
                  </p>
                </div>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.client_name}
                        onChange={(e) => setNewReview({ ...newReview, client_name: e.target.value })}
                        placeholder="e.g. Thomas John"
                        className="w-full px-3.5 py-2.5 neu-input-white text-xs font-medium text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Designation / Role *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.designation}
                        onChange={(e) => setNewReview({ ...newReview, designation: e.target.value })}
                        placeholder="e.g. Managing Director"
                        className="w-full px-3.5 py-2.5 neu-input-white text-xs font-medium text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.company_name}
                        onChange={(e) => setNewReview({ ...newReview, company_name: e.target.value })}
                        placeholder="e.g. Agappe Plastics"
                        className="w-full px-3.5 py-2.5 neu-input-white text-xs font-medium text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Company Brand Header *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.company_logo_text}
                        onChange={(e) => setNewReview({ ...newReview, company_logo_text: e.target.value })}
                        placeholder="e.g. AGAPPE"
                        className="w-full px-3.5 py-2.5 neu-input-white text-xs font-medium text-slate-800 uppercase"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Rating
                    </label>
                    <div className="flex items-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="p-1 rounded-lg hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= newReview.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-700 ml-2">
                        {newReview.rating} out of 5 Stars
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Detailed Review (CRM/ERP Experience) *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={newReview.review}
                      onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                      placeholder="How has Flowzen helped your business with pipeline visibility, inventory control, WhatsApp automation, or cost reduction?"
                      className="w-full px-3.5 py-2.5 neu-input-white text-xs font-medium text-slate-800 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-2xl font-black text-xs text-slate-950 neu-btn-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
                  >
                    <span>{submitting ? "Publishing Review..." : "Publish Customer Testimonial"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
