"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, ArrowRight } from "lucide-react";

interface RoadmapStep {
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  phaseBadge: string;
  headline: string;
  description: string;
  checklist: string[];
  milestoneDay: string;
  milestoneText: string;
  ctaText: string;
}

const ROADMAP_STEPS: RoadmapStep[] = [
  {
    number: "01",
    title: "Discovery & Strategy",
    subtitle: "Goals, users, constraints & pipeline audit",
    duration: "WEEK 1-2",
    phaseBadge: "PHASE 01 · WEEK 1-2",
    headline: "CRM Architecture & Workflow Discovery",
    description:
      "We dig into your business goals, sales stages, role hierarchy, and constraints. Then we shape them into a concrete CRM roadmap your whole team can point at. No config starts before success metrics are written down.",
    checklist: [
      "Custom CRM data roadmap with prioritized department milestones",
      "Role-based permission matrices and branch hierarchy agreed",
      "Fixed-price proposal with zero surprise hourly fees",
    ],
    milestoneDay: "Day 10",
    milestoneText: "You hold the approved CRM data roadmap and the fixed quote",
    ctaText: "Start Phase 01",
  },
  {
    number: "02",
    title: "Design & Prototype",
    subtitle: "UX flows, custom fields & lead journeys",
    duration: "WEEK 2-4",
    phaseBadge: "PHASE 02 · WEEK 2-4",
    headline: "Pipeline Configuration & Interactive Prototype",
    description:
      "We configure custom lead stages, quotation templates, WhatsApp automation sequences, and mobile field GPS workflows in a clickable staging environment for early review.",
    checklist: [
      "Visual sales funnels and stage gates tailored to your business",
      "Interactive prototype with simulated leads and quotation builders",
      "WhatsApp Business API & automated template message flows finalized",
    ],
    milestoneDay: "Day 24",
    milestoneText: "Your sales leadership tests the interactive CRM prototype",
    ctaText: "Explore Phase 02",
  },
  {
    number: "03",
    title: "Build & Iterate",
    subtitle: "Data migration, ERP integration & sprints",
    duration: "WEEK 4-10",
    phaseBadge: "PHASE 03 · WEEK 4-10",
    headline: "Data Migration & Custom System Build",
    description:
      "We migrate historical customer records, clean duplicate contacts, integrate GST e-invoicing APIs, and hook up Meta & Google Ads webhooks with bi-weekly sprint reviews.",
    checklist: [
      "Clean import of existing Tally, Excel & legacy CRM databases",
      "Real-time webhooks for Meta Ads, Google Ads & IndiaMART leads",
      "GST e-invoicing & multi-branch ledger sync verified",
    ],
    milestoneDay: "Week 08",
    milestoneText: "100% of historical data migrated and live integrations syncing",
    ctaText: "Review Phase 03",
  },
  {
    number: "04",
    title: "Test & Launch",
    subtitle: "QA, field agent training & go-live",
    duration: "WEEK 10-12",
    phaseBadge: "PHASE 04 · WEEK 10-12",
    headline: "User Acceptance, Team Training & Go-Live",
    description:
      "Hands-on training for your sales reps, telecallers, and managers. Stress-testing role permissions, offline mobile sync, and cutover with zero downtime.",
    checklist: [
      "Department-wise video training and SOP cheat-sheets provided",
      "End-to-end sales simulation from new lead to tax invoice",
      "Official production switch with dedicated go-live engineers on standby",
    ],
    milestoneDay: "Day 75",
    milestoneText: "Your entire team logs in and operates live with active support",
    ctaText: "Launch Phase 04",
  },
  {
    number: "05",
    title: "Scale & Support",
    subtitle: "AI optimization, custom reports & 24/7 SLA",
    duration: "ONGOING",
    phaseBadge: "PHASE 05 · ONGOING",
    headline: "Continuous AI Optimization & Dedicated Support",
    description:
      "Ongoing quarterly system health checks, AI predictive deal scoring tuning, new branch onboarding, and direct WhatsApp engineering SLA support.",
    checklist: [
      "AI deal probability scoring & smart churn alert tuning",
      "Executive BI dashboards with automated weekly CEO email digests",
      "Guaranteed 15-minute response SLA for critical enterprise tickets",
    ],
    milestoneDay: "Ongoing",
    milestoneText: "Dedicated enterprise account manager & 99.9% uptime SLA",
    ctaText: "Scale With Phase 05",
  },
];

