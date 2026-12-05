"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  FileSignature,
  Inbox,
  MessageSquare,
  PhoneCall,
} from "lucide-react";

interface SalesCycleStep {
  stepNumber: string;
  shortTitle: string;
  fullTitle: string;
  petalLine: string;
  subtitle: string;
  description: string;
  whatsappHighlight: string;
  actions: string[];
  rimColor: string;
  badgeBg: string;
  pillText: string;
  borderTint: string;
  icon: React.ComponentType<{ className?: string }>;
  // Percentage overlay position centered over the SVG petal belly
  labelPos: { x: string; y: string };
}

const REAL_ESTATE_SALES_STEPS: SalesCycleStep[] = [
  {
    stepNumber: "01",
    shortTitle: "LEAD CAPTURE",
    fullTitle: "Multi-Source Lead Ingestion",
    petalLine: "Portals, Ads & Walk-ins",
    subtitle: "Step 01 • Instant Omnichannel Capture",
    description:
      "Leads automatically flow in sub-0.2s from 99acres, Magicbricks, Housing, Meta/Google Ads, website forms, CP referrals, and walk-in QR kiosks — deduplicated and assigned instantly via smart round-robin.",
    whatsappHighlight:
      "Auto-triggers an instant WhatsApp welcome note with project video & location pin within 3 seconds of inquiry.",
    actions: [
      "Zero manual Excel CSV downloads from property portals",
      "Instant source & budget tagging (2BHK, 3BHK, Villa, Commercial)",
      "Anti-leakage number masking before agent assignment",
    ],
    rimColor: "#ee5d67",
    badgeBg: "bg-[#ee5d67]",
    pillText: "text-[#c43a44] bg-[#ee5d67]/10 border-[#ee5d67]/30",
    borderTint: "border-[#ee5d67]/45",
    icon: Inbox,
    labelPos: { x: "50%", y: "21.5%" },
  },
  {
    stepNumber: "02",
    shortTitle: "FOLLOW-UPS",
    fullTitle: "Calling & WhatsApp Nurture",
    petalLine: "Calls, Alerts & Brochures",
    subtitle: "Step 02 • Rapid Pre-Sales Qualification",
    description:
      "Telecallers dial leads with 1-click masked cloud telephony. Every call recording, disposition note, and next follow-up reminder is logged automatically alongside 1-tap WhatsApp floor plans.",
    whatsappHighlight:
      "Send interactive PDF brochures, payment plans, and sample flat reels over WhatsApp without saving numbers.",
    actions: [
      "Auto-reminder popups so zero hot buyers wait past 15 mins",
      "Cloud call recordings & AI buyer-intent scoring",
      "Missed-call & unread WhatsApp SLA escalations to managers",
    ],
    rimColor: "#f3a338",
    badgeBg: "bg-[#f3a338]",
    pillText: "text-[#b86d0b] bg-[#f3a338]/12 border-[#f3a338]/35",
    borderTint: "border-[#f3a338]/45",
    icon: PhoneCall,
    labelPos: { x: "77%", y: "41%" },
  },
  {
    stepNumber: "03",
    shortTitle: "SITE VISIT",
    fullTitle: "Meetings & Property Showcase",
    petalLine: "GPS Visits & Unit Tour",
    subtitle: "Step 03 • Scheduled Meetings & Live Tower Tour",
    description:
      "Fix site-visit appointments with automated WhatsApp Google Map pins and morning reminders. At the site, sales managers check in via GPS and show live multi-tower flat availability on tablet.",
    whatsappHighlight:
      "Automated calendar invite, gate pass QR, and Google Maps route pin sent directly on buyer WhatsApp.",
    actions: [
      "Fix meeting slots cleanly with client & CP attendance sync",
      "Live Tower / Floor / Facing / Vaastu availability view",
      "Post-visit voice notes & instant unit shortlist summary",
    ],
    rimColor: "#75b83f",
    badgeBg: "bg-[#75b83f]",
    pillText: "text-[#4c8221] bg-[#75b83f]/12 border-[#75b83f]/35",
    borderTint: "border-[#75b83f]/45",
    icon: CalendarCheck2,
    labelPos: { x: "66.8%", y: "72.8%" },
  },
  {
    stepNumber: "04",
    shortTitle: "NEGOTIATION",
    fullTitle: "Cost Sheet & Token Lock",
    petalLine: "Quotes, Approvals & Hold",
    subtitle: "Step 04 • Dynamic Costing & Inventory Lock",
    description:
      "Generate itemized cost sheets (PLC, floor rise, parking, GST & stamp duty) in 10 seconds, route discount requests for director approval, and place a 48-hour temporary token lock on the chosen unit.",
    whatsappHighlight:
      "Share clean itemized PDF cost sheets & 48-hour unit hold confirmation on WhatsApp for quick family decision.",
    actions: [
      "Zero calculation mistakes across dynamic payment milestones",
      "Instant management approval workflow for price exceptions",
      "Real-time double-booking prevention across direct & CP teams",
    ],
    rimColor: "#4677aa",
    badgeBg: "bg-[#4677aa]",
    pillText: "text-[#2c547d] bg-[#4677aa]/12 border-[#4677aa]/35",
    borderTint: "border-[#4677aa]/45",
    icon: FileSignature,
    labelPos: { x: "33.2%", y: "72.8%" },
  },
  {
    stepNumber: "05",
    shortTitle: "DEAL CLOSED",
    fullTitle: "Booking, Demands & RERA",
    petalLine: "Receipts & WhatsApp Sync",
    subtitle: "Step 05 • Closure, Collections & Possession",
    description:
      "Convert token hold into confirmed unit allotment. Automate construction-linked demand letters, track online payment receipts, reconcile CP brokerage payouts, and maintain audit-ready RERA docs.",
    whatsappHighlight:
      "Instant WhatsApp booking confirmation, digital allotment letter, payment receipt & construction stage photos.",
    actions: [
      "Automated milestone demand notes & overdue interest logs",
      "Buyer self-service portal for receipts, NOCs & agreements",
      "Transparent Channel Partner brokerage disbursement ledger",
    ],
    rimColor: "#33c7cf",
    badgeBg: "bg-[#33c7cf]",
    pillText: "text-[#148a91] bg-[#33c7cf]/12 border-[#33c7cf]/35",
    borderTint: "border-[#33c7cf]/45",
    icon: Building2,
    labelPos: { x: "23%", y: "41%" },
  },
];

