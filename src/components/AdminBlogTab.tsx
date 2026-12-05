"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Search,
  Sparkles,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Check,
  X,
  Layers,
  Globe,
  Eye,
  EyeOff,
  Code2,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import type { BlogPost, BlogSection, BlogFaq, BlogSummaryItem } from "@/lib/blog-types";
import RichTextEditor from "./RichTextEditor";

interface AdminBlogTabProps {
  blogs: BlogSummaryItem[];
  onSaveBlogs: (updated: BlogSummaryItem[]) => void;
  triggerToast: (msg: string) => void;
}

const ADMIN_ITEMS_PER_PAGE = 12;

export default function AdminBlogTab({ blogs, onSaveBlogs, triggerToast }: AdminBlogTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Raw comma-separated input drafts so typing commas/spaces is never stripped mid-keystroke
  const [secondaryKwText, setSecondaryKwText] = useState("");
  const [longTailKwText, setLongTailKwText] = useState("");
  const [semanticKwText, setSemanticKwText] = useState("");
  const [tagsText, setTagsText] = useState("");

  const parseKeywordList = (raw: string): string[] => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const part of raw.split(/[,\n]+/)) {
      const cleaned = part.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(cleaned);
      }
    }
    return out;
  };
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);

  // Form State
  const [blogForm, setBlogForm] = useState<BlogPost>({
    id: 0,
    slug: "",
    title: "",
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    featured_image: "/images/blog/real-estate-crm-workflow.jpg",
    featured_image_alt: "",
    author: "Flowzen Editorial Team",
    category: "Real Estate CRM",
    published_at: new Date().toISOString().split("T")[0],
    read_time: "5 min read",
    summary: "",
    content: "",
    sections: [],
    faqs: [],
    status: "published",
    schema_type: "BlogPosting",
  });

  const handleOpenAdd = () => {
    setEditingBlog(null);
    setBlogForm({
      id: Date.now(),
      slug: "",
      title: "",
      h1_heading: "",
      meta_title: "",
      meta_description: "",
      og_title: "",
      og_description: "",
      canonical_url: "",
      primary_keyword: "",
      secondary_keywords: [],
      long_tail_keywords: [],
      semantic_keywords: [],
      search_intent: "Commercial / Informational",
      target_audience: "",
      tags: [],
      image_prompt: "",
      featured_image: "/images/blog/real-estate-crm-workflow.jpg",
      featured_image_alt: "Unbranded modern CRM workflow architectural scene",
      author: "FlowZen Solutions Architect",
      category: "Real Estate CRM",
      published_at: new Date().toISOString().split("T")[0],
      updated_at: new Date().toISOString().split("T")[0],
      read_time: "7 min read",
      summary: "",
      content: "<p>Write an introductory overview here...</p>",
      sections: [
        {
          id: `sec-${Date.now()}-1`,
          heading: "1. Core System Architecture & Workflow",
          subheading: "High-level integration mechanisms",
          content: "<p>Detail the operational mechanics, API payloads, and database design here.</p>",
          image_url: "/images/flowzen-crm-analytics-dashboard.png",
          image_alt: "System Architecture & Live Metrics",
          image_caption: "Real-time process telemetry and audit logging",
        },
      ],
      faqs: [
        {
          question: "How long does enterprise setup take?",
          answer: "Typical cloud setup takes less than 24 hours, including historical Excel/Tally data migration.",
        },
      ],
      status: "published",
      schema_type: "TechArticle",
    });
    setSecondaryKwText("");
    setLongTailKwText("");
    setSemanticKwText("");
    setTagsText("");
    setShowModal(true);
  };

  const handleOpenEdit = async (summary: BlogSummaryItem) => {
    setLoadingSlug(summary.slug);
    try {
      const res = await fetch(
        `/api/blogs?slug=${encodeURIComponent(summary.slug)}&includeDrafts=true`
      );
      const json = await res.json();
      if (json?.success && json.data) {
        const loaded: BlogPost = JSON.parse(JSON.stringify(json.data));
        setEditingBlog(loaded);
        setBlogForm(loaded);
        setSecondaryKwText((loaded.secondary_keywords || []).join(", "));
        setLongTailKwText((loaded.long_tail_keywords || []).join(", "));
        setSemanticKwText((loaded.semantic_keywords || []).join(", "));
        setTagsText((loaded.tags || []).join(", "));
        setShowModal(true);
      } else {
        triggerToast("Could not load full article payload.");
      }
    } catch {
      triggerToast("Network error while loading article details.");
    } finally {
      setLoadingSlug(null);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", slug }),
      });
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        onSaveBlogs(json.data);
        triggerToast("Blog post deleted successfully.");
      } else {
        triggerToast(json?.message || "Failed to delete blog post.");
      }
    } catch {
      triggerToast("Error deleting blog post.");
    }
  };

  const handleToggleStatus = async (slug: string) => {
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggleStatus", slug }),
      });
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        onSaveBlogs(json.data);
        triggerToast("Post visibility status toggled.");
      } else {
        triggerToast(json?.message || "Failed to toggle status.");
      }
    } catch {
      triggerToast("Error updating post status.");
    }
  };

  // Section Manipulation
  const handleAddSection = () => {
    const newSec: BlogSection = {
      id: `sec-${Date.now()}`,
      heading: `Section ${blogForm.sections.length + 1}: Technical Topic`,
      subheading: "Topic summary or execution benefit",
      content: "<p>Enter comprehensive content, code examples, or workflow steps.</p>",
      image_url: "/images/flowzen-crm-executive-dashboard.png",
      image_alt: "Section Illustration",
      image_caption: "Live dashboard representation",
    };
    setBlogForm({ ...blogForm, sections: [...blogForm.sections, newSec] });
  };

  const handleUpdateSection = (index: number, field: keyof BlogSection, val: string) => {
    const copy = [...blogForm.sections];
    copy[index] = { ...copy[index], [field]: val };
    setBlogForm({ ...blogForm, sections: copy });
  };

  const handleDeleteSection = (index: number) => {
    const copy = blogForm.sections.filter((_, i) => i !== index);
    setBlogForm({ ...blogForm, sections: copy });
  };

  // FAQ Manipulation
  const handleAddFaq = () => {
    const newFaq: BlogFaq = {
      question: "Frequently Asked Question?",
      answer: "Clear, direct answer explaining the compliance or workflow.",
    };
    setBlogForm({ ...blogForm, faqs: [...blogForm.faqs, newFaq] });
  };

  const handleUpdateFaq = (index: number, field: keyof BlogFaq, val: string) => {
    const copy = [...blogForm.faqs];
    copy[index] = { ...copy[index], [field]: val };
    setBlogForm({ ...blogForm, faqs: copy });
  };

  const handleDeleteFaq = (index: number) => {
    const copy = blogForm.faqs.filter((_, i) => i !== index);
    setBlogForm({ ...blogForm, faqs: copy });
  };

  // Save Modal
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title.trim() || !blogForm.slug.trim()) {
      alert("Please provide both Title and Slug.");
      return;
    }

    const sanitized: BlogPost = {
      ...blogForm,
      slug: blogForm.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      meta_title: blogForm.meta_title || `${blogForm.title} | Flowzen Insights`,
      meta_description: blogForm.meta_description || blogForm.summary.slice(0, 160),
      primary_keyword: (blogForm.primary_keyword || "").trim(),
      secondary_keywords: parseKeywordList(secondaryKwText),
      long_tail_keywords: parseKeywordList(longTailKwText),
      semantic_keywords: parseKeywordList(semanticKwText),
      tags: parseKeywordList(tagsText),
    };

    setSaving(true);
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "upsert", post: sanitized }),
      });
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        onSaveBlogs(json.data);
        triggerToast(
          editingBlog
            ? "Article updated with latest SEO schemas and sections!"
            : "New blog post published successfully!"
        );
        setShowModal(false);
      } else {
        triggerToast(json?.message || "Failed to save article.");
      }
    } catch {
      triggerToast("Network error while saving article.");
    } finally {
      setSaving(false);
    }
  };

  const filteredBlogs = blogs.filter((b) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      (b.primary_keyword || "").toLowerCase().includes(q);
    const matchesCat = selectedCategory === "all" || b.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / ADMIN_ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedBlogs = filteredBlogs.slice(
    (safePage - 1) * ADMIN_ITEMS_PER_PAGE,
    safePage * ADMIN_ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0baaa0] bg-[#0FD4C0]/15 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SEO &amp; Content Management Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Articles, Guides &amp; Technical Blogs
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Publish rich content with custom headings, CK/HTML rich blocks, embedded images, multi-sections, and Google Schema FAQs.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-[#0FD4C0] hover:from-emerald-400 hover:to-[#0bd4c0] text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Article / Post</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, keyword, or slug..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0FD4C0] text-slate-800"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-semibold cursor-pointer outline-none"
          >
            <option value="all">All Categories</option>
            <option value="CRM Buyer Guide">CRM Buyer Guide</option>
            <option value="CRM Comparisons">CRM Comparisons</option>
            <option value="WhatsApp & Telephony">WhatsApp &amp; Telephony</option>
            <option value="AI Agents & Hinglish Voice AI">AI Agents &amp; Hinglish Voice AI</option>
            <option value="DPDP & Enterprise Security">DPDP &amp; Enterprise Security</option>
            <option value="GST, Tally & Finance Automation">GST, Tally &amp; Finance Automation</option>
            <option value="Real Estate CRM">Real Estate CRM</option>
            <option value="Manufacturing ERP">Manufacturing ERP</option>
            <option value="Healthcare CRM">Healthcare CRM</option>
            <option value="Optical Retail">Optical Retail</option>
            <option value="Travel Agency CRM">Travel Agency CRM</option>
            <option value="Enterprise Architecture">Enterprise Architecture</option>
            <option value="HRMS & Payroll">HRMS &amp; Payroll</option>
            <option value="Education & EdTech CRM">Education &amp; EdTech CRM</option>
            <option value="Automobile & EV CRM">Automobile &amp; EV CRM</option>
            <option value="Fintech & BFSI CRM">Fintech &amp; BFSI CRM</option>
            <option value="Jewellery & Retail POS">Jewellery &amp; Retail POS</option>
            <option value="Solar & EPC CRM">Solar &amp; EPC CRM</option>
            <option value="Logistics & Field Operations CRM">Logistics &amp; Field Operations CRM</option>
            <option value="Regional & Global CRM Guides">Regional &amp; Global CRM Guides</option>
            <option value="CRM Implementation Playbooks">CRM Implementation Playbooks</option>
            <option value="D2C & E-Commerce CRM">D2C &amp; E-Commerce CRM</option>
            <option value="CA, Legal & Agency CRM">CA, Legal &amp; Agency CRM</option>
            <option value="Hospitality & Wellness CRM">Hospitality &amp; Wellness CRM</option>
          </select>
          <span className="text-slate-400 font-mono text-[11px] font-bold">
            {filteredBlogs.length} POSTS
          </span>
        </div>
      </div>

      {/* Blog Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paginatedBlogs.map((post) => (
          <div
            key={`${post.id}-${post.slug}`}
            className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:border-[#0FD4C0]/50 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                  {post.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    post.status === "published"
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                      : "bg-amber-100 text-amber-800 border border-amber-200"
                  }`}
                >
                  {post.status}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug line-clamp-2">
                {post.title}
              </h3>

              <div className="text-[11px] font-mono text-slate-400 mt-1 flex items-center gap-3">
                <span>/blog/{post.slug}</span>
                <span>&bull;</span>
                <span>{post.read_time}</span>
              </div>

              <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                {post.summary}
              </p>

              {/* Sub-sections and FAQs count badges */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100 text-[10px] font-semibold text-slate-500">
                <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200">
                  {post.sections_count} Sections
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200">
                  {post.faqs_count} FAQ Schemas
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  ~{post.word_count} Words
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200">
                  Schema: {post.schema_type}
                </span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <a
                href={`/blog/${post.slug}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-slate-700 hover:text-[#0baaa0] flex items-center gap-1.5 transition-colors"
              >
                <span>Preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(post.slug)}
                  title={post.status === "published" ? "Unpublish to Draft" : "Publish Live"}
                  className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  {post.status === "published" ? (
                    <Eye className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={loadingSlug === post.slug}
                  onClick={() => handleOpenEdit(post)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#0FD4C0]/20 text-slate-800 hover:text-[#0baaa0] font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loadingSlug === post.slug ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Edit className="w-3.5 h-3.5" />
                  )}
                  <span>Edit CMS</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(post.slug)}
                  className="p-2 rounded-xl hover:bg-rose-50 text-rose-500 hover:text-rose-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white px-5 py-3.5 rounded-2xl border border-slate-200 text-xs">
          <span className="text-slate-500 font-semibold">
            Page {safePage} of {totalPages} ({filteredBlogs.length} articles)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage(safePage - 1)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage(safePage + 1)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ======================= COMPREHENSIVE MODAL CMS ======================= */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#0baaa0] tracking-wider block">
                  FLOWZEN BLOG CMS &bull; SEO SCHEMA SUITE
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5">
                  {editingBlog ? "Edit Article & Structured Content" : "Create New Dynamic Blog Post"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Basic Metadata */}
              <div className="space-y-4 p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                <span className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#0FD4C0]" />
                  <span>Primary Article Details &amp; URL Slug</span>
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Article Main Title (H1) *
                    </label>
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setBlogForm({
                          ...blogForm,
                          title: val,
                          slug: editingBlog
                            ? blogForm.slug
                            : val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0FD4C0] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      URL Slug (Permanent link) *
                    </label>
                    <div className="flex items-center">
                      <span className="px-3 py-2.5 rounded-l-xl bg-slate-200 border border-r-0 border-slate-300 text-xs text-slate-600 font-mono">
                        /blog/
                      </span>
                      <input
                        type="text"
                        required
                        value={blogForm.slug}
                        onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-r-xl bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-900 focus:ring-2 focus:ring-[#0FD4C0] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Category
                    </label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 outline-none"
                    >
                      <option value="CRM Buyer Guide">CRM Buyer Guide</option>
                      <option value="CRM Comparisons">CRM Comparisons</option>
                      <option value="WhatsApp & Telephony">WhatsApp &amp; Telephony</option>
                      <option value="AI Agents & Hinglish Voice AI">AI Agents &amp; Hinglish Voice AI</option>
                      <option value="DPDP & Enterprise Security">DPDP &amp; Enterprise Security</option>
                      <option value="GST, Tally & Finance Automation">GST, Tally &amp; Finance Automation</option>
                      <option value="Real Estate CRM">Real Estate CRM</option>
                      <option value="Manufacturing ERP">Manufacturing ERP</option>
                      <option value="Healthcare CRM">Healthcare CRM</option>
                      <option value="Optical Retail">Optical Retail</option>
                      <option value="Travel Agency CRM">Travel Agency CRM</option>
                      <option value="Enterprise Architecture">Enterprise Architecture</option>
                      <option value="HRMS & Payroll">HRMS &amp; Payroll</option>
                      <option value="Education & EdTech CRM">Education &amp; EdTech CRM</option>
                      <option value="Automobile & EV CRM">Automobile &amp; EV CRM</option>
                      <option value="Fintech & BFSI CRM">Fintech &amp; BFSI CRM</option>
                      <option value="Jewellery & Retail POS">Jewellery &amp; Retail POS</option>
                      <option value="Solar & EPC CRM">Solar &amp; EPC CRM</option>
                      <option value="Logistics & Field Operations CRM">Logistics &amp; Field Operations CRM</option>
                      <option value="Regional & Global CRM Guides">Regional &amp; Global CRM Guides</option>
                      <option value="CRM Implementation Playbooks">CRM Implementation Playbooks</option>
                      <option value="D2C & E-Commerce CRM">D2C &amp; E-Commerce CRM</option>
                      <option value="CA, Legal & Agency CRM">CA, Legal &amp; Agency CRM</option>
                      <option value="Hospitality & Wellness CRM">Hospitality &amp; Wellness CRM</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Author Name
                    </label>
                    <input
                      type="text"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Estimated Read Time
                    </label>
                    <input
                      type="text"
                      value={blogForm.read_time}
                      onChange={(e) => setBlogForm({ ...blogForm, read_time: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Short Overview / Excerpt (Used in cards &amp; SERP snippets)
                  </label>
                  <textarea
                    rows={2}
                    value={blogForm.summary}
                    onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800"
                  />
                </div>
              </div>

              {/* 2. SEO & Schema Metadata Suite */}
              <div className="space-y-4 p-5 rounded-2xl bg-cyan-50/50 border border-cyan-200/60">
                <span className="text-xs font-black uppercase text-cyan-900 tracking-wider flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-cyan-700" />
                  <span>SEO Title, Meta Description &amp; JSON-LD Schema</span>
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Meta Title (SERP Title tag)
                    </label>
                    <input
                      type="text"
                      placeholder="Custom browser title..."
                      value={blogForm.meta_title}
                      onChange={(e) => setBlogForm({ ...blogForm, meta_title: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Schema Type (Google Structured Data)
                    </label>
                    <select
                      value={blogForm.schema_type}
                      onChange={(e) =>
                        setBlogForm({
                          ...blogForm,
                          schema_type: e.target.value as "Article" | "TechArticle" | "BlogPosting",
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                    >
                      <option value="TechArticle">TechArticle (Recommended for B2B SaaS)</option>
                      <option value="Article">Article</option>
                      <option value="BlogPosting">BlogPosting</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Meta Description (Optimal: 140 - 160 characters)
                    </label>
                    <input
                      type="text"
                      value={blogForm.meta_description}
                      onChange={(e) => setBlogForm({ ...blogForm, meta_description: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Featured Hero Image URL (Brandless AI Presets Below)
                    </label>
                    <input
                      type="text"
                      value={blogForm.featured_image}
                      onChange={(e) => setBlogForm({ ...blogForm, featured_image: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {[
                        { label: "CRM Buyer Guide (No Logo)", url: "/images/blog/crm-pricing-buyer-guide.jpg" },
                        { label: "WhatsApp & Telephony (No Logo)", url: "/images/blog/whatsapp-cloud-telephony-india.jpg" },
                        { label: "AI Voice Agents (No Logo)", url: "/images/blog/ai-voice-agents-crm.jpg" },
                        { label: "DPDP Security (No Logo)", url: "/images/blog/dpdp-cybersecurity-compliance.jpg" },
                        { label: "GST, Tally & Solar (No Logo)", url: "/images/blog/gst-tally-fintech-automation.jpg" },
                        { label: "EdTech & Coaching (No Logo)", url: "/images/blog/education-edtech-crm.jpg" },
                        { label: "Fintech & NBFC (No Logo)", url: "/images/blog/fintech-nbfc-loan-crm.jpg" },
                        { label: "Auto & EV Showroom (No Logo)", url: "/images/blog/automobile-ev-showroom-crm.jpg" },
                        { label: "Jewellery & Retail POS (No Logo)", url: "/images/blog/jewellery-apparel-retail-pos.jpg" },
                        { label: "Logistics & Fleet (No Logo)", url: "/images/blog/logistics-fleet-supply-chain.jpg" },
                        { label: "Real Estate (No Logo)", url: "/images/blog/real-estate-crm-workflow.jpg" },
                        { label: "Factory ERP (No Logo)", url: "/images/blog/manufacturing-erp-smart-factory.jpg" },
                        { label: "Healthcare (No Logo)", url: "/images/blog/healthcare-clinic-digital-ehr.jpg" },
                        { label: "Optical POS (No Logo)", url: "/images/blog/optical-retail-eyewear-pos.jpg" },
                        { label: "Travel Desk (No Logo)", url: "/images/blog/travel-agency-itinerary-desk.jpg" },
                        { label: "B2B Pipeline (No Logo)", url: "/images/blog/b2b-crm-omnichannel-pipeline.jpg" },
                        { label: "HRMS & Payroll (No Logo)", url: "/images/blog/hrms-payroll-workforce-tablet.jpg" },
                        { label: "D2C & E-Commerce (No Logo)", url: "/images/blog/d2c-ecommerce-crm.jpg" },
                        { label: "CA, Legal & Agency (No Logo)", url: "/images/blog/ca-legal-advisory-crm.jpg" },
                        { label: "Hospitality & Wellness (No Logo)", url: "/images/blog/hospitality-wellness-crm.jpg" },
                        { label: "Pharma & Cold-Chain (No Logo)", url: "/images/blog/pharma-coldchain-erp.jpg" },
                        { label: "Field Service & FSM (No Logo)", url: "/images/blog/field-service-fsm-crm.jpg" },
                      ].map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => setBlogForm({ ...blogForm, featured_image: preset.url })}
                          className="px-2 py-0.5 rounded bg-white border border-slate-300 text-[10px] font-bold text-slate-700 hover:border-[#0FD4C0] cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Featured Image Alt Tag (Accessibility &amp; Image SEO)
                    </label>
                    <input
                      type="text"
                      value={blogForm.featured_image_alt}
                      onChange={(e) => setBlogForm({ ...blogForm, featured_image_alt: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Custom H1 Heading
                    </label>
                    <input
                      type="text"
                      value={blogForm.h1_heading || ""}
                      onChange={(e) => setBlogForm({ ...blogForm, h1_heading: e.target.value })}
                      placeholder="Optional custom H1..."
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Primary Focus Keyword (Main Ranking Keyword)
                    </label>
                    <input
                      type="text"
                      value={blogForm.primary_keyword || ""}
                      onChange={(e) => setBlogForm({ ...blogForm, primary_keyword: e.target.value })}
                      placeholder="e.g. best crm software in india"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900 focus:border-[#0FD4C0] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Search Intent
                    </label>
                    <input
                      type="text"
                      value={blogForm.search_intent || ""}
                      onChange={(e) => setBlogForm({ ...blogForm, search_intent: e.target.value })}
                      placeholder="e.g. Commercial / Buyer Comparison"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Secondary Keywords (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={secondaryKwText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSecondaryKwText(val);
                        setBlogForm({ ...blogForm, secondary_keywords: parseKeywordList(val) });
                      }}
                      placeholder="crm pricing india, whatsapp crm software, cloud telephony crm"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:border-[#0FD4C0] outline-none"
                    />
                    {parseKeywordList(secondaryKwText).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {parseKeywordList(secondaryKwText).map((kw) => (
                          <span
                            key={kw}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[10px] font-semibold text-teal-800"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Long-Tail Keywords (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={longTailKwText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLongTailKwText(val);
                        setBlogForm({ ...blogForm, long_tail_keywords: parseKeywordList(val) });
                      }}
                      placeholder="best crm with whatsapp api for real estate india, tally prime synced b2b crm"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:border-[#0FD4C0] outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Semantic / LSI Keywords (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={semanticKwText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSemanticKwText(val);
                        setBlogForm({ ...blogForm, semantic_keywords: parseKeywordList(val) });
                      }}
                      placeholder="TRAI DLT, DPDP Act 2023, GST e-invoicing, speed-to-lead SLA"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:border-[#0FD4C0] outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Article Tags (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={tagsText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTagsText(val);
                        setBlogForm({ ...blogForm, tags: parseKeywordList(val) });
                      }}
                      placeholder="CRM, Automation, WhatsApp API..."
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:border-[#0FD4C0] outline-none"
                    />
                    {parseKeywordList(tagsText).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {parseKeywordList(tagsText).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Main Overview / CK-Style Rich Text Editor */}
              <div className="space-y-2 p-5 rounded-2xl bg-white border border-slate-200">
                <label className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#0FD4C0]" />
                  <span>Introductory Rich Content (CKEditor WYSIWYG)</span>
                </label>
                <RichTextEditor
                  key={`main-${editingBlog?.id ?? blogForm.id}`}
                  value={blogForm.content}
                  onChange={(html) => setBlogForm({ ...blogForm, content: html })}
                  placeholder="Write your article introduction with headings, lists, links, images, and tables..."
                  minHeightClass="min-h-[210px]"
                />
              </div>

              {/* 4. Multiple Content Sections with Headings & Images */}
              <div className="space-y-4 p-5 rounded-2xl bg-slate-50/70 border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    <span>Multiple Deep-Dive Sections ({blogForm.sections.length})</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleAddSection}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Section</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {blogForm.sections.map((sec, sIdx) => (
                    <div
                      key={sec.id || sIdx}
                      className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold text-[#0baaa0]">
                          SECTION #{sIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSection(sIdx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                        >
                          Remove Section
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                            Heading (H2)
                          </label>
                          <input
                            type="text"
                            value={sec.heading}
                            onChange={(e) => handleUpdateSection(sIdx, "heading", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                            Subheading / Benefit
                          </label>
                          <input
                            type="text"
                            value={sec.subheading || ""}
                            onChange={(e) => handleUpdateSection(sIdx, "subheading", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                            Section Image URL
                          </label>
                          <input
                            type="text"
                            value={sec.image_url || ""}
                            onChange={(e) => handleUpdateSection(sIdx, "image_url", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                            Image Caption / Alt
                          </label>
                          <input
                            type="text"
                            value={sec.image_caption || ""}
                            onChange={(e) => handleUpdateSection(sIdx, "image_caption", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          Section Rich Content (CKEditor WYSIWYG)
                        </label>
                        <RichTextEditor
                          key={`sec-${sec.id || sIdx}-${editingBlog?.id ?? blogForm.id}`}
                          value={sec.content}
                          onChange={(html) => handleUpdateSection(sIdx, "content", html)}
                          placeholder="Write detailed section body, comparison table, code snippet, or embedded visuals..."
                          minHeightClass="min-h-[160px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. FAQs Section (JSON-LD FAQPage Schema) */}
              <div className="space-y-4 p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-amber-900 tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-700" />
                    <span>Frequently Asked Questions &amp; Schema ({blogForm.faqs.length})</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleAddFaq}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add FAQ</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {blogForm.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-3.5 rounded-xl bg-white border border-amber-200/80 space-y-2 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800">
                          QUESTION #{fIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(fIdx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Enter Question..."
                        value={faq.question}
                        onChange={(e) => handleUpdateFaq(fIdx, "question", e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold"
                      />
                      <textarea
                        rows={2}
                        placeholder="Enter Answer..."
                        value={faq.answer}
                        onChange={(e) => handleUpdateFaq(fIdx, "answer", e.target.value)}
                        className="w-full p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Status and Submit Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-slate-700">Status:</label>
                  <select
                    value={blogForm.status}
                    onChange={(e) =>
                      setBlogForm({ ...blogForm, status: e.target.value as "published" | "draft" })
                    }
                    className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-300 text-xs font-bold"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-[#0FD4C0] hover:bg-[#0bd4c0] disabled:opacity-60 text-slate-950 font-black text-xs shadow-md cursor-pointer"
                  >
                    {saving ? "Saving..." : editingBlog ? "Save Changes" : "Publish Article"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
