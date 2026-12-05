import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Database, Users, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return {
    title: `About ${brand} | Next-Gen Enterprise Software Engineering`,
    description: `${brand} builds high-velocity AI CRM & ERP suites tailored for Indian enterprise verticals. Learn about our architecture, engineering principles, and mission.`,
    alternates: {
      canonical: "/about",
    },
  };
}

export default async function AboutPage() {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: `About ${brand}`, url: "/about" }]} />

        {/* Hero Section */}
        <div className="my-10 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200 shadow-sm max-w-4xl mx-auto text-center">
          <span className="text-xs font-black uppercase tracking-wider text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full border border-cyan-200 inline-block mb-4">
            Our Mission
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Liberating Indian Businesses from Clunky, Overpriced Software
          </h1>
          <p className="mt-6 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Most multinational ERPs and CRMs were designed for Western corporate practices 20 years ago. They fail when confronted with Indian tax regulations, WhatsApp client habits, discrete job-work fabrication, and agile multi-channel sales pipelines.
          </p>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            <strong className="text-slate-900">{brand}</strong> was created to deliver modern, lightning-fast, AI-native operating suites that adapt to how Indian businesses actually operate.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="my-14 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="p-3 bg-cyan-50 text-cyan-600 rounded-2xl w-fit mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h2 className="text-base font-black text-slate-900">
              Modern AI-Native Core
            </h2>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              We leverage modern language models and high-throughput queues to summarize conversations, draft customer quotes in seconds, and predict inventory shortages before they disrupt plant operations.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl w-fit mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-base font-black text-slate-900">
              Zero Regulatory Friction
            </h2>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Native GST e-invoicing, automatic E-Way bill generation with QR verification, ABDM health data compliance, and PF/ESI statutory payroll calculations are built right into the core engine.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-fit mb-4">
              <Database className="w-6 h-6" />
            </div>
            <h2 className="text-base font-black text-slate-900">
              Complete Data Ownership
            </h2>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Your customer data and confidential trade formulas remain strictly yours. We support secure Indian cloud hosting as well as on-premise private server deployments with full encryption.
            </p>
          </div>
        </div>

        {/* Technical Stack Architecture Overview */}
        <div className="my-14 max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-900 text-white">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
              Engineering Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              Decoupled, Scalable &amp; High-Velocity
            </h2>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {brand} employs a modern decoupled architecture combining Next.js App Router for server-rendered speed and SEO, backed by robust Laravel REST APIs and asynchronous Python AI pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Frontend Layer</span>
              <span className="text-sm font-black text-cyan-300 block mt-1">Next.js App Router</span>
              <p className="text-[11px] text-slate-400 mt-1">TypeScript, Tailwind CSS, SSR/SSG/ISR with Core Web Vitals optimization.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Enterprise Backend</span>
              <span className="text-sm font-black text-teal-300 block mt-1">Laravel REST API</span>
              <p className="text-[11px] text-slate-400 mt-1">High-performance ORM, role-based security, robust business validation.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Intelligence Layer</span>
              <span className="text-sm font-black text-amber-300 block mt-1">Python + Gemini AI</span>
              <p className="text-[11px] text-slate-400 mt-1">LLM document extraction, automated customer quotes, deal probability scoring.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Database &amp; Queue</span>
              <span className="text-sm font-black text-rose-300 block mt-1">MySQL + Redis</span>
              <p className="text-[11px] text-slate-400 mt-1">ACID transactions, sub-millisecond job scheduling, audit logging.</p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="my-16 max-w-4xl mx-auto p-10 rounded-3xl bg-gradient-to-r from-cyan-600 to-teal-600 text-white text-center">
          <h2 className="text-2xl sm:text-3xl font-black">
            Ready to Experience the {brand} Difference?
          </h2>
          <p className="text-xs sm:text-sm text-cyan-50 mt-2 max-w-xl mx-auto">
            Book a consultation with our implementation engineers and see how we can eliminate your daily operational headaches.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full text-xs font-bold text-slate-900 bg-white hover:bg-cyan-50 shadow-lg transition-all flex items-center gap-2"
            >
              <span>Schedule Live Walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
