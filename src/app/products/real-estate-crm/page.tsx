import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Building,
  PhoneCall,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Calendar,
  Layers,
  Users,
  Compass,
  FileText,
  DollarSign,
  Cpu,
  BarChart3,
  PlugZap,
  Check,
  X,
  Clock,
  Radio,
  Sliders,
  Bell,
  Kanban,
  Mail,
  Phone,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ChaosHubBoard from "@/components/ChaosHubBoard";
import ConnectedModulesBoard from "@/components/ConnectedModulesBoard";
import HomeConsultationSection from "@/components/HomeConsultationSection";
import HomeFaqSection from "@/components/HomeFaqSection";
import OmnichannelAndVoiceShowcase from "@/components/OmnichannelAndVoiceShowcase";
import RealEstateSalesCycle from "@/components/RealEstateSalesCycle";
import SmartScrollProducts from "@/components/SmartScrollProducts";
import { FaqSchema, SoftwareAppSchema } from "@/components/SchemaMarkup";
import { INDUSTRIES, PRODUCTS } from "@/lib/seo-data";
import { readSiteContent } from "@/lib/content-store";
import { applyBrandDeep, getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const title = `${brand} Real Estate CRM | India's Leading Property & Developer CRM`;
  const description =
    "One connected AI real estate CRM from lead to possession. 10 connected modules: Marketing Automation, Pre-sales, Inventory, Channel Partners, WhatsApp CRM, and Post-sales.";
  return {
    title,
    description,
    alternates: {
      canonical: "/products/real-estate-crm",
    },
    openGraph: {
      title,
      description,
      url: "/products/real-estate-crm",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    keywords: [
      "Real Estate CRM India",
      "Sell Do Alternative",
      "Builder Developer CRM Software",
      "99acres MagicBricks Lead Integration",
      "Real Estate Inventory Management",
      "Channel Partner Portal",
      "Property Site Visit Tracking",
    ],
  };
}

const MODULES_LIST = [
  {
    id: "marketing",
    title: "Marketing Automation",
    badge: "OMNICHANNEL INGRESS",
    desc: "From portals (99acres, Magicbricks, Housing) and ads to walk-ins, every lead lands in one place — scored, segmented, and ready for your team to act.",
    iconName: "Sparkles",
    points: ["Sub-0.2s direct webhook capture", "UTM campaign ROI tracking", "Zero duplicate lead leakage"],
  },
  {
    id: "sales",
    title: "Sales & Pre-Sales",
    badge: "PIPELINE VELOCITY",
    desc: "Give your pre-sales and sales teams everything to convert: smart routing, site-visit management, call-centre tools, and productivity dashboards.",
    iconName: "PhoneCall",
    points: ["1-click cloud telephony dialing", "Automated call audio recording", "Telecaller daily benchmark curves"],
  },
  {
    id: "inventory",
    title: "Inventory & Negotiations",
    badge: "MULTI-TOWER MATRIX",
    desc: "Manage projects, towers, and units with real-time availability, dynamic cost sheets, and approval-driven discount negotiations.",
    iconName: "Building",
    points: ["Live unit availability grid", "48-hour temporary token lock", "Dynamic payment milestone sheets"],
  },
  {
    id: "channel-partners",
    title: "Channel Partners (CP Hub)",
    badge: "BROKER NETWORK",
    desc: "Onboard CPs, give them inventory access, track their leads transparently, and disburse brokerage commission ledgers without disputes.",
    iconName: "Users",
    points: ["Dedicated CP mobile app portal", "Client anti-stealing protection", "Transparent brokerage payout ledger"],
  },
  {
    id: "post-sales",
    title: "Post-Sales & Collections",
    badge: "FINANCE & DEMAND",
    desc: "Manage bookings, raise demand letters, track customer ledgers and receipts, and keep every RERA document in strict audit order.",
    iconName: "DollarSign",
    points: ["Automated construction-linked demands", "Online payment link generation", "Interest calculation on delayed dues"],
  },
  {
    id: "cx-hub",
    title: "Customer Experience Hub",
    badge: "BUYER SELF-SERVICE",
    desc: "Give your property buyers a branded self-serve portal for documents, payment schedules, live construction updates, and service tickets.",
    iconName: "ShieldCheck",
    points: ["Digital allotment letters & receipts", "Live photo/video site milestones", "Helpdesk ticketing with SLA"],
  },
  {
    id: "communication",
    title: "Communication Hub",
    badge: "WHATSAPP & VOICE",
    desc: "Reach leads on their channel of choice — cloud calling, official WhatsApp Business API, email, and SMS — with everything logged automatically.",
    iconName: "MessageSquare",
    points: ["1-tap brochure WhatsApp dispatch", "Virtual number caller masking", "Multi-agent shared team inbox"],
  },
  {
    id: "ai",
    title: "Flowzen AI & Intelligence",
    badge: "NEURAL DEAL SCORING",
    desc: "AI scores lead intent, runs autonomous WhatsApp agents, analyzes phone recordings for buying signals, and recommends the next best action.",
    iconName: "Cpu",
    points: ["Intent & budget scoring models", "Automated call audio transcription", "Smart deal closure probability"],
  },
  {
    id: "analytics",
    title: "Reporting & Real Estate Analytics",
    badge: "EXECUTIVE BI",
    desc: "Real-time dashboards for sales velocity, lead funnels, site visit conversion, and marketing cost-per-booking — for every level of leadership.",
    iconName: "BarChart3",
    points: ["Site visit to booking ratio", "Project-wise revenue projections", "Weekly automated CEO WhatsApp digest"],
  },
  {
    id: "integrations",
    title: "Native Integrations",
    badge: "CONNECTED ECOSYSTEM",
    desc: "Property portals (99acres, Magicbricks), telephony providers, ad platforms (Meta, Google), and ERP/banking — plugs into what you already use.",
    iconName: "PlugZap",
    points: ["Official Meta Ads webhook sync", "Tally & ERP accounting export", "Virtual PBX & telephony connectors"],
  },
];

const COMPARISON_ROWS = [
  {
    capability: "Portal Ingress (99acres / Magicbricks)",
    excel: "Manual copy-paste from emails (4-8 hr delay)",
    generic: "Paid custom Zapier integration (Breaks frequently)",
    flowzen: "Built-in sub-0.2s direct webhook & auto-routing",
    win: true,
  },
  {
    capability: "WhatsApp 1-Tap Property Dispatch",
    excel: "Save phone number manually on phone first",
    generic: "Expensive third-party add-ons & manual templates",
    flowzen: "1-tap PDF brochure dispatch without saving numbers",
    win: true,
  },
  {
    capability: "Anti-Leakage Data Masking",
    excel: "Zero protection (agents download Excel sheets)",
    generic: "Enterprise tier only ($100+/user/month)",
    flowzen: "Role-based masking, virtual numbers & audit logs",
    win: true,
  },
  {
    capability: "Site Visit Coordination",
    excel: "Untracked phone calls & lost feedback",
    generic: "Generic calendar meetings without GPS proof",
    flowzen: "GPS check-in, WhatsApp pin & voice note visit logs",
    win: true,
  },
  {
    capability: "Multi-Tower Inventory & Unit Hold",
    excel: "Double bookings & outdated whiteboards",
    generic: "Requires complex custom coding or separate ERP",
    flowzen: "Interactive unit matrix with 48-hr token locks",
    win: true,
  },
  {
    capability: "Channel Partner Commission Ledgers",
    excel: "Messy dispute-prone manual Excel trackers",
    generic: "No native CP access or broker hierarchy",
    flowzen: "Dedicated CP app portal with transparent payout ledger",
    win: true,
  },
  {
    capability: "Pricing & Scalability",
    excel: "Free upfront (Hidden costs in lost deals)",
    generic: "₹2,500 – ₹5,000 / user / month + add-on fees",
    flowzen: "Predictable, transparent Indian enterprise tier",
    win: true,
  },
];

const WORKFLOW_CARDS = [
  {
    title: "Lead Management & Ingress",
    desc: "Sub-0.2s webhook capture from 99acres, Magicbricks, Housing, and Meta Ads with instant anti-leakage agent routing.",
    icon: Sparkles,
  },
  {
    title: "Real Estate WhatsApp CRM",
    desc: "1-tap chat and digital brochure dispatch without saving phone numbers. Official Meta Cloud API integration.",
    icon: MessageSquare,
  },
  {
    title: "Property Inventory & Unit Locks",
    desc: "Live multi-tower unit matrices, 48-hour temporary locks with token slips, and double-booking prevention.",
    icon: Building,
  },
  {
    title: "Site Visit & Show-Flat Tracking",
    desc: "Automated WhatsApp location pins, field agent GPS attendance check-in, and voice note visit logs.",
    icon: MapPin,
  },
  {
    title: "For Brokers & Channel Partners",
    desc: "Mobile call logging, instant developer collateral sharing, split commission ledgers, and dedicated CP portal.",
    icon: Users,
  },
  {
    title: "For Builders & Developers",
    desc: "Multi-project telecaller distribution, mandate sales force access, RERA communication compliance logs.",
    icon: ShieldCheck,
  },
];

export default async function RealEstateCrmPage() {
  const baseUrl = getBaseUrl();
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const realEstateProduct = applyBrandDeep(
    PRODUCTS.find((p) => p.slug === "real-estate-crm"),
    settings
  );
  const realEstateIndustry = applyBrandDeep(
    INDUSTRIES.find((i) => i.slug === "real-estate"),
    settings
  );
  const realEstateFaqs = [...(realEstateProduct?.faqs || [])];
  if (realEstateIndustry?.faqs) {
    const existingQ = new Set(realEstateFaqs.map((f) => f.q.toLowerCase()));
    for (const indFaq of realEstateIndustry.faqs) {
      if (!existingQ.has(indFaq.q.toLowerCase())) {
        realEstateFaqs.push(indFaq);
      }
    }
  }
  const brandedComparison = applyBrandDeep(COMPARISON_ROWS, settings);

  return (
    <div className="min-h-screen bg-[#040816] text-white selection:bg-[#0FD4C0] selection:text-slate-950">
      <SoftwareAppSchema
        name={`${brand} Real Estate CRM`}
        category="Real Estate Software"
        priceStarting="₹18,999/month"
        url={`${baseUrl}/products/real-estate-crm`}
        description="One connected real estate CRM from lead to possession. 10 connected modules: Marketing Automation, Pre-sales, Inventory, Channel Partners, WhatsApp CRM, and Post-sales."
      />
      {realEstateFaqs.length > 0 && <FaqSchema faqs={realEstateFaqs} />}

      {/* 1. HERO SECTION: "India's leading real estate CRM" (Light Neumorphic Theme) */}
      <section className="relative pt-24 sm:pt-28 pb-16 md:pb-24 overflow-hidden bg-[#e7e7e4] text-slate-900 border-b border-slate-300/60">
        {/* Ambient Soft Glows */}
        <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-emerald-400/15 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { name: "Products", url: "/products" },
                { name: "Real Estate CRM", url: "/products/real-estate-crm" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill border border-[#0FD4C0]/40 text-xs font-bold text-teal-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>REAL ESTATE CRM &bull; PURPOSE-BUILT FOR INDIA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.12]">
                India&apos;s leading{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-[#0aa898] bg-clip-text text-transparent">
                  real estate CRM
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                One unified real estate CRM from lead to possession — marketing, pre-sales, inventory,
                channel partners, omnichannel communication, and post-sales, powered by {brand} AI.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#demo-form"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-[#0FD4C0] hover:from-emerald-400 hover:to-[#0bd4c0] text-slate-950 font-black text-sm shadow-[0_12px_28px_-6px_rgba(15,212,192,0.45)] transition-all flex items-center gap-2 group"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  href="/pricing"
                  className="px-6 py-4 rounded-xl neu-card hover:scale-[1.02] border border-white text-sm font-bold text-slate-800 transition-all"
                >
                  See Pricing
                </Link>
              </div>

              {/* Social Proof Stats */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-950">0.2s</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">Portal Ingestion</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-600">100%</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">Calls Recorded</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-teal-700">48-Hr</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">Unit Lock Slips</div>
                </div>
              </div>
            </div>

            {/* Right: Light Neumorphic Lifecycle Stepper Mockup */}
            <div className="lg:col-span-6">
              <div className="neu-card-lg bg-white/90 rounded-3xl border border-white p-5 sm:p-7 backdrop-blur-md">
                {/* Window Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-[11px] text-slate-500">app.flowzen.in/real-estate</span>
                  </div>
                  <span className="text-[10px] font-bold bg-cyan-50 text-teal-700 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                    LIVE RE OVERVIEW
                  </span>
                </div>

                <div className="mt-5 space-y-6">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-950">The full lifecycle, one record</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Lead to registry — zero handover data loss</p>
                  </div>

                  {/* 5-Stage Stepper Grid */}
                  <div className="grid grid-cols-5 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Marketing</div>
                      <div className="text-xs font-black text-slate-950 mt-1">14,420</div>
                      <div className="text-[9px] text-emerald-600 font-bold">100% Top</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Pre-Sales</div>
                      <div className="text-xs font-black text-slate-950 mt-1">6,150</div>
                      <div className="text-[9px] text-cyan-700 font-bold">42% Qual</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Sales</div>
                      <div className="text-xs font-black text-slate-950 mt-1">2,100</div>
                      <div className="text-[9px] text-blue-600 font-bold">Visits</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Inventory</div>
                      <div className="text-xs font-black text-slate-950 mt-1">412</div>
                      <div className="text-[9px] text-amber-600 font-bold">Units Live</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Post-Sales</div>
                      <div className="text-xs font-black text-slate-950 mt-1">311</div>
                      <div className="text-[9px] text-emerald-600 font-bold">Booked</div>
                    </div>
                  </div>

                  {/* Funnel Dropoff & Features Included */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Stage Conversion Drop-Off
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between text-slate-700">
                          <span>Lead &rarr; Contacted</span>
                          <span className="font-bold text-emerald-600">82%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full w-[82%]" />
                        </div>

                        <div className="flex justify-between text-slate-700 pt-1">
                          <span>Contacted &rarr; Site Visit</span>
                          <span className="font-bold text-cyan-700">34%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-cyan-600 h-full w-[34%]" />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-1.5 text-xs text-slate-700">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Everything Hangs Off The Lead
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span>Calls &amp; Audio Recordings</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>WhatsApp Thread &amp; Collateral</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>Cost Sheet, Token &amp; Unit Hold</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        <span>Demand Letters &amp; RERA Ledger</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE CHAOS WE REPLACE (Tactile 3D Connected Architectural Hub) */}
      <ChaosHubBoard
        eyebrow="THE CHAOS WE REPLACE"
        headlineLines={["Too many leads.", "Too many tools."]}
        headlineAccent="Too much to manage."
        description="Property inquiries come from everywhere. Follow-ups get missed. Site visits are hard to coordinate. Inventory updates create confusion. Your sales team deserves better."
        fixSummary="Flowzen unifies every portal, call, WhatsApp message, and unit inventory into one automated timeline with sub-0.2s anti-leakage routing."
        teamTitle="Sales & Telecalling Team"
        teamSubtitle="Drowning in disconnected sheets & apps"
        teamAlert="67% Leads Missed First 15 Mins"
        alerts={[
          {
            source: "Meta / IG Lead",
            title: "+91 98765 43210",
            subtitle: "Looking for 3BHK in Sector 150",
          },
          {
            source: "99acres Property Portal",
            title: "₹1.8 Cr Villa Ingestion",
            subtitle: "Ready for weekend site visit",
          },
          {
            source: "WhatsApp Inquiry",
            title: "Can you send floor plan?",
            subtitle: "Waiting for response • 42m ago",
          },
          {
            source: "MagicBricks Lead",
            title: "Commercial Office Space",
            subtitle: "Budget 4-6 Cr • Call back",
          },
        ]}
        stickyNote="DIFFERENT SOURCES · SAME PROBLEM"
      />

      {/* 2B. 5-STEP REAL ESTATE SALES LIFECYCLE (Radial Clay Infographic + Interactive Details) */}
      <RealEstateSalesCycle />

      {/* 3. THE 10 CONNECTED MODULES (Tactile 3D Connected Architectural Board) */}
      <ConnectedModulesBoard
        badgeText="EVERY MODULE YOUR TEAM NEEDS"
        headlinePrimary="Ten Connected Modules. One AI-Native Platform."
        headlineEmphasis="Zero Silos."
        motto="EVERY MODULE MATTERS. TOGETHER, THEY ELIMINATE SILOS."
        subtitle="Everything in real estate connects back to the buyer and the inventory unit. No duplicate entry. No fragmented spreadsheets."
        modules={MODULES_LIST}
        ctaHref="#demo-form"
      />

      {/* 4. PURPOSE-BUILT FOR INDIAN PROPERTY WORKFLOWS (Image 2 Reference Style - Light Theme) */}
      <section className="py-24 bg-[#F8FAF9] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-slate-900 tracking-tight">
              Purpose-Built for Indian Property Workflows
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Every workflow is engineered around how Indian brokers, channel partners, and builders actually close deals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_CARDS.map((w, idx) => {
              const IconComp = w.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-emerald-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-5px_rgba(16,185,129,0.15)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {w.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{w.desc}</p>
                  </div>
                  <a
                    href="#demo-form"
                    className="mt-6 pt-3 text-xs font-bold text-emerald-600 hover:text-emerald-800 flex items-center gap-1.5 transition-colors border-t border-slate-100"
                  >
                    <span>Explore workflow</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BUILT FOR A BIGGER TOMORROW (Image 3 Reference Style) */}
      <section className="py-24 bg-[#030611] relative overflow-hidden border-b border-slate-800">
        {/* City Light Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 via-slate-950 to-blue-950/30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-xs font-bold text-emerald-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>BUILT FOR A BIGGER TOMORROW</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Real estate moves fast. <br />
            <span className="italic bg-gradient-to-r from-emerald-400 via-teal-300 to-[#0FD4C0] bg-clip-text text-transparent">
              So do we.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            We're building the most practical, mobile-first CRM for Indian real estate teams — with
            powerful features, a simple experience, and a deep understanding of your world.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demo-form"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-[#0FD4C0] text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all"
            >
              Be part of the journey &rarr;
            </a>
          </div>

          {/* Floating Skyline Tags */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-12 text-xs font-mono font-bold text-slate-400 uppercase">
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">SMART CITIES</span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">INFRASTRUCTURE</span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">LAND &bull; PLOTS &bull; TOWERS</span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">RERA COMPLIANT</span>
          </div>
        </div>
      </section>

      {/* 6. COMPARISON TABLE: Spreadsheets vs Generic CRMs vs Flowzen (Image 4 Reference Style - Crisp Light Theme) */}
      <section className="py-24 bg-[#F8FAF9] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-slate-900 tracking-tight">
              Spreadsheets vs Generic CRMs vs {brand}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              See why property sales teams transition to vertical-first mobile software.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    <th className="p-5 sm:p-6 font-semibold">CAPABILITY</th>
                    <th className="p-5 sm:p-6 text-slate-700">EXCEL / GOOGLE SHEETS</th>
                    <th className="p-5 sm:p-6 text-slate-700">GENERIC CRMS (HUBSPOT / ZOHO)</th>
                    <th className="p-5 sm:p-6 text-emerald-800 bg-emerald-50/70 border-l border-emerald-100 font-extrabold">
                      {brand.toUpperCase()} REAL ESTATE CRM
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {brandedComparison.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-5 sm:p-6 font-bold text-slate-900 whitespace-nowrap sm:whitespace-normal">
                        {row.capability}
                      </td>
                      <td className="p-5 sm:p-6 text-slate-600">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                            <X className="w-3.5 h-3.5 text-rose-500" />
                          </div>
                          <span>{row.excel}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 text-slate-600">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                          </div>
                          <span>{row.generic}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 bg-emerald-50/40 border-l border-emerald-100 text-emerald-950 font-semibold">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          </div>
                          <span>{row.flowzen}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CORE TELEPHONY & OMNICHANNEL SHOWCASE */}
      <div id="features-showcase" className="bg-[#e7e7e4] text-slate-900">
        <OmnichannelAndVoiceShowcase />
      </div>

      {/* 7B. REGIONAL & GLOBAL LOCATION COVERAGE */}
      <section className="py-16 bg-white text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-700 block">
              Pan-India &amp; Global Deployments
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Best Real Estate CRM by City &amp; Country
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore dedicated regional deployments with RERA/VAT compliance and instant portal webhooks:
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                { label: "Real Estate CRM in Noida", slug: "best-real-estate-crm-in-noida" },
                { label: "Real Estate CRM in Delhi", slug: "best-real-estate-crm-in-delhi" },
                { label: "Real Estate CRM in Delhi NCR", slug: "best-real-estate-crm-in-delhi-ncr" },
                { label: "Real Estate CRM in Gurgaon", slug: "best-real-estate-crm-in-gurgaon" },
                { label: "Real Estate CRM in Mumbai", slug: "best-real-estate-crm-in-mumbai" },
                { label: "Real Estate CRM in Bangalore", slug: "best-real-estate-crm-in-bangalore" },
                { label: "Real Estate CRM in Pune", slug: "best-real-estate-crm-in-pune" },
                { label: "Real Estate CRM in Hyderabad", slug: "best-real-estate-crm-in-hyderabad" },
                { label: "Real Estate CRM in India", slug: "best-real-estate-crm-in-india" },
                { label: "Real Estate CRM in USA", slug: "best-real-estate-crm-in-usa" },
                { label: "Real Estate CRM in Dubai", slug: "best-real-estate-crm-in-dubai" },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/solutions/${item.slug}`}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7C. HOMEPAGE 4-CARD PRODUCT SHOWCASE CAROUSEL */}
      <SmartScrollProducts />

      {/* 8. DEMO & CONSULTATION SECTION (Homepage Tailored Walkthrough + DemoForm) */}
      <HomeConsultationSection
        sectionId="demo-form"
        headline="See How Flowzen Fits Your Real Estate Agency or Project Team"
        subheadline="In this 30-minute focused consultation, our real estate solution architect will showcase:"
        prototypeText="See your actual 99acres/Magicbricks webhooks, live tower unit grid, and WhatsApp floor plans running in real-time."
        migrationText="How we safely migrate your existing broker sheets, Excel leads, and buyer payment ledgers."
        roiText="Clear breakdown of missed-call recovery, CP attribution accuracy, and site-visit conversion gains."
        productPreselect="real-estate-crm"
        industryPreselect="real-estate"
        formTitle="Book Your Real Estate Walkthrough"
        formSubtitle="Fill in your builder or channel partner details and our domain specialist will connect with you."
      />

      {/* 9. FREQUENTLY ASKED QUESTIONS (Homepage Neumorphic FAQ Design) */}
      <HomeFaqSection
        faqs={realEstateFaqs}
        subtitle="Everything developers, builders, and channel partners ask about Real Estate CRM."
      />
    </div>
  );
}
