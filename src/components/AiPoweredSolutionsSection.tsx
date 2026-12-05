"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useBrand } from "@/components/BrandContext";
import {
  BarChart3,
  Bot,
  Cloud,
  ShieldCheck,
  Users,
  Settings,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface AiNode {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  position: string;
  glowColor: string;
}

const AI_NODES: AiNode[] = [
  {
    id: "analytics",
    title: "DATA & ANALYTICS",
    subtitle: "Real-time BI & Predictive Forecasting",
    icon: BarChart3,
    position: "top-left",
    glowColor: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "agents",
    title: "AI AGENTS & AUTOMATION",
    subtitle: "Autonomous Lead & Task Execution",
    icon: Bot,
    position: "top-right",
    glowColor: "from-cyan-500/20 to-teal-500/20",
  },
  {
    id: "cloud",
    title: "CLOUD & MODERNIZATION",
    subtitle: "Hybrid Cloud with 99.9% Uptime",
    icon: Cloud,
    position: "mid-right",
    glowColor: "from-indigo-500/20 to-blue-500/20",
  },
  {
    id: "security",
    title: "SECURITY & COMPLIANCE",
    subtitle: "ABDM, GST Vault & Role Zero-Trust",
    icon: ShieldCheck,
    position: "bottom-right",
    glowColor: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "cx",
    title: "CUSTOMER EXPERIENCE",
    subtitle: "WhatsApp Native Omnichannel Desk",
    icon: Users,
    position: "bottom-center",
    glowColor: "from-sky-500/20 to-blue-500/20",
  },
  {
    id: "integration",
    title: "INTEGRATION & WORKFLOWS",
    subtitle: "Tally, IndiaMART & Meta Webhooks",
    icon: Settings,
    position: "mid-left",
    glowColor: "from-blue-600/20 to-indigo-600/20",
  },
];

export default function AiPoweredSolutionsSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const { brandName } = useBrand();

  return (
    <section className="py-20 lg:py-28 bg-[#040817] text-white relative overflow-hidden border-t border-b border-slate-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Metrics */}
          <div className="lg:col-span-6 space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase text-blue-400 bg-blue-950/70 border border-blue-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              WHY {brandName.toUpperCase()}
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-[#0FD4C0] bg-clip-text text-transparent">
                AI-Powered Solutions
              </span>
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
              We build AI systems that work inside your actual environment, cutting manual
              work, reducing operating costs, and giving your team an edge that gets stronger
              over time.
            </p>

            {/* 4-Item Metrics Card */}
            <div className="bg-[#091126]/90 border border-slate-800/90 rounded-2xl p-5 sm:p-6 backdrop-blur-md shadow-2xl">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
                <div className="pt-2 sm:pt-0 sm:px-3 text-left">
                  <div className="text-2xl sm:text-3xl font-black text-blue-400 tracking-tight">
                    60%
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    COST REDUCTION
                  </div>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-3 text-left">
                  <div className="text-2xl sm:text-3xl font-black text-cyan-400 tracking-tight">
                    10x
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    FASTER PROCESSING
                  </div>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-3 text-left">
                  <div className="text-2xl sm:text-3xl font-black text-blue-400 tracking-tight">
                    24/7
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    AUTONOMOUS OPS
                  </div>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-3 text-left">
                  <div className="text-2xl sm:text-3xl font-black text-[#0FD4C0] tracking-tight">
                    99.9%
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    UPTIME SLA
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <div>
              <Link
                href="#demo-section"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-sm shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(37,99,235,0.6)] transition-all duration-200 group"
              >
                <span>Explore AI Services</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: 3D AI Brain & Interactive Circuit Matrix */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/3] sm:aspect-square max-w-[540px] mx-auto flex items-center justify-center">
              {/* Optional 4K Rendered Graphic Backdrop */}
              {!imageError && (
                <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none opacity-85 mix-blend-screen">
                  <Image
                    src="/images/ai-powered-solutions-3d.png"
                    alt="AI Powered Solutions 3D Architecture"
                    fill
                    className="object-contain"
                    onError={() => setImageError(true)}
                    priority
                  />
                </div>
              )}

              {/* Glowing Neural Wave Rings */}
              <div className="absolute w-72 h-72 rounded-full border border-blue-500/20 animate-ping opacity-20 pointer-events-none" />
              <div className="absolute w-80 h-80 rounded-full border border-cyan-500/20 pointer-events-none" />

              {/* Central Glowing AI Microchip Card */}
              <div className="relative z-20 w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-b from-blue-900/90 to-[#0A1633]/95 border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(15,212,192,0.4)] flex flex-col items-center justify-center p-3 backdrop-blur-md group cursor-pointer">
                {/* Microchip pins around border */}
                <div className="absolute -top-1.5 flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                </div>
                <div className="absolute -bottom-1.5 flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                  <span className="w-1.5 h-1.5 rounded-xs bg-cyan-400" />
                </div>

                {/* 3D Brain Icon / Symbol */}
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center mb-1">
                  <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
                </div>

                <div className="text-2xl sm:text-3xl font-black text-white tracking-widest bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
                  AI
                </div>
                <div className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest mt-0.5">
                  CORE ENGINE
                </div>
              </div>

              {/* 6 Circuit Nodes Orbiting */}
              {/* 1. Top Left: Data & Analytics */}
              <div
                onMouseEnter={() => setActiveNode("analytics")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute top-2 left-0 sm:left-4 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "analytics"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-cyan-400">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      DATA &amp; ANALYTICS
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      Real-time BI &amp; Forecast
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Top Right: AI Agents & Automation */}
              <div
                onMouseEnter={() => setActiveNode("agents")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute top-2 right-0 sm:right-4 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "agents"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      AI AGENTS &amp; AUTO
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      Autonomous Ops
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Mid Right: Cloud & Modernization */}
              <div
                onMouseEnter={() => setActiveNode("cloud")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute top-1/2 -translate-y-1/2 right-0 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "cloud"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Cloud className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      CLOUD MODERNIZATION
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      99.9% Hybrid SLA
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Bottom Right: Security & Compliance */}
              <div
                onMouseEnter={() => setActiveNode("security")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute bottom-3 right-0 sm:right-4 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "security"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      SECURITY &amp; COMPLIANCE
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      ABDM &amp; GST Vault
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Bottom Center: Customer Experience */}
              <div
                onMouseEnter={() => setActiveNode("cx")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "cx"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      CUSTOMER EXPERIENCE
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      Omnichannel WhatsApp
                    </div>
                  </div>
                </div>
              </div>

              {/* 6. Mid Left: Integration & Workflows */}
              <div
                onMouseEnter={() => setActiveNode("integration")}
                onMouseLeave={() => setActiveNode(null)}
                className={`absolute top-1/2 -translate-y-1/2 left-0 z-20 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeNode === "integration"
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                    : "bg-[#091228]/85 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white tracking-wide">
                      INTEGRATION &amp; WORKFLOWS
                    </div>
                    <div className="text-[9px] text-slate-400 hidden sm:block">
                      Tally &amp; Ad Webhooks
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated SVG Optical Circuit Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 500 500"
                fill="none"
              >
                {/* Circuit Line to Top-Left */}
                <path
                  d="M190 200 L120 150 L80 120"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className={activeNode === "analytics" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
                {/* Circuit Line to Top-Right */}
                <path
                  d="M310 200 L380 150 L420 120"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className={activeNode === "agents" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
                {/* Circuit Line to Mid-Right */}
                <path
                  d="M330 250 L420 250"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  className={activeNode === "cloud" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
                {/* Circuit Line to Bottom-Right */}
                <path
                  d="M310 300 L380 360 L420 380"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className={activeNode === "security" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
                {/* Circuit Line to Bottom-Center */}
                <path
                  d="M250 330 L250 410"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  className={activeNode === "cx" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
                {/* Circuit Line to Mid-Left */}
                <path
                  d="M170 250 L80 250"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  className={activeNode === "integration" ? "stroke-cyan-300 stroke-[3]" : "opacity-40"}
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
