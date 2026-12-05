"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  Brain,
  FileText,
  Gauge,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

interface SpiralSegment {
  num: string;
  title: string;
  shortTitle: string;
  metric: string;
  metricLabel: string;
  desc: string;
  color: string;
  darkColor: string;
  startDeg: number;
  endDeg: number;
  outerRadius: number;
  bandThickness: number;
  icon: React.ComponentType<{ className?: string }>;
  // Callout placement on the 1120x680 canvas
  side: "left" | "right";
  elbowX: number;
  elbowY: number;
  endX: number;
  showInsideDetails: boolean;
}

const SPIRAL_SEGMENTS: SpiralSegment[] = [
  {
    num: "01",
    title: "Flowzen Voice AI",
    shortTitle: "VOICE AI CALLS",
    metric: "24/7",
    metricLabel: "AUTO CALLS",
    desc: "Handles inbound calls, buyer qualification & automated follow-up reminders round the clock.",
    color: "#f28836",
    darkColor: "#c96518",
    startDeg: -90,
    endDeg: -36,
    outerRadius: 278,
    bandThickness: 36,
    icon: MessageSquare,
    side: "right",
    elbowX: 825,
    elbowY: 112,
    endX: 1095,
    showInsideDetails: true,
  },
  {
    num: "02",
    title: "Conversational WhatsApp AI",
    shortTitle: "WHATSAPP 24/7",
    metric: "0.2s",
    metricLabel: "INSTANT REPLY",
    desc: "Replies on WhatsApp & Meta Ads in seconds with brochures, floor plans & booking links.",
    color: "#45ccb0",
    darkColor: "#249c84",
    startDeg: -154,
    endDeg: -90,
    outerRadius: 260,
    bandThickness: 35,
    icon: Bot,
    side: "left",
    elbowX: 285,
    elbowY: 122,
    endX: 25,
    showInsideDetails: true,
  },
  {
    num: "03",
    title: "Call Sentiment Insights",
    shortTitle: "CALL SCORING",
    metric: "96%",
    metricLabel: "INTENT MATCH",
    desc: "Detects buyer budget, urgency & hesitation cues directly from recorded call transcripts.",
    color: "#4f5459",
    darkColor: "#33373b",
    startDeg: 134,
    endDeg: 206,
    outerRadius: 242,
    bandThickness: 33,
    icon: TrendingUp,
    side: "left",
    elbowX: 255,
    elbowY: 472,
    endX: 25,
    showInsideDetails: true,
  },
  {
    num: "04",
    title: "Autonomous Deal Intelligence",
    shortTitle: "360° EXEC BI",
    metric: "360°",
    metricLabel: "LIVE CONTROL",
    desc: "Unifies inquiries, site visits, factory dispatches & payment ledgers into one command view.",
    color: "#43aed9",
    darkColor: "#2486b0",
    startDeg: 90,
    endDeg: 134,
    outerRadius: 222,
    bandThickness: 31,
    icon: Brain,
    side: "left",
    elbowX: 395,
    elbowY: 616,
    endX: 155,
    showInsideDetails: true,
  },
  {
    num: "05",
    title: "Predictive Lead Scoring",
    shortTitle: "PRIORITY AI",
    metric: "3.4x",
    metricLabel: "CLOSURE RATE",
    desc: "Ranks every incoming portal & ad lead by real buying intent before routing to sales.",
    color: "#b074b0",
    darkColor: "#874e87",
    startDeg: 56,
    endDeg: 90,
    outerRadius: 200,
    bandThickness: 28,
    icon: Gauge,
    side: "right",
    elbowX: 705,
    elbowY: 616,
    endX: 965,
    showInsideDetails: true,
  },
  {
    num: "06",
    title: "Zero-Leakage Follow-Up",
    shortTitle: "SLA GUARD",
    metric: "100%",
    metricLabel: "MASKED DATA",
    desc: "Enforces role masking & auto-escalates untouched hot buyers before opportunities expire.",
    color: "#dfc77b",
    darkColor: "#b59a45",
    startDeg: 26,
    endDeg: 56,
    outerRadius: 178,
    bandThickness: 25,
    icon: ShieldCheck,
    side: "right",
    elbowX: 830,
    elbowY: 518,
    endX: 1095,
    showInsideDetails: false,
  },
  {
    num: "07",
    title: "Instant Quote & Cost AI",
    shortTitle: "AUTO QUOTES",
    metric: "1-Tap",
    metricLabel: "PDF SHEETS",
    desc: "Generates itemized cost sheets, tax breakdowns, Rx slips & visual quotes automatically.",
    color: "#767b80",
    darkColor: "#53585c",
    startDeg: -4,
    endDeg: 26,
    outerRadius: 156,
    bandThickness: 23,
    icon: FileText,
    side: "right",
    elbowX: 845,
    elbowY: 398,
    endX: 1095,
    showInsideDetails: false,
  },
  {
    num: "08",
    title: "CEO Live Digest Alerts",
    shortTitle: "CEO DIGEST",
    metric: "Live",
    metricLabel: "WHATSAPP BI",
    desc: "Delivers daily revenue forecasts, team benchmarks & deal bottleneck alerts on WhatsApp.",
    color: "#e67391",
    darkColor: "#c04968",
    startDeg: -36,
    endDeg: -4,
    outerRadius: 136,
    bandThickness: 21,
    icon: BellRing,
    side: "right",
    elbowX: 845,
    elbowY: 278,
    endX: 1095,
    showInsideDetails: false,
  },
];