// Canonical 3D clay petal shape centered on (340, 340) pointing up-left with zero collision across 72° rotations
const CANONICAL_PETAL_PATH =
  "M 152 150 C 208 88, 282 56, 356 58 C 402 60, 434 78, 444 108 C 452 142, 424 198, 384 238 A 112 112 0 0 0 288 240 C 242 222, 198 190, 152 150 Z";

export default function RealEstateSalesCycle() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStep = REAL_ESTATE_SALES_STEPS[activeIdx];
  const ActiveIcon = activeStep.icon;

  return (
    <section className="relative py-20 sm:py-24 bg-[#ededeb] text-slate-950 border-b border-[#d9d7d0] overflow-hidden">
      {/* Subtle studio softbox lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 28% 50%, rgba(255,255,255,0.88), transparent), radial-gradient(ellipse 55% 50% at 80% 50%, rgba(15,212,192,0.06), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-[11px] font-black uppercase tracking-[0.16em] text-slate-700">
            <span className="w-2 h-2 rounded-full bg-[#ee5d67]" />
            <span>5-Stage Real Estate Sales Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.1]">
            From Multi-Source Lead{" "}
            <span className="bg-gradient-to-r from-[#0aa898] via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              to Closed Deal &amp; Receipts.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Explore every stage of the Real Estate CRM sales workflow — from multi-portal lead capture, cloud calling &amp; WhatsApp follow-ups to scheduled site visits, token holds, and closed RERA bookings.
          </p>
        </div>

        {/* Main Split Layout: Left 5-Petal 3D Clay Radial Infographic + Right Live Step Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Interactive 5-Step Sculpted Radial Infographic (sm+) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="hidden sm:block relative w-full max-w-[540px] aspect-square select-none">
              <svg
                viewBox="0 0 680 680"
                className="w-full h-full overflow-visible"
                aria-label="5-Step Real Estate CRM Sales Lifecycle"
              >
                <defs>
                  <filter id="clayShadow" x="-18%" y="-18%" width="136%" height="136%">
                    <feDropShadow
                      dx="0"
                      dy="12"
                      stdDeviation="12"
                      floodColor="#0f172a"
                      floodOpacity="0.16"
                    />
                  </filter>
                  <filter id="activeClayShadow" x="-22%" y="-22%" width="144%" height="144%">
                    <feDropShadow
                      dx="0"
                      dy="16"
                      stdDeviation="15"
                      floodColor="#0f172a"
                      floodOpacity="0.24"
                    />
                  </filter>
                </defs>

                {/* 5 Sculpted 3D Rim Petals Rotated Clockwise Around (340, 340) */}
                {REAL_ESTATE_SALES_STEPS.map((step, idx) => {
                  const angle = idx * 72;
                  const isActive = activeIdx === idx;
                  return (
                    <g
                      key={step.stepNumber}
                      transform={`rotate(${angle} 340 340)`}
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className="cursor-pointer transition-opacity duration-300"
                      filter={isActive ? "url(#activeClayShadow)" : "url(#clayShadow)"}
                    >
                      {/* Outer 3D colored rim */}
                      <path
                        d={CANONICAL_PETAL_PATH}
                        fill="#faf9f7"
                        stroke={step.rimColor}
                        strokeWidth={isActive ? 16 : 13}
                        strokeLinejoin="round"
                      />
                      {/* Glossy subtle inner rim sheen */}
                      <path
                        d={CANONICAL_PETAL_PATH}
                        fill="none"
                        stroke="rgba(255,255,255,0.75)"
                        strokeWidth={2.5}
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}

                {/* Center Elevated Hub Circle with Vibrant Magenta Rim */}
                <g filter="url(#clayShadow)">
                  <circle
                    cx="340"
                    cy="340"
                    r="88"
                    fill="#fbfbfa"
                    stroke="#e54d92"
                    strokeWidth="12"
                  />
                  <circle
                    cx="340"
                    cy="340"
                    r="82"
                    fill="none"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth="2"
                  />
                </g>
              </svg>

              {/* Crisp HTML Labels Centered Inside Each Petal Belly */}
              {REAL_ESTATE_SALES_STEPS.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    style={{ left: step.labelPos.x, top: step.labelPos.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-[118px] text-center flex flex-col items-center focus:outline-none transition-transform duration-300 cursor-pointer ${
                      isActive ? "scale-105" : "hover:scale-105"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full ${step.badgeBg} text-white flex items-center justify-center shadow-sm mb-1.5`}
                    >
                      <IconComp className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="text-[10.5px] font-black tracking-wide uppercase text-slate-900 leading-tight">
                      {step.shortTitle}
                    </div>
                    <div className="text-[9.5px] font-medium text-slate-500 leading-tight mt-0.5 line-clamp-2">
                      {step.petalLine}
                    </div>
                  </button>
                );
              })}

              {/* Center Circle Interactive Hub Content */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 text-center pointer-events-none">
                <div className="text-lg font-black tracking-tight text-[#f09d38] leading-none">
                  5 STEPS
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-800 mt-1">
                  SALES ENGINE
                </div>
                <div className="flex items-center justify-center gap-1.5 mt-2.5 pointer-events-auto">
                  {REAL_ESTATE_SALES_STEPS.map((s, i) => (
                    <button
                      key={s.stepNumber}
                      type="button"
                      aria-label={`Select ${s.fullTitle}`}
                      onClick={() => setActiveIdx(i)}
                      style={{ backgroundColor: s.rimColor }}
                      className={`rounded-full transition-all cursor-pointer ${
                        activeIdx === i
                          ? "w-3.5 h-2.5 ring-2 ring-slate-900/20"
                          : "w-2.5 h-2.5 opacity-75 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Step Switcher Cards (< sm screens) */}
            <div className="grid grid-cols-1 gap-3 w-full sm:hidden">
              {REAL_ESTATE_SALES_STEPS.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{ borderLeftColor: step.rimColor }}
                    className={`text-left p-4 rounded-2xl bg-[#fbfaf8] border-l-4 border border-slate-200 flex items-center gap-3.5 shadow-sm transition-all ${
                      isActive ? "ring-2 ring-[#0FD4C0]/50 shadow-md" : ""
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full ${step.badgeBg} text-white flex items-center justify-center shrink-0`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                        Step {step.stepNumber}
                      </div>
                      <div className="text-sm font-black text-slate-950">
                        {step.fullTitle}
                      </div>
                      <div className="text-xs text-slate-600">{step.petalLine}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Deep-Dive Stage Card & Quick 5-Step Tabs */}
          <div className="lg:col-span-6 space-y-5">
            {/* Step Quick Selector Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {REAL_ESTATE_SALES_STEPS.map((step, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer border ${
                      isActive
                        ? "bg-slate-950 text-white border-slate-950 shadow-md"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span
                      className="inline-block w-2 h-2 rounded-full mr-2"
                      style={{ backgroundColor: step.rimColor }}
                    />
                    <span>{step.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Sculpted Card */}
            <div
              className={`rounded-3xl bg-[#fbfaf8] border-2 ${activeStep.borderTint} p-6 sm:p-8 shadow-[0_22px_44px_-14px_rgba(15,23,42,0.14),0_6px_0_0_#dad8d0] transition-all duration-300`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${activeStep.badgeBg} text-white flex items-center justify-center shadow-md shrink-0`}
                  >
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span
                      className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${activeStep.pillText}`}
                    >
                      {activeStep.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 mt-1">
                      {activeStep.fullTitle}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {activeStep.description}
              </p>

              {/* WhatsApp Automation Highlight Strip */}
              <div className="mt-5 p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
                    WhatsApp &amp; Instant Automation
                  </div>
                  <p className="text-xs font-semibold text-emerald-950 mt-0.5 leading-snug">
                    {activeStep.whatsappHighlight}
                  </p>
                </div>
              </div>

              {/* Operational CRM Bullet List */}
              <div className="mt-5 pt-4 border-t border-slate-200/80 space-y-2.5">
                {activeStep.actions.map((action) => (
                  <div
                    key={action}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0aa898] shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Step {activeStep.stepNumber} of 05 • Click ring petals to switch
                </span>
                <a
                  href="#demo-form"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-[#0aa898] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>See This Workflow Live</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
