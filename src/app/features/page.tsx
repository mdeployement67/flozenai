import { Metadata } from "next";
import { Sparkles, Compass } from "lucide-react";
import DemoForm from "@/components/DemoForm";
import OmnichannelAndVoiceShowcase from "@/components/OmnichannelAndVoiceShowcase";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const title = `${brand} Features & Roadmap | Omnichannel Lead API, Cloud Telephony & AI WhatsApp`;
  const description = `Explore ${brand}'s direct lead ingestion from Meta, Google & IndiaMART, 1-click cloud telephony with call recording, 24/7 AI WhatsApp bot, and our engineering roadmap.`;
  return {
    title,
    description,
    alternates: {
      canonical: "/features",
    },
    openGraph: {
      title,
      description,
      url: "/features",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function FeaturesPage() {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return (
    <div className="min-h-screen bg-[#f0f3f8]">
      
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-[#f0f3f8] border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill border border-[#0FD4C0]/40 text-xs font-bold text-slate-900 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#0FD4C0]" />
            <span>Enterprise Feature Suite &amp; Future Roadmap</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Everything Built To <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700">Accelerate Growth</span> & Cut Manual Work
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From instant 0.2s direct lead capture and built-in voice calling to autonomous WhatsApp sales bots — explore what is live in production today and what our engineering team is rolling out next.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href="#lead-api"
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white font-bold text-xs rounded-xl shadow-md shadow-cyan-600/20 transition"
            >
              Omnichannel Lead Hub &darr;
            </a>
            <a
              href="#cloud-telephony"
              className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs rounded-xl shadow-2xs transition"
            >
              Cloud Telephony &darr;
            </a>
            <a
              href="#whatsapp-bot"
              className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs rounded-xl shadow-2xs transition"
            >
              AI WhatsApp Bot &darr;
            </a>
            <a
              href="#roadmap"
              className="px-6 py-3 bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-200 font-bold text-xs rounded-xl transition"
            >
              Built vs. Coming Soon Roadmap &darr;
            </a>
          </div>
        </div>
      </section>

      {/* Main Omnichannel & Telephony Showcase Component */}
      <OmnichannelAndVoiceShowcase />

      {/* SECTION 4: THE BUILT VS. FUTURE ROADMAP (INTERACTIVE MATRIX) */}
      <section id="roadmap" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-bold text-cyan-800 mb-3 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-cyan-600" />
              <span>Transparent Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {brand} Product Roadmap
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              We believe in total transparency. Here is a clear breakdown of what is live in production today, what is rolling out this month, and what our engineers are shipping next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Live in Production */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase">
                    🟢 Production Live
                  </span>
                  <span className="text-xs text-slate-500 font-mono">v4.2 Active</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Built & Ready Today</h3>
                <p className="text-xs text-slate-600">Core architecture powering 500+ Indian enterprises right now.</p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-4 border-t border-slate-200">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Multi-Stage Visual Pipeline Kanban
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Direct Webhook & Form Lead Capture
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Two-Way WhatsApp Cloud API Messaging
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Industry Pre-sets (Manufacturing, Optical, etc.)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> GST Invoicing, Quotes & E-Way Bills
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Role-based Team Security & Audit Logs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✔</span> Daily Telecaller Performance Analytics
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: Active Rollout (Current Month) */}
            <div className="p-8 rounded-3xl bg-cyan-50/50 border-2 border-cyan-500 shadow-xl shadow-cyan-500/10 flex flex-col justify-between relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan-600 text-white text-[11px] font-extrabold uppercase shadow-2xs">
                Current Deployment
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between pt-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-[11px] font-extrabold uppercase">
                    🟡 Active Rollout
                  </span>
                  <span className="text-xs text-cyan-800 font-mono font-bold">Q4 2026</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Releasing This Month</h3>
                <p className="text-xs text-slate-600">Enterprise features being enabled for all clients in stages.</p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-4 border-t border-cyan-200">
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> 1-Click Cloud Telephony Integration (Exotel/Twilio)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> Automatic Cloud Call Recording & Audio Player
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> Native IndiaMART & JustDial Lead Sync Connectors
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> Real-Time Hindi & English Voice-to-CRM Transcription
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> AI WhatsApp Conversational Bot with Catalog Delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-700 font-bold">✦</span> Predictive Lead Intent Score (1-100)
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 3: Upcoming Innovations (Next Quarter) */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold uppercase">
                    🔵 Next Quarter
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Q1 2027</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Upcoming Innovations</h3>
                <p className="text-xs text-slate-600">Next-gen autonomous AI tools in active research & development.</p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-4 border-t border-slate-200">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">»</span> Autonomous AI Voice Calling Agent (Human-like phone followups)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">»</span> Native iOS & Android Mobile Apps with Offline Sync
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">»</span> Multi-Currency & Global Cross-Border Invoicing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">»</span> AI Video Meeting Summarizer (Zoom & Google Meet)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">»</span> Low-Code Custom Workflow Designer
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Form */}
      <section id="demo" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <DemoForm
            title="Experience Direct Lead APIs & Cloud Telephony Live"
            subtitle="Schedule a 30-minute tailored session with our solution architect to test real-time lead capture and voice calling."
            productPreselect="corporate-sales-crm"
          />
        </div>
      </section>

    </div>
  );
}
