import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search, BookOpen, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "The requested page could not be located. Explore CRM, ERP, pricing, or SEO resources.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#f4f5f7] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-black uppercase tracking-wider">
          <span>HTTP 404 — Page Not Found</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          We couldn&apos;t find that URL
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          The page you tried to open may have moved or its URL changed. Continue exploring our CRM, ERP, pricing plans, or 200+ technical guides below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-2">
          <Link
            href="/"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-[#0FD4C0]/10 border border-slate-200 hover:border-[#0FD4C0] transition"
          >
            <Home className="w-4 h-4 text-[#089e8f] mb-1.5" />
            <div className="text-xs font-black text-slate-900">Homepage</div>
            <div className="text-[11px] text-slate-600">Platform overview</div>
          </Link>
          <Link
            href="/products"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-[#0FD4C0]/10 border border-slate-200 hover:border-[#0FD4C0] transition"
          >
            <Search className="w-4 h-4 text-[#089e8f] mb-1.5" />
            <div className="text-xs font-black text-slate-900">Products</div>
            <div className="text-[11px] text-slate-600">CRM, ERP &amp; HRMS</div>
          </Link>
          <Link
            href="/blog"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-[#0FD4C0]/10 border border-slate-200 hover:border-[#0FD4C0] transition"
          >
            <BookOpen className="w-4 h-4 text-[#089e8f] mb-1.5" />
            <div className="text-xs font-black text-slate-900">SEO Guides</div>
            <div className="text-[11px] text-slate-600">200+ India playbooks</div>
          </Link>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
