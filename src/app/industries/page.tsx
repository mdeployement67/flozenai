import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { INDUSTRIES } from "@/lib/seo-data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Industry Specific CRM & ERP Solutions",
  description:
    "Explore how Flowzen adapts to Manufacturing, Healthcare Clinics, Eyewear Optical Retailers, Travel Agencies, and Corporate Sales.",
  alternates: {
    canonical: "/industries",
  },
};

export default function IndustriesIndexPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Industries", url: "/industries" }]} />

        <div className="text-center max-w-3xl mx-auto my-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-teal-800 bg-teal-100/70 border border-teal-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Vertical Domain Solutions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Specialized Software for India&apos;s Core Business Sectors
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every industry has unique workflows. Flowzen provides pre-configured templates, tax workflows, and compliance modules designed specifically for your vertical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.slug}
              className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-teal-400 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-teal-50 text-teal-700 border border-teal-100 inline-block mb-4">
                  {ind.badge}
                </span>

                <h2 className="text-xl font-black text-slate-900 group-hover:text-teal-600 transition-colors">
                  {ind.title}
                </h2>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {ind.heroHeadline}
                </p>

                <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                  {ind.heroSubheadline}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Audience &amp; Segments
                  </div>
                  <div className="text-xs text-slate-700 font-medium">
                    {ind.targetAudience}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Demonstrated Impact</span>
                  <span className="text-xs font-black text-slate-900">{ind.stats[0].value} {ind.stats[0].label}</span>
                </div>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <span>View Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
