"use client";

import { useState, useEffect } from "react";
import {
  Factory,
  Stethoscope,
  Glasses,
  Plane,
  Briefcase,
  Users,
  Building2,
  CheckCircle2,
  Activity,
  Cpu,
  Clock,
  TrendingUp,
} from "lucide-react";
import { useBrand } from "@/components/BrandContext";

interface ShowcaseStep {
  title: string;
  badge: string;
  metric: string;
  detail: string;
  items: { label: string; status: string; progress: number }[];
}

const SHOWCASE_CONFIG: Record<
  string,
  {
    eyebrow: string;
    heading: string;
    accent: string;
    subtitle: string;
    steps: ShowcaseStep[];
  }
> = {
  "manufacturing-erp": {
    eyebrow: "INTERACTIVE FACTORY AUTOMATION",
    heading: "Live BOM Explosion & Shop-Floor Simulator",
    accent: "from-cyan-400 to-blue-400",
    subtitle: "Click any plant stage to inspect real-time Flowzen automation across stores, machines, and GST dispatch.",
    steps: [
      {
        title: "1. Multi-Level BOM & Shortage Check",
        badge: "AUTO MRP RUN",
        metric: "4.2x Faster",
        detail: "Raw material requirements explode across 5 sub-assembly levels in 0.4 seconds and auto-raise vendor PO indents.",
        items: [
          { label: "SS-304 Sheet (2mm) • Reserved", status: "100% Stock Ready", progress: 100 },
          { label: "CNC Bushings • Job-Work Outward", status: "78% Completed", progress: 78 },
          { label: "M12 Fasteners • Auto PO Triggered", status: "ETA 18 Hrs", progress: 65 },
        ],
      },
      {
        title: "2. Shop-Floor Machine & WIP Telemetry",
        badge: "OEE MONITOR",
        metric: "88.4% OEE",
        detail: "Supervisors see every operator punch, work center speed, and breakdown alert across Shift A, B, and C live.",
        items: [
          { label: "CNC Line #02 • Batch WO-4082", status: "Running (142 pcs/hr)", progress: 92 },
          { label: "Hydraulic Press #04 • Setup", status: "Active QC Pass", progress: 84 },
          { label: "Powder Coating • Baking Cycle", status: "Zero Rejects", progress: 98 },
        ],
      },
      {
        title: "3. Dispatch Desk & IRN E-Way Bill",
        badge: "GSTN PORTAL SYNC",
        metric: "1-Click IRN",
        detail: "Generate NIC E-Invoice QR codes, E-Way bills, Tally Prime vouchers, and customer WhatsApp LR updates together.",
        items: [
          { label: "IRN & QR Signing (GST Portal)", status: "Verified 0.8s", progress: 100 },
          { label: "E-Way Bill #EW-88291 Attached", status: "Transporter Synced", progress: 100 },
          { label: "WhatsApp LR + PDF Invoice Sent", status: "Delivered", progress: 100 },
        ],
      },
    ],
  },
  "healthcare-crm": {
    eyebrow: "INTERACTIVE CLINICAL FLOW",
    heading: "Live OPD Queue & Patient Recall Engine",
    accent: "from-emerald-400 to-teal-300",
    subtitle: "See how Flowzen eliminates reception crowding, slashes no-shows by 62%, and delivers lab reports on WhatsApp.",
    steps: [
      {
        title: "1. WhatsApp Appointment & Waitlist Bot",
        badge: "ZERO NO-SHOW",
        metric: "93% Show-Up",
        detail: "Automated 24h & 2h confirmations fill cancelled OPD slots automatically from the patient waiting list.",
        items: [
          { label: "24h Pre-Visit WhatsApp Confirmation", status: "Confirmed (89%)", progress: 89 },
          { label: "Auto Waitlist Slot Backfill", status: "14 Slots Saved", progress: 94 },
          { label: "Digital OPD Token TV Broadcast", status: "Cabin #3 Live", progress: 100 },
        ],
      },
      {
        title: "2. 3-Second ABDM Digital Consultation",
        badge: "ICD-10 EHR",
        metric: "2.8s Load",
        detail: "Doctors inspect lifetime patient vitals, allergies, and prior Rx templates with built-in drug safety checks.",
        items: [
          { label: "Lifetime UHID & Prior Rx History", status: "Loaded in 2.8s", progress: 100 },
          { label: "Drug-to-Drug Interaction Guard", status: "Safe Verified", progress: 100 },
          { label: "Signed PDF Rx Sent to Pharmacy", status: "Instant Cart", progress: 96 },
        ],
      },
      {
        title: "3. HL7 Lab Reports & Follow-Up Recall",
        badge: "AUTO REPORTS",
        metric: "+60% Recall",
        detail: "Lab analyzer values sync automatically into signed QR reports dispatched directly to patient WhatsApp.",
        items: [
          { label: "Mindray / Erba HL7 Result Sync", status: "Zero Typo", progress: 100 },
          { label: "WhatsApp Encrypted Report PDF", status: "Delivered", progress: 100 },
          { label: "90-Day Chronic Care Recall Nudge", status: "Scheduled", progress: 82 },
        ],
      },
    ],
  },
  "optical-crm": {
    eyebrow: "INTERACTIVE OPTICAL WORKFLOW",
    heading: "Rx Power Card to Lab Delivery Tracker",
    accent: "from-blue-400 to-cyan-300",
    subtitle: "Preview how retail opticians and multi-store chains run 15-second barcode checkout and zero-remake lens jobs.",
    steps: [
      {
        title: "1. Digital SPH / CYL / AXIS Rx Capture",
        badge: "OPTOMETRY CARD",
        metric: "0% Error",
        detail: "Standardized distance, near, prism, and PD measurements stored with side-by-side historical power changes.",
        items: [
          { label: "OD (Right) -2.25 / -0.75 x 180", status: "PD 31.5 Verified", progress: 100 },
          { label: "OS (Left) -2.00 / -0.50 x 175", status: "PD 31.5 Verified", progress: 100 },
          { label: "Previous Year Comparison Check", status: "+0.25 Delta Flag", progress: 85 },
        ],
      },
      {
        title: "2. Frame Barcode & External Lab Job Sheet",
        badge: "15-SEC POS",
        metric: "15s Checkout",
        detail: "Scan the frame barcode, select Essilor/Zeiss coating index, collect advance token, and route to fitting lab.",
        items: [
          { label: "Ray-Ban RB5154 Barcode Scan", status: "GST 12% Auto-Split", progress: 100 },
          { label: "Crizal Blue-Cut 1.67 Job Order", status: "Lab Fitting Stage", progress: 72 },
          { label: "Advance Token ₹2,500 Receipt", status: "Balance ₹4,200", progress: 60 },
        ],
      },
      {
        title: "3. Ready-for-Pickup & 12-Month Recall",
        badge: "+45% REPEAT",
        metric: "Auto Recall",
        detail: "Customers get instant WhatsApp pickup alerts and automated eye-checkup upgrade offers next year.",
        items: [
          { label: "Lab QC Passed & Pickup WhatsApp", status: "Sent + Map Pin", progress: 100 },
          { label: "Contact Lens Expiry Refill Bot", status: "7-Day Alert", progress: 88 },
          { label: "1-Year Power Check Anniversary", status: "45% Return Rate", progress: 79 },
        ],
      },
    ],
  },
  "travel-crm": {
    eyebrow: "INTERACTIVE TOUR OPERATIONS",
    heading: "3-Minute Itinerary & Margin Guard Simulator",
    accent: "from-amber-400 to-rose-400",
    subtitle: "Inspect how travel agencies turn Meta & Google inquiries into photo-rich quotes before competitors even reply.",
    steps: [
      {
        title: "1. Instant Meta Ad Capture & Template Pull",
        badge: "3-MIN PROPOSAL",
        metric: "3.5x Faster",
        detail: "Destination leads route to your specialist with 120+ pre-built hotel and sightseeing cards ready to drag-drop.",
        items: [
          { label: "Meta Lead: Bali 6N Honeymoon", status: "Captured 0.2s", progress: 100 },
          { label: "Ubud + Seminyak Day-Wise Blocks", status: "Loaded 45s", progress: 95 },
          { label: "Branded WhatsApp PDF Shared", status: "Under 3 Mins", progress: 100 },
        ],
      },
      {
        title: "2. Multi-Currency Supplier Margin Lock",
        badge: "FX COST GUARD",
        metric: "₹0 Leakage",
        detail: "Lock DMC, hotel, flight, and cab net costs in USD/EUR/THB with built-in markup floors before quoting.",
        items: [
          { label: "DMC Land Package (USD -> INR)", status: "Rate Locked", progress: 100 },
          { label: "Target Net Margin (18.5% Floor)", status: "Healthy Profit", progress: 90 },
          { label: "Quote View Alert Triggered", status: "Client Opened 2x", progress: 84 },
        ],
      },
      {
        title: "3. Visa Checklist, Milestones & Vouchers",
        badge: "DEPARTURE DESK",
        metric: "+28% Win Rate",
        detail: "Automated UPI payment links, passport upload portals, and 1-click branded hotel/cab trip vouchers.",
        items: [
          { label: "Token + 50% + Balance UPI Links", status: "100% Collected", progress: 100 },
          { label: "Passport & Insurance Upload", status: "Verified", progress: 100 },
          { label: "Hotel & Transfer PDF Vouchers", status: "WhatsApp Sent", progress: 100 },
        ],
      },
    ],
  },
  "corporate-sales-crm": {
    eyebrow: "INTERACTIVE REVENUE ENGINE",
    heading: "Live B2B Deal Pipeline & AI Call Intelligence",
    accent: "from-indigo-400 to-cyan-400",
    subtitle: "Explore how B2B sales pods capture high-intent inquiries, score call recordings, and eliminate deal slippage.",
    steps: [
      {
        title: "1. IndiaMART & Ad Webhook Routing",
        badge: "ZERO LEAKAGE",
        metric: "0.2s Sync",
        detail: "Duplicate-checked B2B inquiries route by territory, product line, and ticket size with 15-minute SLA timers.",
        items: [
          { label: "IndiaMART & LinkedIn Ingestion", status: "De-duplicated", progress: 100 },
          { label: "AI Lead Score (Intent + Budget)", status: "Score 92/100 Hot", progress: 92 },
          { label: "Role-Based Number Masking", status: "Data Protected", progress: 100 },
        ],
      },
      {
        title: "2. Cloud Telephony & AI Call Summary",
        badge: "AI CALL NOTES",
        metric: "100% Logged",
        detail: "1-click browser calling records audio, extracts buyer objections, and writes structured CRM follow-up tasks.",
        items: [
          { label: "Auto Call Recording + Transcript", status: "Synced to Deal", progress: 100 },
          { label: "Objection Detected: Delivery SLA", status: "AI Flagged", progress: 76 },
          { label: "Next Follow-Up Task Created", status: "Tomorrow 11 AM", progress: 90 },
        ],
      },
      {
        title: "3. Kanban Stage Velocity & Weighted BI",
        badge: "REVENUE FORECAST",
        metric: "31% Faster",
        detail: "Track negotiation velocity, automated discount approvals, GPS client visits, and quarterly weighted revenue.",
        items: [
          { label: "Proposal -> Negotiation Velocity", status: "9.4 Days Avg", progress: 85 },
          { label: "Stalled Deal Manager Escalation", status: "Auto Alerted", progress: 100 },
          { label: "Weighted Quarterly Revenue Forecast", status: "₹4.8 Cr Locked", progress: 89 },
        ],
      },
    ],
  },
  "hrms-payroll": {
    eyebrow: "INTERACTIVE WORKFORCE ENGINE",
    heading: "Biometric Sync to 30-Minute Statutory Payroll",
    accent: "from-rose-400 to-amber-300",
    subtitle: "Click across attendance, salary computation, and EPFO compliance to see how HR runs month-end stress-free.",
    steps: [
      {
        title: "1. Biometric + Geofenced Field Punches",
        badge: "LIVE ATTENDANCE",
        metric: "100% Synced",
        detail: "Essl, ZKTeco, and Hikvision devices sync continuously alongside GPS-locked mobile clock-ins for remote staff.",
        items: [
          { label: "Plant Essl Devices (Shift A/B/C)", status: "1,180 Punches Live", progress: 100 },
          { label: "Field Team GPS Radius Lock", status: "Zero Proxy Punch", progress: 98 },
          { label: "Overtime & Grace-Min Rule Run", status: "Auto Computed", progress: 94 },
        ],
      },
      {
        title: "2. 1-Click CTC, Loan EMI & Salary Run",
        badge: "28-MIN PAYROLL",
        metric: "95% Fewer Errors",
        detail: "Calculate basic, HRA, overtime, variable incentives, and staff loan deductions across salaried and wage rolls.",
        items: [
          { label: "CTC Allowances & Arrears Engine", status: "Verified 100%", progress: 100 },
          { label: "Staff Advance EMI Auto-Recovery", status: "32 Loans Synced", progress: 100 },
          { label: "HDFC / ICICI NEFT Bank Batch File", status: "Ready to Credit", progress: 100 },
        ],
      },
      {
        title: "3. EPFO ECR, ESIC & WhatsApp Payslips",
        badge: "ZERO PENALTY",
        metric: "100% Compliant",
        detail: "Generate govt-ready ECR & ESIC return files, Form 16 TDS proofs, and instant password-protected staff payslips.",
        items: [
          { label: "EPFO ECR & ESIC Challan Export", status: "Upload Ready", progress: 100 },
          { label: "State PT & Form 16 TDS Ledger", status: "Auto Deducted", progress: 100 },
          { label: "WhatsApp Payslip & ESS Portal", status: "1,420 Delivered", progress: 100 },
        ],
      },
    ],
  },
};