const CX = 560;
const CY = 350;
const INNER_RADIUS = 72;

function polar(cx: number, cy: number, deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSectorPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  const pOuterStart = polar(cx, cy, startDeg, rOuter);
  const pOuterEnd = polar(cx, cy, endDeg, rOuter);
  const pInnerEnd = polar(cx, cy, endDeg, rInner);
  const pInnerStart = polar(cx, cy, startDeg, rInner);

  return [
    `M ${pOuterStart.x.toFixed(2)} ${pOuterStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${pOuterEnd.x.toFixed(2)} ${pOuterEnd.y.toFixed(2)}`,
    `L ${pInnerEnd.x.toFixed(2)} ${pInnerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${pInnerStart.x.toFixed(2)} ${pInnerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export default function AiSpiralInfographic() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeSeg = SPIRAL_SEGMENTS[activeIdx];
  const ActiveIcon = activeSeg.icon;

  return (
    <div className="mt-16 rounded-[2rem] bg-gradient-to-br from-[#eef1f4] via-[#f7f8fa] to-[#e6ebf0] border border-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14),inset_0_1px_1px_rgba(255,255,255,1)] p-6 sm:p-8 lg:p-10">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-300/60">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3.5 py-1 rounded-xl bg-slate-950 text-[#0FD4C0] text-xs font-black uppercase tracking-wider shadow-xs">
            AI Core
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            AI built in. Not bolted on.
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl">
          Predict intent, automate action, and capture every buying signal across every Flowzen product — hover or tap any spiral segment to explore.
        </p>
      </div>

      {/* DESKTOP LG+: TRUE STEPPED SPIRAL RADIAL WHEEL + OUTER CALLOUT LINES */}
      <div className="hidden lg:block relative w-full mt-4 select-none">
        <div className="relative w-full aspect-[1120/680]">
          <svg
            viewBox="0 0 1120 680"
            className="w-full h-full overflow-visible"
            aria-label="Flowzen Built-In AI Stepped Spiral Architecture"
          >
            <defs>
              <filter id="wedgeDrop" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="2"
                  dy="8"
                  stdDeviation="9"
                  floodColor="#0f172a"
                  floodOpacity="0.18"
                />
              </filter>
              <radialGradient id="steelRingGrad" cx="35%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#d4dde5" />
                <stop offset="50%" stopColor="#9aaab8" />
                <stop offset="100%" stopColor="#728391" />
              </radialGradient>
              <linearGradient id="whiteWedgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e8edf2" />
              </linearGradient>
            </defs>

            {/* 1. Outer Elbow Callout Lines & Anchor Dots */}
            {SPIRAL_SEGMENTS.map((seg, idx) => {
              const midDeg = (seg.startDeg + seg.endDeg) / 2;
              const dotR = seg.outerRadius - seg.bandThickness - 14;
              const anchor = polar(CX, CY, midDeg, dotR);
              const isActive = activeIdx === idx;
              const d = `M ${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)} L ${seg.elbowX} ${seg.elbowY} L ${seg.endX} ${seg.elbowY}`;

              return (
                <g key={`wire-${seg.num}`} className="pointer-events-none">
                  <path
                    d={d}
                    fill="none"
                    stroke={isActive ? seg.color : "#475569"}
                    strokeWidth={isActive ? 2.2 : 1.15}
                    strokeOpacity={isActive ? 1 : 0.65}
                    className="transition-all duration-300"
                  />
                  <circle
                    cx={anchor.x}
                    cy={anchor.y}
                    r={isActive ? 4.5 : 3.2}
                    fill={isActive ? seg.color : "#475569"}
                  />
                </g>
              );
            })}

            {/* 2. 8 Stepped Spiral Wedges (Rendered in reverse so #01 sits prominently on top with drop shadow) */}
            {[...SPIRAL_SEGMENTS]
              .map((seg, idx) => ({ seg, idx }))
              .reverse()
              .map(({ seg, idx }) => {
                const isActive = activeIdx === idx;
                const rInnerBody = INNER_RADIUS;
                const rRimInner = seg.outerRadius - seg.bandThickness;
                const bodyPath = buildSectorPath(
                  CX,
                  CY,
                  rInnerBody,
                  rRimInner,
                  seg.startDeg,
                  seg.endDeg
                );
                const rimPath = buildSectorPath(
                  CX,
                  CY,
                  rRimInner,
                  seg.outerRadius,
                  seg.startDeg,
                  seg.endDeg
                );
                const midDeg = (seg.startDeg + seg.endDeg) / 2;
                const metricPos = polar(
                  CX,
                  CY,
                  midDeg,
                  INNER_RADIUS + (rRimInner - INNER_RADIUS) * 0.56
                );
                const rimLabelPos = polar(
                  CX,
                  CY,
                  midDeg,
                  rRimInner + seg.bandThickness * 0.5
                );
                // Keep rim text upright
                let textRot = midDeg + 90;
                if (textRot > 90 && textRot < 270) {
                  textRot += 180;
                }

                return (
                  <g
                    key={seg.num}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="cursor-pointer transition-transform duration-300"
                    filter="url(#wedgeDrop)"
                  >
                    {/* Matte White Porcelain Inner Sector */}
                    <path
                      d={bodyPath}
                      fill="url(#whiteWedgeGrad)"
                      stroke={isActive ? seg.color : "#ffffff"}
                      strokeWidth={isActive ? 2.2 : 1}
                    />
                    {/* Colored Outer Arc Cap */}
                    <path
                      d={rimPath}
                      fill={seg.color}
                      stroke={seg.darkColor}
                      strokeWidth={0.8}
                    />

                    {/* Subtle Outer Rim Title */}
                    <text
                      x={rimLabelPos.x}
                      y={rimLabelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(${textRot} ${rimLabelPos.x} ${rimLabelPos.y})`}
                      className="fill-white font-extrabold tracking-wider pointer-events-none select-none"
                      style={{
                        fontSize: seg.bandThickness >= 30 ? "10.5px" : "8px",
                      }}
                    >
                      {seg.shortTitle}
                    </text>

                    {/* Inner Metric Callout inside Wedge */}
                    {seg.showInsideDetails && (
                      <g className="pointer-events-none select-none">
                        <text
                          x={metricPos.x}
                          y={metricPos.y - 6}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-slate-800 font-black"
                          style={{
                            fontSize: seg.outerRadius >= 230 ? "22px" : "16px",
                          }}
                        >
                          {seg.metric}
                        </text>
                        <text
                          x={metricPos.x}
                          y={metricPos.y + 13}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-slate-500 font-bold tracking-wider"
                          style={{ fontSize: "8px" }}
                        >
                          {seg.metricLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

            {/* 3. Center Beveled Steel-Pearl Hub Circle */}
            <g filter="url(#wedgeDrop)">
              <circle cx={CX} cy={CY} r={INNER_RADIUS + 4} fill="url(#steelRingGrad)" />
              <circle
                cx={CX}
                cy={CY}
                r={INNER_RADIUS - 11}
                fill="#fafcfd"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          </svg>

          {/* Center Hub Emblem Overlay */}
          <div
            style={{ left: `${(CX / 1120) * 100}%`, top: `${(CY / 680) * 100}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[112px] text-center pointer-events-none flex flex-col items-center"
          >
            <div className="w-8 h-8 rounded-full bg-slate-900 text-[#0FD4C0] flex items-center justify-center mb-1 shadow-xs">
              <Brain className="w-4 h-4" />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-900 leading-tight">
              FLOWZEN
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500 leading-tight mt-0.5">
              AI ELEMENTS
            </div>
          </div>

          {/* Crisp HTML Outer Margin Callout Blocks (01..08) Connected to Elbow Lines */}
          {SPIRAL_SEGMENTS.map((seg, idx) => {
            const isActive = activeIdx === idx;
            const isLeft = seg.side === "left";
            const leftPct = isLeft
              ? (seg.endX / 1120) * 100
              : (seg.elbowX / 1120) * 100;
            const widthPct = Math.abs(seg.elbowX - seg.endX) / 1120 * 100;
            const bottomPct = (seg.elbowY / 680) * 100;

            return (
              <button
                key={`callout-${seg.num}`}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                style={{
                  left: `${leftPct}%`,
                  top: `calc(${bottomPct}% - 4px)`,
                  width: `${widthPct}%`,
                  transform: "translateY(-100%)",
                }}
                className={`absolute px-1.5 pb-1.5 text-left transition-all duration-200 cursor-pointer focus:outline-none ${
                  isActive ? "scale-[1.03]" : "opacity-90 hover:opacity-100"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="text-2xl font-black leading-none tabular-nums shrink-0"
                    style={{ color: seg.color }}
                  >
                    {seg.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-black uppercase tracking-wide text-slate-900 leading-tight truncate">
                      {seg.title}
                    </div>
                    <p className="text-[10.5px] text-slate-600 leading-snug mt-0.5 line-clamp-2">
                      {seg.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET (< lg): Compact Radial Wheel + Clean 2-Col Interactive Cards */}
      <div className="lg:hidden mt-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SPIRAL_SEGMENTS.map((seg, idx) => {
            const IconComp = seg.icon;
            const isActive = activeIdx === idx;
            return (
              <button
                key={seg.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{ borderLeftColor: seg.color }}
                className={`text-left rounded-2xl bg-white border border-l-4 p-4 shadow-sm transition-all cursor-pointer ${
                  isActive ? "border-[#0FD4C0] ring-2 ring-[#0FD4C0]/30" : "border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-lg font-black tabular-nums"
                      style={{ color: seg.color }}
                    >
                      {seg.num}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      {seg.shortTitle}
                    </span>
                  </div>
                  <div
                    className="w-7 h-7 rounded-lg text-white flex items-center justify-center"
                    style={{ backgroundColor: seg.color }}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h4 className="text-sm font-black text-slate-950">{seg.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {seg.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Capability Spotlight Strip (Desktop & Mobile) */}
      <div className="mt-6 rounded-2xl bg-white/90 border border-slate-200/90 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div
            className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 shadow-sm"
            style={{ backgroundColor: activeSeg.color }}
          >
            <ActiveIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-black uppercase tracking-wider"
                style={{ color: activeSeg.color }}
              >
                {activeSeg.num} &bull; {activeSeg.metric} {activeSeg.metricLabel}
              </span>
            </div>
            <h4 className="text-base font-black text-slate-950">
              {activeSeg.title}
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">{activeSeg.desc}</p>
          </div>
        </div>

        <Link
          href="/solutions/best-ai-crm-for-manufacturing"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-[#0aa898] text-white text-xs font-black uppercase tracking-wider transition-colors"
        >
          <span>Explore AI Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
