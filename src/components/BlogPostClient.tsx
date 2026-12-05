"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  HelpCircle,
  Link2,
  Share2,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import DemoForm from "@/components/DemoForm";
import type { BlogPost, BlogSummaryItem } from "@/lib/blog-types";

interface BlogPostClientProps {
  initialPost: BlogPost | null;
  relatedBlogs?: BlogSummaryItem[];
  slug: string;
}

function mapCategoryToDemoPreset(category: string): {
  product: string;
  industry: string;
} {
  const c = category.toLowerCase();
  if (c.includes("real estate")) {
    return { product: "real-estate-crm", industry: "real-estate" };
  }
  if (
    c.includes("manufacturing") ||
    c.includes("erp") ||
    c.includes("gst") ||
    c.includes("tally") ||
    c.includes("jewellery") ||
    c.includes("solar") ||
    c.includes("logistics")
  ) {
    return { product: "manufacturing-erp", industry: "manufacturing" };
  }
  if (c.includes("healthcare") || c.includes("clinic") || c.includes("wellness")) {
    return { product: "healthcare-crm", industry: "healthcare" };
  }
  if (c.includes("optical")) {
    return { product: "optical-crm", industry: "optical" };
  }
  if (c.includes("travel")) {
    return { product: "travel-crm", industry: "travel" };
  }
  if (c.includes("hrms") || c.includes("payroll")) {
    return { product: "hrms-payroll", industry: "hrms" };
  }
  return { product: "corporate-sales-crm", industry: "corporate-sales" };
}

