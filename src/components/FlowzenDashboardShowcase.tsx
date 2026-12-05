"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useBrand } from "@/components/BrandContext";
import {
  LineChart,
  TableProperties,
  TrendingUp,
  Maximize2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface DashboardView {
  id: string;
  tabLabel: string;
  tagline: string;
  imageSrc: string;
  icon: React.ComponentType<{ className?: string }>;
  kpis: { label: string; value: string }[];
  features: string[];
}

const DASHBOARD_VIEWS: DashboardView[] = [
  {
    id: "leads",
    tabLabel: "Lead Pipeline & Follow-ups",
    tagline: "Omnichannel lead management with 1-click WhatsApp triggers and stage gates.",
    imageSrc: "/images/flowzen-crm-lead-pipeline.png",
    icon: TableProperties,
    kpis: [
      { label: "Active Follow-ups", value: "142 Leads" },
      { label: "IndiaMART & Meta Ads", value: "Real-time Sync" },
      { label: "Avg Response Time", value: "4.2 Minutes" },
    ],
    features: [
      "Custom stage dropdowns (Proposal Sent, Demo Done, Won)",
      "Native WhatsApp chat & automated follow-up scheduling",
      "Field rep location tracking and geotagged visits",
    ],
  },
  {
    id: "analytics",
    tabLabel: "Sales Velocity & Productivity Curve",
    tagline: "Day-by-day team activity metrics against daily benchmarks with zero guesswork.",
    imageSrc: "/images/flowzen-crm-analytics-dashboard.png",
    icon: LineChart,
    kpis: [
      { label: "Team Velocity", value: "+48% Above Target" },
      { label: "Weekly Peak Day", value: "98 Deals Closed" },
      { label: "Target Compliance", value: "88% Steady" },
    ],
    features: [
      "Daily benchmark tracking with automatic alerts on shortfalls",
      "Dynamic productivity curves for sales and support reps",
      "Custom targets per branch, cluster, and territory",
    ],
  },
  {
    id: "executive",
    tabLabel: "Executive AI Revenue Intelligence",
    tagline: "C-Suite 360 overview of enterprise pipeline value, conversion funnels & AI forecasts.",
    imageSrc: "/images/flowzen-crm-executive-dashboard.png",
    icon: TrendingUp,
    kpis: [
      { label: "Total Pipeline Value", value: "₹24.8 Cr" },
      { label: "Active Deals", value: "342 Enterprise" },
      { label: "AI Win Probability", value: "87.4% High Conf." },
    ],
    features: [
      "Multi-stage deal funnel from lead ingestion to signed contract",
      "Predictive MRR forecasting line chart with historical trends",
      "High-value closure tracking with instant CEO alerts",
    ],
  },
];

export default function FlowzenDashboardShowcase() {
  const [activeTab, setActiveTab] = useState<string>("leads");
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const { brandName, settings } = useBrand();

  const currentView =
    DASHBOARD_VIEWS.find((v) => v.id === activeTab) || DASHBOARD_VIEWS[0];

  return (
    <section className="py-20 bg-[#060B18] text-white relative overflow-hidden border-t border-b border-slate-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase text-blue-400 bg-blue-950/70 border border-blue-800/60 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            LIVE SOFTWARE INTERFACE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Explore {brandName} CRM{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-[#0FD4C0] bg-clip-text text-transparent">
              Inside &amp; Out
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Real enterprise software screenshots. High-velocity pipelines, team productivity
            curves, and C-Suite revenue analytics tailored for Indian businesses.
          </p>
        </div>

        {/* 3 Interactive Tab Buttons (Hover to switch) */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {DASHBOARD_VIEWS.map((view) => {
            const Icon = view.icon;
            const isActive = activeTab === view.id;

            return (
              <button
                key={view.id}
                onMouseEnter={() => setActiveTab(view.id)}
                onClick={() => setActiveTab(view.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40 scale-105"
                    : "bg-slate-900/80 hover:bg-slate-800/80 text-slate-300 hover:text-white border border-slate-800"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-cyan-300" : "text-slate-400"}`} />
                <span>{view.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Browser Mockup Frame with 4K Real Screenshot */}
        <div className="bg-[#0B1224] rounded-3xl border border-slate-800/90 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Top Browser Bar */}
          <div className="h-11 bg-[#070D1E] px-4 sm:px-6 flex items-center justify-between border-b border-slate-800">
            {/* Window control dots */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>

            {/* Simulated URL Pill */}
            <div className="flex-1 max-w-md mx-4 hidden sm:flex items-center justify-center">
              <div className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-1 text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-mono">
                <span className="text-emerald-400">🔒</span>
                <span className="text-slate-300">
                  app.{settings.domain_display || "flowzen.ai"}
                </span>
                <span className="text-slate-500">/crm/{currentView.id}</span>
              </div>
            </div>

            {/* Zoom / Fullscreen Button */}
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 font-semibold transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Zoom View</span>
            </button>
          </div>

          {/* Screenshot Display Container */}
          <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden group">
            <Image
              src={currentView.imageSrc}
              alt={currentView.tabLabel}
              fill
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
              priority
            />

            {/* Subtle Gradient Vignette at edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1224]/30 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Bottom Context Details Row */}
          <div className="p-6 sm:p-8 bg-[#091022] border-t border-slate-800/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                {currentView.tabLabel}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-normal">
                {currentView.tagline}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                {currentView.features.map((feat, fIdx) => (
                  <span
                    key={fIdx}
                    className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* 3 Live KPI Cards */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              {currentView.kpis.map((kpi, kIdx) => (
                <div
                  key={kIdx}
                  className="p-3 sm:p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-left"
                >
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {kpi.label}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal for Fullscreen Zoom View */}
        {isZoomed && (
          <div
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-pointer animate-in fade-in duration-200"
          >
            <div className="relative max-w-6xl w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
              <Image
                src={currentView.imageSrc}
                alt={currentView.tabLabel}
                fill
                className="object-contain"
              />
            </div>
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-6 right-6 px-4 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs border border-slate-600 hover:bg-slate-700 transition-colors"
            >
              Close [ESC]
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