function renderSlugIcon(slug: string) {
  switch (slug) {
    case "manufacturing-erp":
      return <Factory className="w-5 h-5" />;
    case "healthcare-crm":
      return <Stethoscope className="w-5 h-5" />;
    case "optical-crm":
      return <Glasses className="w-5 h-5" />;
    case "travel-crm":
      return <Plane className="w-5 h-5" />;
    case "corporate-sales-crm":
      return <Briefcase className="w-5 h-5" />;
    case "hrms-payroll":
      return <Users className="w-5 h-5" />;
    default:
      return <Building2 className="w-5 h-5" />;
  }
}

export default function ProductInteractiveShowcase({
  productSlug,
  productName,
}: {
  productSlug: string;
  productName: string;
}) {
  const config = SHOWCASE_CONFIG[productSlug] || SHOWCASE_CONFIG["corporate-sales-crm"];
  const { brandName, t } = useBrand();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-rotation that pauses on user interaction
  useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % config.steps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, config.steps.length]);

  const activeStep = config.steps[activeIdx];

  return (
    <section
      className="py-20 bg-[#050B1C] text-white border-y border-slate-800/80 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute -top-24 right-1/4 w-[480px] h-[480px] bg-[#0FD4C0]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-xs font-bold text-[#0FD4C0] mb-3">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>{config.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {config.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">{t(config.subtitle)}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Stage Selectors */}
          <div className="lg:col-span-5 space-y-4">
            {config.steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPaused(true);
                  }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#0D1936] border-[#0FD4C0] shadow-[0_12px_35px_-10px_rgba(15,212,192,0.35)] scale-[1.01]"
                      : "bg-[#081024]/70 border-slate-800 hover:border-slate-700 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-900 text-[#0FD4C0] border border-slate-700">
                      {step.badge}
                    </span>
                    <span className="text-xs font-black text-emerald-400 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {step.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{step.detail}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Live Telemetry Panel */}
          <div className="lg:col-span-7">
            <div className="bg-[#091229] rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0FD4C0]/20 to-blue-500/20 border border-[#0FD4C0]/40 flex items-center justify-center text-[#0FD4C0]">
                    {renderSlugIcon(productSlug)}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400 uppercase">{productName}</div>
                    <div className="text-base sm:text-lg font-black text-white">{activeStep.title}</div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>LIVE EXECUTION</span>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {activeStep.items.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-[#050A18] border border-slate-800/90 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                      <span className="font-bold text-slate-200 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0FD4C0] shrink-0" />
                        {item.label}
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-400 shrink-0">
                        {item.status}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${config.accent} transition-all duration-700`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#0FD4C0]" />
                  {brandName} AI Neural Engine Active
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  Step {activeIdx + 1} of {config.steps.length} &bull; {isPaused ? "Interactive Lock" : "Auto-Cycling"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