export default function BlogPostClient({
  initialPost,
  relatedBlogs = [],
  slug,
}: BlogPostClientProps) {
  const [post, setPost] = useState<BlogPost | null>(initialPost);
  const [sidebarRelated, setSidebarRelated] = useState<BlogSummaryItem[]>(relatedBlogs);
  const [copiedLink, setCopiedLink] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (initialPost) return;
    let active = true;
    fetch(`/api/blogs?slug=${encodeURIComponent(slug)}&includeDrafts=true`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success && json.data) {
          setPost(json.data);
        }
      })
      .catch(() => {
        // Retain SSR initialPost on network error
      });
    return () => {
      active = false;
    };
  }, [slug, initialPost]);

  useEffect(() => {
    if (relatedBlogs.length > 0) return;
    let active = true;
    fetch("/api/blogs?limit=6")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data)) {
          setSidebarRelated(
            json.data.filter((b: BlogSummaryItem) => b.slug !== slug).slice(0, 5)
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [relatedBlogs.length, slug]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="py-20 bg-[#e7e7e4] text-center max-w-lg mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-xl font-black text-slate-900">Article Not Found</h2>
          <p className="text-sm text-slate-600">
            The requested blog article could not be located or may have been unpublished.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#0FD4C0] text-slate-950 font-bold text-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to All Articles</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const preset = mapCategoryToDemoPreset(post.category);
  const topFiveRelated = sidebarRelated.slice(0, 5);

  return (
    <div className="py-6 sm:py-8 bg-[#e7e7e4] min-h-screen relative">
      {/* Top Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#0FD4C0] to-[#089e8f] z-50 transition-[width] duration-100"
        style={{ width: `${readProgress}%` }}
      />

      {/* Aligned Container */}
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 space-y-5">
        {/* Clean Top Navigation Row */}
        <div className="bg-white/95 rounded-2xl px-4 py-3 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${post.slug}` },
            ]}
          />
          <Link
            href="/blog"
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-[#0FD4C0]/20 text-xs font-bold text-slate-800 hover:text-slate-950 inline-flex items-center gap-1.5 transition shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Playbooks</span>
          </Link>
        </div>

        {/* Aligned 2-Column Layout: Left Article (Image + Heading + Body) & Right Sidebar (5 Related Blogs beside Image + Contact Form below) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT MAIN ARTICLE COLUMN */}
          <article className="lg:col-span-8 space-y-6">
            {/* Primary White Editorial Card: Image on Top -> Clear Readable Header & Overview Below */}
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              {post.featured_image && (
                <div className="relative w-full aspect-[16/9] max-h-[440px] bg-slate-100 overflow-hidden border-b border-slate-100">
                  {post.featured_image.startsWith("/") ? (
                    <Image
                      src={post.featured_image}
                      alt={post.featured_image_alt || post.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  ) : (
                    <img
                      src={post.featured_image}
                      alt={post.featured_image_alt || post.title}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              )}

              {/* Crisp High-Contrast Header & Meta Section Below Image */}
              <div className="p-5 sm:p-8 lg:p-10 space-y-5">
                {/* Category, Search Intent & Share Row (Solid readable surface — zero image text clutter) */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#0FD4C0]/20 text-[#065f56] border border-[#0FD4C0]/40">
                      {post.category}
                    </span>
                    {post.search_intent && (
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                        {post.search_intent}
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#089e8f]" />
                      {post.read_time}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedLink ? "Link Copied!" : "Share Guide"}</span>
                  </button>
                </div>

                {/* Readable High-Contrast H1 */}
                <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-slate-950 tracking-tight leading-[1.2]">
                  {post.h1_heading || post.title}
                </h1>

                {/* Author & Dates Strip */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700 py-3 border-y border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#0FD4C0]/25 text-[#065f56] font-black text-xs flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-900">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#089e8f]" />
                    <span>Published: {post.published_at}</span>
                  </div>
                  {post.updated_at && (
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>Updated: {post.updated_at}</span>
                    </div>
                  )}
                  {post.faqs?.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[11px]">
                      {post.faqs.length} FAQs
                    </span>
                  )}
                </div>

                {/* Executive Overview Box */}
                {post.summary && (
                  <div className="rounded-2xl p-5 sm:p-6 bg-slate-50 border border-slate-200 border-l-4 border-l-[#0FD4C0]">
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#065f56] mb-1.5">
                      Executive Overview
                    </div>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                      {post.summary}
                    </p>
                  </div>
                )}

                {/* Overview Intro Content */}
                {post.content && (
                  <div
                    className="blog-rich-content max-w-none pt-2"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                )}
              </div>
            </div>

            {/* Deep-Dive Article Sections on Clean High-Contrast White Cards */}
            {post.sections &&
              (() => {
                const seenImages = new Set<string>(
                  post.featured_image ? [post.featured_image] : []
                );
                return post.sections.map((section, idx) => {
                  const showSectionImage =
                    Boolean(section.image_url) && !seenImages.has(section.image_url as string);
                  if (showSectionImage && section.image_url) {
                    seenImages.add(section.image_url);
                  }
                  return (
                    <section
                      key={section.id || idx}
                      id={`section-${idx + 1}`}
                      className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm space-y-5 scroll-mt-24"
                    >
                      <div className="space-y-1.5 pb-3 border-b border-slate-200">
                        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black text-slate-950 tracking-tight leading-snug">
                          {section.heading}
                        </h2>
                        {section.subheading && (
                          <p className="text-xs sm:text-sm font-semibold text-slate-600">
                            {section.subheading}
                          </p>
                        )}
                      </div>

                      {showSectionImage && section.image_url && (
                        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 p-1.5 my-4">
                          <img
                            src={section.image_url}
                            alt={section.image_alt || section.heading}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto max-h-[400px] object-cover rounded-xl"
                          />
                          {section.image_caption && (
                            <p className="text-xs text-slate-600 text-center italic py-2">
                              {section.image_caption}
                            </p>
                          )}
                        </div>
                      )}

                      <div
                        className="blog-rich-content max-w-none"
                        dangerouslySetInnerHTML={{ __html: section.content }}
                      />
                    </section>
                  );
                });
              })()}

            {/* Dedicated Conclusion Block (when present) */}
            {post.conclusion && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#0FD4C0]/50 shadow-sm space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#065f56] bg-[#0FD4C0]/20 px-2.5 py-1 rounded-md inline-block">
                  Key Takeaways &amp; Conclusion
                </span>
                <div
                  className="blog-rich-content max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.conclusion }}
                />
              </section>
            )}

            {/* Internal Linking & Related FlowZen Solutions */}
            {post.internal_links && post.internal_links.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-slate-950 font-black text-lg">
                  <Link2 className="w-4 h-4 text-[#089e8f]" />
                  <span>Explore Related Solutions &amp; Guides</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {post.internal_links.map((item) => (
                    <Link
                      key={`${item.href}-${item.label}`}
                      href={item.href}
                      className="p-4 rounded-2xl bg-slate-50 hover:bg-[#0FD4C0]/10 border border-slate-200 hover:border-[#0FD4C0] transition group flex flex-col justify-between"
                    >
                      <div className="text-xs font-black text-slate-900 group-hover:text-[#065f56] flex items-center justify-between gap-2">
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
                        {item.context}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Keywords & Topic Coverage */}
            {(post.primary_keyword ||
              (post.secondary_keywords && post.secondary_keywords.length > 0) ||
              (post.tags && post.tags.length > 0)) && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                    Focus Keywords &amp; Topics Covered
                  </span>
                  <span className="text-[11px] font-bold text-[#065f56] bg-[#0FD4C0]/15 px-2.5 py-0.5 rounded-full">
                    {
                      Array.from(
                        new Set([
                          ...(post.primary_keyword ? [post.primary_keyword] : []),
                          ...(post.secondary_keywords || []),
                          ...(post.long_tail_keywords || []),
                          ...(post.semantic_keywords || []),
                          ...(post.tags || []),
                        ])
                      ).length
                    }{" "}
                    Keywords
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from(
                    new Set([
                      ...(post.primary_keyword ? [post.primary_keyword] : []),
                      ...(post.tags || []),
                      ...(post.secondary_keywords || []),
                      ...(post.semantic_keywords || []),
                    ])
                  )
                    .slice(0, 28)
                    .map((kw) => (
                      <span
                        key={kw}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold"
                      >
                        {kw}
                      </span>
                    ))}
                </div>
              </div>
            )}

            {/* Trustworthy External Authority References */}
            {post.external_references && post.external_references.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Authoritative Standards &amp; Official References
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {post.external_references.map((refItem) => (
                    <li
                      key={refItem.url}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <a
                        href={refItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 font-semibold text-[#065f56] hover:underline leading-snug"
                      >
                        <span>
                          {refItem.title} ({refItem.publisher})
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 10-FAQ Accordion + FAQPage Schema Match */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#0FD4C0]/20 text-[#065f56]">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                      Frequently Asked Questions ({post.faqs.length})
                    </h2>
                    <p className="text-xs text-slate-600">
                      Detailed operational, security, and implementation answers.
                    </p>
                  </div>
                </div>

                <FaqAccordion
                  faqs={post.faqs.map((f) => ({ q: f.question, a: f.answer }))}
                  variant="light"
                />
              </div>
            )}
          </article>

          {/* RIGHT SIDEBAR (Aligned Beside Hero Image): 5 Related Blogs FIRST -> Contact Form Below -> TOC */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* 1. 5 RELATED BLOGS RIGHT BESIDE THE HERO IMAGE */}
            {topFiveRelated.length > 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <div className="text-xs font-black uppercase tracking-wider text-slate-950 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#089e8f]" />
                    <span>Related Blogs ({topFiveRelated.length})</span>
                  </div>
                  <Link
                    href="/blog"
                    className="text-[11px] font-bold text-[#089e8f] hover:underline"
                  >
                    View All
                  </Link>
                </div>

                <div className="space-y-3">
                  {topFiveRelated.map((rel) => {
                    const thumb =
                      rel.featured_image || "/images/blog/real-estate-crm-workflow.jpg";
                    return (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition group"
                      >
                        <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70">
                          {thumb.startsWith("/") ? (
                            <Image
                              src={thumb}
                              alt={rel.featured_image_alt || rel.title}
                              fill
                              sizes="80px"
                              className="object-cover group-hover:scale-105 transition duration-300"
                            />
                          ) : (
                            <img
                              src={thumb}
                              alt={rel.featured_image_alt || rel.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <span className="text-[9px] font-black uppercase tracking-wider text-[#065f56] block truncate">
                            {rel.category}
                          </span>
                          <h3 className="text-xs font-extrabold text-slate-900 group-hover:text-[#089e8f] transition line-clamp-2 leading-snug">
                            {rel.title}
                          </h3>
                          <span className="text-[10px] text-slate-500 font-medium inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {rel.read_time}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. CONTACT / DEMO INQUIRY FORM DIRECTLY BELOW RELATED BLOGS */}
            <DemoForm
              compact
              productPreselect={preset.product}
              industryPreselect={preset.industry}
              title={post.cta_title || "Book a Free Walkthrough"}
              subtitle={
                post.cta_description ||
                "Talk directly with our automation architect about your workflow & setup."
              }
            />

            {/* 3. TABLE OF CONTENTS */}
            {post.sections && post.sections.length > 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-slate-950 flex items-center gap-2">
                  <Bookmark className="w-3.5 h-3.5 text-[#089e8f]" />
                  <span>On This Page</span>
                </div>
                <nav className="space-y-1 text-xs">
                  {post.sections.map((sec, sIdx) => (
                    <a
                      key={sec.id || sIdx}
                      href={`#section-${sIdx + 1}`}
                      className="block py-2 px-3 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-[#0FD4C0]/15 transition line-clamp-1 font-semibold"
                    >
                      {sIdx + 1}. {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* 4. TOPICS COVERED TAGS */}
            {(post.tags?.length || post.primary_keyword) && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-slate-950 flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-[#089e8f]" />
                  <span>Topics Covered</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags?.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 5. AUTHOR CARD */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-2.5 text-center">
              <div className="w-12 h-12 rounded-full bg-[#0FD4C0]/20 text-[#065f56] font-black text-base mx-auto flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-950">{post.author}</h3>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                  {post.target_audience || "CRM, ERP & AI Automation Engineering"}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