export default function CrmImplementationRoadmap() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep = ROADMAP_STEPS[activeStepIndex];

  return (
    <section className="py-20 bg-[#e7e7e4] text-slate-900 relative overflow-hidden border-b border-slate-300/60">
      {/* Subtle Light Ambient Highlights */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#0FD4C0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-widest uppercase text-[#065f56] neu-pill border border-[#0FD4C0]/45 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0FD4C0] animate-pulse" />
            HOW WE WORK
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-950 mb-4">
            From first call to{" "}
            <span className="bg-gradient-to-r from-[#06695f] via-[#089e8f] to-[#0FD4C0] bg-clip-text text-transparent">
              live product
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-medium">
            A milestone-driven process, you always know what&apos;s happening, what&apos;s next, and what it costs.
          </p>
        </div>

        {/* Main Grid: Left Steps Navigation + Right Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Steps List with Hover Trigger & Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative pl-2">
              {/* Vertical connecting line */}
              <div className="absolute left-[31px] top-6 bottom-6 w-0.5 bg-slate-300" />

              <div className="space-y-3.5 relative">
                {ROADMAP_STEPS.map((step, idx) => {
                  const isActive = activeStepIndex === idx;

                  return (
                    <div
                      key={step.number}
                      onMouseEnter={() => setActiveStepIndex(idx)}
                      onClick={() => setActiveStepIndex(idx)}
                      className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl cursor-pointer transition-all duration-200 group ${
                        isActive
                          ? "bg-white border border-[#0FD4C0]/60 shadow-[8px_8px_20px_#d2d2ce,-6px_-6px_16px_#ffffff] scale-[1.01]"
                          : "hover:bg-white/75 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Circle step badge */}
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs shrink-0 transition-all duration-200 z-10 ${
                            isActive
                              ? "bg-[#0FD4C0] text-slate-950 ring-4 ring-[#0FD4C0]/25 shadow-sm"
                              : "bg-white border border-slate-300 text-slate-500 group-hover:border-[#0FD4C0] group-hover:text-slate-950"
                          }`}
                        >
                          {step.number}
                        </div>

                        {/* Title and Subtitle */}
                        <div>
                          <h4
                            className={`text-sm font-black tracking-tight transition-colors ${
                              isActive
                                ? "text-slate-950"
                                : "text-slate-700 group-hover:text-slate-950"
                            }`}
                          >
                            {step.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 group-hover:text-slate-600 line-clamp-1 font-medium">
                            {step.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Duration Tag */}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-md border tracking-wider uppercase transition-colors shrink-0 ml-2 ${
                          isActive
                            ? "bg-[#0FD4C0]/15 text-[#065f56] border-[#0FD4C0]/40"
                            : "bg-white/80 text-slate-500 border-slate-200 group-hover:text-slate-700"
                        }`}
                      >
                        {step.duration}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-8 pt-4">
              <Link
                href="#demo-section"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-[#0FD4C0]/50 bg-[#0FD4C0] hover:bg-[#0bc2af] text-sm font-black text-slate-950 transition-all shadow-md group"
              >
                <span>{activeStep.ctaText}</span>
                <ChevronRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Detail Card (with Watermark Number, Checklist, Progress Bar & Milestone Box) */}
          <div className="lg:col-span-7">
            <div className="relative bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 md:p-10 shadow-[12px_12px_28px_#cfcfcb,-10px_-10px_24px_#ffffff] overflow-hidden min-h-[460px] flex flex-col justify-between">
              {/* Huge Subtle Background Watermark Number */}
              <div className="absolute right-4 top-2 text-[120px] sm:text-[140px] font-black text-slate-200/70 select-none pointer-events-none leading-none">
                {activeStep.number}
              </div>

              {/* Top Phase Pill */}
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase bg-[#0FD4C0]/15 text-[#065f56] border border-[#0FD4C0]/35 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#089e8f] animate-pulse" />
                  {activeStep.phaseBadge}
                </div>

                {/* Main Headline */}
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-3">
                  {activeStep.headline}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-xl font-medium">
                  {activeStep.description}
                </p>

                {/* Key Checklist Items */}
                <div className="space-y-3 mb-8">
                  {activeStep.checklist.map((item, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#089e8f] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-800 font-semibold">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Bar & Milestone Footer */}
              <div className="relative z-10 space-y-5">
                {/* 5-Segment Progress Bar */}
                <div className="grid grid-cols-5 gap-2">
                  {ROADMAP_STEPS.map((_, pIdx) => (
                    <div
                      key={pIdx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        pIdx <= activeStepIndex ? "bg-[#0FD4C0]" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Milestone Day Box */}
                <div className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-black text-slate-950 tracking-wide shrink-0 shadow-2xs">
                      {activeStep.milestoneDay}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 font-semibold">
                      {activeStep.milestoneText}
                    </span>
                  </div>

                  <Link
                    href="#demo-section"
                    className="text-xs font-black text-[#089e8f] hover:text-[#065f56] flex items-center gap-1 shrink-0 group self-end sm:self-auto"
                  >
                    <span>Schedule Discovery</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
