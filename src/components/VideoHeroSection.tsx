"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import HeroLeftAnimation from "./HeroLeftAnimation";
import { useBrand } from "@/components/BrandContext";
import {
  ArrowRight,
  CheckCircle2,
  Bot,
  Zap,
  Building,
  Factory,
  Stethoscope,
  Glasses,
  Plane,
  Briefcase,
  Users,
  Kanban,
  MessageSquare,
  Car,
  Building2,
  Smartphone,
  ShieldCheck,
  Target,
  HeartPulse,
} from "lucide-react";

// All Products matching the full Navbar Products dropdown
const AI_SHOWCASE_PRODUCTS = [
  {
    name: "Manufacturing ERP",
    category: "BOM, WIP & Shop Floor Control",
    icon: <Factory className="w-4 h-4 text-cyan-600" />,
    badgeColor: "#0284c7",
    href: "/products/manufacturing-erp",
  },
  {
    name: "Healthcare Clinic CRM",
    category: "OPD Queues & Digital EHR",
    icon: <Stethoscope className="w-4 h-4 text-teal-600" />,
    badgeColor: "#0d9488",
    href: "/products/healthcare-crm",
  },
  {
    name: "Real Estate CRM",
    category: "Property & Broker Network",
    icon: <Building className="w-4 h-4 text-indigo-600" />,
    badgeColor: "#4f46e5",
    href: "/products/real-estate-crm",
  },
  {
    name: "Optical Store POS & CRM",
    category: "Prescriptions & Frame Barcodes",
    icon: <Glasses className="w-4 h-4 text-blue-600" />,
    badgeColor: "#2563eb",
    href: "/products/optical-crm",
  },
  {
    name: "Travel & Tour CRM",
    category: "Day-wise Itineraries & Vouchers",
    icon: <Plane className="w-4 h-4 text-rose-500" />,
    badgeColor: "#f43f5e",
    href: "/products/travel-crm",
  },
  {
    name: "Corporate B2B Sales CRM",
    category: "Pipeline & High-Ticket Deals",
    icon: <Briefcase className="w-4 h-4 text-purple-600" />,
    badgeColor: "#7c3aed",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "HRMS & Payroll Suite",
    category: "Biometric Attendance & Tax Slips",
    icon: <Users className="w-4 h-4 text-rose-600" />,
    badgeColor: "#e11d48",
    href: "/pricing",
  },
  {
    name: "Kanban Sales Pipeline",
    category: "Visual Deals & Win Probability",
    icon: <Kanban className="w-4 h-4 text-indigo-500" />,
    badgeColor: "#6366f1",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "Omnichannel Inbox",
    category: "WhatsApp, Calls & Emails Together",
    icon: <MessageSquare className="w-4 h-4 text-emerald-600" />,
    badgeColor: "#059669",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "Workflow Automation",
    category: "Follow-ups That Run Themselves",
    icon: <Zap className="w-4 h-4 text-amber-500" />,
    badgeColor: "#d97706",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "AI Lead Intelligence",
    category: "Every Call Transcribed & Scored",
    icon: <Bot className="w-4 h-4 text-purple-600" />,
    badgeColor: "#9333ea",
    href: "/solutions/best-ai-crm-for-manufacturing",
  },
  {
    name: "Automotives & Ancillaries CRM",
    category: "Dealer Inquiries & Dispatch Tracking",
    icon: <Car className="w-4 h-4 text-amber-600" />,
    badgeColor: "#b45309",
    href: "/industries/manufacturing",
  },
  {
    name: "Field Sales & GPS CRM",
    category: "Teams on the Move with Geofencing",
    icon: <Smartphone className="w-4 h-4 text-cyan-600" />,
    badgeColor: "#0891b2",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "High-Volume Lead Ingestion",
    category: "Meta, Google Ads & Portal Webhooks",
    icon: <Target className="w-4 h-4 text-rose-500" />,
    badgeColor: "#ef4444",
    href: "/products/corporate-sales-crm",
  },
  {
    name: "SMB & Growing Business",
    category: "Affordable Pre-Configured Setup",
    icon: <Building2 className="w-4 h-4 text-slate-700" />,
    badgeColor: "#475569",
    href: "/pricing",
  },
  {
    name: "Enterprise On-Premise",
    category: "Private Server Deployment & NDA",
    icon: <ShieldCheck className="w-4 h-4 text-teal-600" />,
    badgeColor: "#0d9488",
    href: "/about",
  },
];

