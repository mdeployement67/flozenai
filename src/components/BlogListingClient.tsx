"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  User,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { BlogSummaryItem } from "@/lib/blog-types";

interface BlogListingClientProps {
  initialSummaries?: BlogSummaryItem[];
}

const ITEMS_PER_PAGE = 12;

export default function BlogListingClient({ initialSummaries = [] }: BlogListingClientProps) {
  const [blogs, setBlogs] = useState<BlogSummaryItem[]>(initialSummaries);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (initialSummaries.length > 0) return;
    let active = true;
    fetch("/api/blogs?limit=all")
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setBlogs(json.data);
        }
      })
      .catch(() => {
        // Retain SSR initialSummaries on network error
      });
    return () => {
      active = false;
    };
  }, [initialSummaries.length]);

  const publishedBlogs = useMemo(() => {
    return blogs.filter((b) => b.status === "published");
  }, [blogs]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    publishedBlogs.forEach((b) => {
      if (b.category) {
        counts.set(b.category, (counts.get(b.category) || 0) + 1);
      }
    });
    return counts;
  }, [publishedBlogs]);

  const categories = useMemo(() => {
    return ["All", ...Array.from(categoryCounts.keys())];
  }, [categoryCounts]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedBlogs.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category.toLowerCase() === selectedCategory.toLowerCase();
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.primary_keyword || "").toLowerCase().includes(q) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedBlogs, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedBlogs = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredBlogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBlogs, safePage]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-10">
      {/* Category Pills & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 neu-card p-4 rounded-3xl">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const count = cat === "All" ? publishedBlogs.length : categoryCounts.get(cat) || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0FD4C0] text-slate-950 shadow-[2px_2px_6px_#c8cfdb,-2px_-2px_6px_#ffffff]"
                    : "neu-pill text-slate-600 hover:text-slate-950"
                }`}
              >
                {cat} <span className="opacity-70 font-mono text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search playbooks, keywords..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-2xl bg-[#edf1f7] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0FD4C0]/50 shadow-[inset_2px_2px_4px_#c8cfdb,inset_-2px_-2px_4px_#ffffff]"
          />
        </div>
      </div>

      {/* Results Bar */}
      <div className="flex items-center justify-between text-xs text-slate-600 px-1">
        <span>
          Showing{" "}
          <strong className="text-slate-900">
            {filteredBlogs.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1}
            &ndash;
            {Math.min(safePage * ITEMS_PER_PAGE, filteredBlogs.length)}
          </strong>{" "}
          of <strong className="text-slate-900">{filteredBlogs.length}</strong> published playbooks
        </span>
        {totalPages > 1 && (
          <span className="font-mono text-[11px] font-bold text-slate-500">
            Page {safePage} / {totalPages}
          </span>
        )}
      </div>

      {/* Blog Cards Grid */}
      {paginatedBlogs.length === 0 ? (
        <div className="neu-card rounded-3xl p-12 text-center text-slate-500">
          <BookOpen className="w-12 h-12 mx-auto text-slate-400 mb-3" />
          <p className="text-base font-bold text-slate-700">No articles found</p>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or selected category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedBlogs.map((post, idx) => {
            const imgSrc = post.featured_image || "/images/blog/real-estate-crm-workflow.jpg";
            const isLocalImg = imgSrc.startsWith("/");
            return (
            <article
              key={`${post.id}-${post.slug}`}
              className="neu-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition duration-300"
            >
              {/* Featured Image */}
              <Link href={`/blog/${post.slug}`} className="relative h-48 w-full overflow-hidden block bg-slate-200">
                {isLocalImg ? (
                  <Image
                    src={imgSrc}
                    alt={post.featured_image_alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 3}
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <img
                    src={imgSrc}
                    alt={post.featured_image_alt || post.title}
                    loading={idx < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                )}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/90 backdrop-blur-md text-slate-900 shadow-sm">
                    {post.category}
                  </span>
                </div>
              </Link>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta: Date, Read Time, FAQs */}
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#0FD4C0]" />
                      {post.published_at}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {post.read_time}
                    </span>
                    {post.faqs_count > 0 && (
                      <span className="px-2 py-0.5 rounded-md bg-[#0FD4C0]/15 text-[#087e73] font-bold text-[10px]">
                        {post.faqs_count} FAQs
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-base font-black text-slate-900 group-hover:text-[#0bb3a2] transition line-clamp-2 leading-snug mb-2">
                      {post.title}
                    </h2>
                  </Link>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {post.summary}
                  </p>
                </div>

                {/* Footer: Author & Link */}
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-[#0FD4C0]/20 text-[#099688] font-bold text-[10px] flex items-center justify-center shrink-0">
                      <User className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 truncate">{post.author}</span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-black text-[#0bb3a2] hover:text-slate-950 flex items-center gap-1 group-hover:translate-x-1 transition shrink-0"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav aria-label="Blog Pagination" className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => handlePageChange(safePage - 1)}
            className="neu-pill px-4 py-2 rounded-2xl text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 2)
            .reduce<(number | "ellipsis")[]>((acc, p, idx, arr) => {
              if (idx > 0 && p - arr[idx - 1] > 1) {
                acc.push("ellipsis");
              }
              acc.push(p);
              return acc;
            }, [])
            .map((item, idx) =>
              item === "ellipsis" ? (
                <span key={`ell-${idx}`} className="px-2 text-xs text-slate-400 font-bold">
                  &hellip;
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => handlePageChange(item)}
                  className={`w-9 h-9 rounded-2xl text-xs font-black transition cursor-pointer ${
                    item === safePage
                      ? "bg-[#0FD4C0] text-slate-950 shadow-sm"
                      : "neu-pill text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {item}
                </button>
              )
            )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => handlePageChange(safePage + 1)}
            className="neu-pill px-4 py-2 rounded-2xl text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-1"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}

      {/* Enterprise Bottom CTA Banner */}
      <div className="neu-card-lg rounded-[2.5rem] p-8 sm:p-12 border border-white/90 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-black uppercase tracking-wider text-slate-900 neu-pill px-4 py-1.5 border border-[#0FD4C0]/40 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0FD4C0]" />
            Enterprise Automation Suite
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Transform Your Industry Operations Today
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Schedule a personalized walkthrough with our solution architects to see how Flowzen streamlines your sales pipelines and manufacturing workflows.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact#demo-form"
              className="px-6 py-3 rounded-2xl bg-[#0FD4C0] hover:bg-[#0bc2af] text-slate-950 font-black text-xs shadow-md transition transform hover:scale-105 inline-flex items-center gap-2"
            >
              <span>Schedule Live Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="neu-pill px-6 py-3 rounded-2xl text-slate-800 font-bold text-xs hover:text-slate-950 transition"
            >
              View Transparent Pricing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
