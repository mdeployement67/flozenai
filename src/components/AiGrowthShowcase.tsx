import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Crown,
  Eye,
  Factory,
  HeartPulse,
  Plane,
  Sparkles,
} from "lucide-react";
import AiSpiralInfographic from "./AiSpiralInfographic";

interface RibbonProductCard {
  id: string;
  isFlagship?: boolean;
  name: string;
  shortTag: string;
  tagline: string;
  desc: string;
  bottomBadge: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  ribbonGradient: string;
  foldColor: string;
  accentText: string;
  dotColor: string;
  capabilities: string[];
}

const SUITE_PRODUCTS: RibbonProductCard[] = [
  {
    id: "real-estate",
    isFlagship: true,
    name: "Real Estate CRM",
    shortTag: "REAL ESTATE",
    tagline: "99acres Webhooks, Live Tower Inventory & CP Hub",
    desc: "Capture portal leads in sub-0.2s, send 1-tap WhatsApp floor plans, lock flat units for 48 hrs, and protect buyer data with number masking.",
    bottomBadge: "Flagship Property Suite",
    href: "/products/real-estate-crm",
    icon: Building2,
    ribbonGradient: "from-[#17a3eb] via-[#0c89cf] to-[#086ea8]",
    foldColor: "#054b75",
    accentText: "text-[#097ec0]",
    dotColor: "bg-[#0e93dc]",
    capabilities: [
      "99acres, Magicbricks & Meta routing",
      "Multi-tower unit & token hold grid",
      "CP brokerage & RERA demand ledger",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing ERP",
    shortTag: "ERP SUITE",
    tagline: "Multi-level BOM, Job Work & GST e-Invoicing",
    desc: "Synchronize raw material procurement, multi-stage shop-floor routing, subcontractor job-work challans, and zero-error GST e-Way bills.",
    bottomBadge: "Industrial & Production",
    href: "/products/manufacturing-erp",
    icon: Factory,
    ribbonGradient: "from-[#35a641] via-[#278c32] to-[#1b6d24]",
    foldColor: "#114717",
    accentText: "text-[#22822d]",
    dotColor: "bg-[#2c9638]",
    capabilities: [
      "Multi-level BOM & MRP batch costing",
      "Real-time job-work challan tracking",
      "Automated GST e-Invoice & dispatch",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare EHR & CRM",
    shortTag: "HEALTHCARE",
    tagline: "Zero-Wait OPD Queues & WhatsApp Rx",
    desc: "Manage patient appointments, live OPD slot tokens, tablet EMR charting, lab dispatches, and automated repeat-visit recall campaigns.",
    bottomBadge: "Clinics & Hospitals",
    href: "/products/healthcare-crm",
    icon: HeartPulse,
    ribbonGradient: "from-[#fb9724] via-[#eb7c0e] to-[#cb6404]",
    foldColor: "#8f4402",
    accentText: "text-[#d46b06]",
    dotColor: "bg-[#ef8212]",
    capabilities: [
      "Smart OPD queue & slot tokening",
      "1-tap WhatsApp digital prescriptions",
      "ABDM records & pathology recall AI",
    ],
  },
  {
    id: "corporate-sales",
    name: "Corporate & Field Sales CRM",
    shortTag: "B2B SALES",
    tagline: "Kanban Pipeline, Cloud Calling & GPS Visits",
    desc: "Eliminate missed follow-ups with visual deal stages, 1-click masked cloud call recording, and verified GPS field sales check-ins.",
    bottomBadge: "Enterprise Revenue",
    href: "/products/corporate-sales-crm",
    icon: Briefcase,
    ribbonGradient: "from-[#f67872] via-[#e75851] to-[#c73c36]",
    foldColor: "#8a241f",
    accentText: "text-[#cf433d]",
    dotColor: "bg-[#eb625c]",
    capabilities: [
      "Visual Kanban & stage velocity BI",
      "Masked cloud telephony call logs",
      "Offline GPS check-in & beat plans",
    ],
  },
  {
    id: "optical",
    name: "Optical Retail & Lab POS",
    shortTag: "OPTICAL POS",
    tagline: "Rx SPH/CYL Cards, Barcodes & Lab Alerts",
    desc: "Record spectacle power prescriptions, print frame barcode tags, track outward lens lab grinding jobs, and trigger ready WhatsApp alerts.",
    bottomBadge: "Eyewear & Retail Chains",
    href: "/products/optical-crm",
    icon: Eye,
    ribbonGradient: "from-[#c276d2] via-[#a958ba] to-[#873b98]",
    foldColor: "#5c2469",
    accentText: "text-[#9543a7]",
    dotColor: "bg-[#b060c1]",
    capabilities: [
      "Precision SPH / CYL / Axis Rx cards",
      "Frame barcode & multi-store stock",
      "Automated lens-ready SMS/WhatsApp",
    ],
  },
  {
    id: "travel",
    name: "Travel Operating OS",
    shortTag: "TRAVEL OS",
    tagline: "3-Min Visual Quotes & Margin Protection",
    desc: "Design shareable day-wise itinerary quotes fast, lock supplier hotel and flight profit margins, and send instant booking voucher links.",
    bottomBadge: "DMCs & Tour Agencies",
    href: "/products/travel-crm",
    icon: Plane,
    ribbonGradient: "from-[#7c87ee] via-[#606bd6] to-[#4650b5]",
    foldColor: "#2c347d",
    accentText: "text-[#515cc4]",
    dotColor: "bg-[#6873de]",
    capabilities: [
      "Day-wise visual tour proposals",
      "Hotel & flight vendor margin lock",
      "Automated payment & voucher links",
    ],
  },
];

export default function AiGrowthShowcase() {
  return (
    <section
      id="products-showcase"
      className="relative bg-[#e7e7e4] text-slate-950 py-20 sm:py-24 overflow-hidden border-y border-slate-300/70"
    >
      {/* Soft Silver-Pearl Studio Backdrop Behind Ribbon Leaf Cards */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 35%, rgba(255,255,255,0.8), transparent 76%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Clean Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill border border-[#d4af37]/60 text-[11px] font-black uppercase tracking-[0.16em] text-slate-800 shadow-[0_2px_10px_rgba(212,175,55,0.14)]">
            <Sparkles className="w-3.5 h-3.5 text-[#b8860b]" />
            <span>Flagship Software Ecosystem</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight text-slate-950 leading-[1.08]">
            Products Built to{" "}
            <span className="bg-gradient-to-r from-[#0aa898] via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Power Every Industry.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Leading with our flagship Real Estate CRM — explore purpose-engineered software modules built for Indian speed, WhatsApp workflows, and zero data leakage.
          </p>
        </div>

        {/* ================================================================ */}
        {/* 3x2 PAPER-FOLD BOOKMARK RIBBON LEAF PRODUCT CARDS (ZERO NUMBERS)  */}
        {/* Real Estate CRM First Top-Left                                   */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {SUITE_PRODUCTS.map((product) => {
            const IconComp = product.icon;
            return (
              <Link
                key={product.id}
                href={product.href}
                className="group relative block transition-transform duration-300 hover:-translate-y-2 focus:outline-none"
              >
                {/* 3D Top & Bottom Wrapped Ribbon Fold Shadow Triangles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-[54px] sm:left-[60px] z-10 w-0 h-0 border-r-[6px] border-r-transparent"
                  style={{ borderBottom: `8px solid ${product.foldColor}` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-[54px] sm:left-[60px] z-10 w-0 h-0 border-r-[6px] border-r-transparent"
                  style={{ borderTop: `8px solid ${product.foldColor}` }}
                />

                {/* Vertical Wrapped 3D Colored Ribbon (Crisp Upright Icon + Sleek Satin Accent, Zero Sideways Text) */}
                <div
                  className={`pointer-events-none absolute -top-2 -bottom-2 left-3.5 sm:left-4 z-20 w-10 sm:w-11 bg-gradient-to-b ${product.ribbonGradient} rounded-xs shadow-[4px_6px_14px_rgba(15,23,42,0.22)] border-r border-[#f3d97d]/45 group-hover:border-[#f3d97d]/90 transition-colors flex flex-col items-center justify-between py-4 px-1`}
                >
                  <div className="w-8 h-8 rounded-xl bg-white/25 backdrop-blur-xs border border-[#f5dc86]/50 group-hover:border-[#f7e18b] flex items-center justify-center text-white shadow-xs group-hover:scale-110 transition-all">
                    <IconComp className="w-4 h-4 stroke-[2.2]" />
                  </div>

                  <div className="w-px flex-1 my-4 bg-gradient-to-b from-[#f3d97d]/60 via-white/25 to-[#f3d97d]/50" />

                  <span className="w-1.5 h-1.5 rounded-full bg-[#fef0c7] shadow-[0_0_6px_rgba(243,217,125,0.8)]" />
                </div>

                {/* Outer Sculpted Leaf-Curved 3D Paper Card with Luxury Gold Border & Hover Glow */}
                <div
                  style={{
                    borderTopRightRadius: "88px 50%",
                    borderBottomRightRadius: "88px 50%",
                  }}
                  className={`relative z-10 h-full rounded-l-md overflow-hidden border-[1.5px] transition-all duration-300 flex flex-col ${
                    product.isFlagship
                      ? "border-[#d4af37]/80 ring-1 ring-inset ring-[#f5dc86]/75 shadow-[0_22px_45px_-12px_rgba(212,175,55,0.28),0_10px_24px_-10px_rgba(15,23,42,0.16)] group-hover:border-[#d4af37] group-hover:ring-[#f7e18b] group-hover:shadow-[0_28px_58px_-12px_rgba(212,175,55,0.42),0_0_26px_-4px_rgba(212,175,55,0.3)]"
                      : "border-[#d4af37]/50 ring-1 ring-inset ring-[#f3d97d]/45 shadow-[0_18px_38px_-10px_rgba(184,134,11,0.15),0_4px_12px_rgba(15,23,42,0.08)] group-hover:border-[#d4af37] group-hover:ring-[#f7e18b]/85 group-hover:shadow-[0_28px_56px_-12px_rgba(212,175,55,0.34),0_0_22px_-4px_rgba(212,175,55,0.24),0_10px_24px_-10px_rgba(15,23,42,0.16)]"
                  }`}
                >
                  {/* Subtle Metallic Gold Shimmer Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-[#d4af37]/10 via-[#f8e7a0]/14 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  {/* Upper Folded Paper Band (Horizontal Readable Badge, Title & Tagline) */}
                  <div className="bg-gradient-to-b from-white to-[#f1f3f5] pl-[72px] sm:pl-[76px] pr-10 sm:pr-12 pt-4 pb-3.5 border-b-2 border-[#d4af37]/30 group-hover:border-[#d4af37]/65 transition-colors shadow-[0_3px_6px_rgba(15,23,42,0.05)] relative">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-[19px] font-black text-slate-950 tracking-tight group-hover:text-slate-900 leading-tight">
                        {product.name}
                      </h3>
                      {product.isFlagship ? (
                        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#fff8e1] to-[#fef0c7] border border-[#d4af37]/75 text-[9px] font-black uppercase tracking-wider text-[#8a6508] shadow-2xs">
                          <Crown className="w-2.5 h-2.5 fill-current text-[#c59b27]" />
                          <span>Flagship</span>
                        </span>
                      ) : (
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-slate-200/75 group-hover:bg-[#fff8e1] group-hover:text-[#8a6508] border border-transparent group-hover:border-[#d4af37]/50 transition-colors text-[9px] font-extrabold uppercase tracking-wider text-slate-700">
                          {product.shortTag}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[11.5px] sm:text-xs font-extrabold mt-0.5 leading-snug ${product.accentText}`}
                    >
                      {product.tagline}
                    </p>
                  </div>

                  {/* Lower Paper Body (Description, Highlights & Footer Stamp) */}
                  <div className="flex-1 bg-gradient-to-br from-[#fbfcfd] via-[#f5f6f8] to-[#ebedf0] pl-[72px] sm:pl-[76px] pr-11 sm:pr-14 pt-4 pb-5 flex flex-col justify-between">
                    <div>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {product.desc}
                      </p>

                      {/* Clean 3-Point Capability List */}
                      <div className="mt-3.5 space-y-1.5">
                        {product.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="flex items-start gap-2 text-[11.5px] font-semibold text-slate-800"
                          >
                            <span
                              className={`w-4 h-4 rounded-full ${product.dotColor} text-white flex items-center justify-center shrink-0 mt-0.5`}
                            >
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span className="leading-snug">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Circular Stamp & Explore Cue (Matching Card Reference Bottom) */}
                    <div className="mt-5 pt-3 border-t border-[#d4af37]/30 group-hover:border-[#d4af37]/60 transition-colors flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full border-2 border-[#d4af37]/50 group-hover:border-[#d4af37] group-hover:bg-[#fffbeb] group-hover:text-[#9a7209] transition-colors bg-white flex items-center justify-center text-slate-700 shrink-0 shadow-xs">
                          <IconComp className="w-4 h-4 stroke-[1.8]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-800 truncate">
                            {product.bottomBadge}
                          </div>
                          <div
                            className={`text-[11px] font-black flex items-center gap-1 ${product.accentText}`}
                          >
                            <span>Explore Module</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* BUILT-IN AI SPIRAL INFOGRAPHIC ("AI built in. Not bolted on.")   */}
        {/* ================================================================ */}
        <AiSpiralInfographic />
      </div>
    </section>
  );
}