export default function VideoHeroSection() {
  const [productIdx, setProductIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter Animation Effect
  useEffect(() => {
    const currentProduct = AI_SHOWCASE_PRODUCTS[productIdx];
    const fullText = currentProduct.name;
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length + 1));
        }, 75);
      } else {
        // Full product name typed, pause for 2.2 seconds for reading
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, 35);
      } else {
        // Finished deleting, move to next product in dropdown list
        setIsDeleting(false);
        setProductIdx((prev) => (prev + 1) % AI_SHOWCASE_PRODUCTS.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, productIdx]);

  const activeProduct = AI_SHOWCASE_PRODUCTS[productIdx];
  const { brandName } = useBrand();

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#f0f3f8]">
      {/* Full-Bleed Looping 3D Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/flowzen-crm-executive-dashboard.png"
        className="absolute inset-0 w-full h-full object-cover object-right md:object-center pointer-events-none"
      >
        <source
          src="/videos/original-60094dd69348f7b365262dc9132ccee9.mp4"
          type="video/mp4"
        />
      </video>

      {/* Solid Opaque Mask on Left:
          100% solid #f0f3f8 from 0% to 44% so that the video's baked-in text is COMPLETELY hidden,
          with a smooth natural transition to the center and right 3D space */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #f0f3f8 0%, #f0f3f8 42%, rgba(240, 243, 248, 0.94) 50%, rgba(240, 243, 248, 0) 66%)",
        }}
      />

      {/* High-Tech Animated Background for Left Content (Perspective Grid, Rotating Gyroscope Rings, Scanning Laser, Neon Ambient Orbs) */}
      <HeroLeftAnimation />

      {/* Bottom gentle blend into next section (no top mask so hero flows cleanly behind header) */}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#e7e7e4] to-transparent pointer-events-none" />

      {/* Main Content Grid: Prominent Left Content + 3D Rotating AI Avatar with Hologram Hand Typewriter */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full pt-24 sm:pt-28 lg:pt-24 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Column: Prominent Content Side (6 Cols so Card Never Overlaps Text) */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-5 z-20 lg:pr-4">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider text-slate-800 neu-card border border-white/80 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10EBD5] shadow-[0_0_8px_#10EBD5] animate-pulse"></span>
              <span>India&apos;s #1 Multi-Industry CRM &amp; ERP Provider</span>
            </div>

            {/* Prominent & Bold Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-black text-slate-950 tracking-tight leading-[1.12]">
              Driving Business Growth
              <br />
              with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0252a5] via-[#0baaa0] to-[#10EBD5]">
                Custom CRM, ERP
              </span>
              <br />
              and AI-Powered Software
            </h1>

            {/* Clear & Informative Subtitle */}
            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-lg">
              Powering Manufacturing, Real Estate, Healthcare Clinics, Optical Retail,
              Travel Agencies, and Corporate Sales with AI pipelines, automated GST
              billing, and WhatsApp workflows on one connected platform.
            </p>

            {/* Key Value Points Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-800 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/80 shadow-xs border border-white">
                <CheckCircle2 className="w-4 h-4 text-[#0baaa0]" />
                <span>GST E-Invoicing</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/80 shadow-xs border border-white">
                <CheckCircle2 className="w-4 h-4 text-[#0baaa0]" />
                <span>WhatsApp CRM</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/80 shadow-xs border border-white">
                <CheckCircle2 className="w-4 h-4 text-[#0baaa0]" />
                <span>Multi-Industry AI</span>
              </div>
            </div>

            {/* Prominent Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact#demo-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#10EBD5] hover:bg-[#0fd4c0] text-slate-950 font-black text-sm shadow-[3px_3px_12px_rgba(16,235,213,0.5)] transition-all transform hover:scale-105 cursor-pointer"
              >
                <span>Book a Free Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#operating-suite"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl neu-pill text-slate-800 hover:text-slate-950 font-bold text-sm transition-all cursor-pointer"
              >
                <span>Explore Platform</span>
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Rotating & Floating AI Robot Avatar with Hologram Hand Display */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-center lg:items-end justify-center lg:pr-2 relative [perspective:1200px]">
            <div className="flex flex-col items-center">
              {/* The 3D Rotating & Hovering Robot Container (Card rotates synchronously with her hand!) */}
              <div className="relative animate-robot-3d flex flex-col items-center">
              
              {/* Soft Ambient Neon Cyan Aura */}
              <div className="absolute inset-0 -m-10 rounded-full bg-[#10EBD5]/30 blur-3xl animate-pulse-glow pointer-events-none" />

              {/* Holographic Typewriter Product Display Projecting From Her Open Palm */}
              <div className="absolute top-[28%] sm:top-[30%] -left-6 sm:-left-16 lg:-left-28 xl:-left-36 z-30 group block">
                <Link
                  href={activeProduct.href}
                  className="relative block bg-white/95 backdrop-blur-md px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl shadow-[0_14px_35px_rgba(2,82,165,0.28),0_0_24px_rgba(16,235,213,0.5)] border-2 border-[#10EBD5] min-w-[230px] sm:min-w-[270px] max-w-[280px] sm:max-w-[310px] transition-transform hover:scale-105 cursor-pointer"
                >
                  {/* Hologram Emitter Beacon Line to Palm */}
                  <div className="absolute -bottom-5 right-8 w-2 h-5 bg-gradient-to-b from-[#10EBD5]/90 to-transparent blur-[0.5px] pointer-events-none" />

                  {/* Top Tiny Hologram Label */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
                    <span className="flex items-center gap-2 text-[#078074]">
                      <span className="w-2 h-2 rounded-full bg-[#10EBD5] animate-ping" />
                      PRODUCT SHOWCASE
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {productIdx + 1}/{AI_SHOWCASE_PRODUCTS.length}
                    </span>
                  </div>

                  {/* Main Typed Product Name */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl neu-pill shrink-0 bg-slate-50">
                      <div className="w-6 h-6 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6">
                        {activeProduct.icon}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-black text-slate-950 flex items-center leading-tight">
                        <span>{displayedText}</span>
                        <span className="inline-block w-[2px] h-5 bg-[#0baaa0] ml-1 animate-pulse" />
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1 leading-snug">
                        {activeProduct.category}
                      </div>
                    </div>
                  </div>

                  {/* Subtle Explore Hint */}
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#078074]">
                    <span>1-Click Live Setup</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore &rarr;
                    </span>
                  </div>
                </Link>

                {/* Holographic Glowing Pulse Ray at Palm */}
                <div className="absolute top-[calc(100%+16px)] right-7 w-3.5 h-3.5 rounded-full bg-[#10EBD5] blur-[1px] animate-ping pointer-events-none" />
              </div>

              {/* Transparent 3D AI Robot Avatar */}
              <div className="relative w-[260px] sm:w-[310px] lg:w-[340px] xl:w-[385px] h-[360px] sm:h-[420px] lg:h-[450px] xl:h-[500px]">
                <Image
                  src="/images/flowzen-ai-avatar.png"
                  alt={`${brandName} AI Intelligent Operating Robot Assistant`}
                  fill
                  priority
                  className="object-contain object-bottom drop-shadow-[0_25px_35px_rgba(2,82,165,0.28)]"
                />
              </div>

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-1 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-[4px_4px_14px_#cbd5e1,-2px_-2px_8px_#ffffff] border border-white/90 flex items-center gap-2 text-[10px] font-black text-slate-800 z-20 whitespace-nowrap">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span>99.8% Process Automation</span>
              </div>
            </div>

            {/* Ground Shadow Pulse (expands/contracts as robot turns & floats) */}
            <div className="w-40 sm:w-48 h-5 bg-slate-900/20 rounded-full blur-md mt-2 animate-shadow-pulse pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
