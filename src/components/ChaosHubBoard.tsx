"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";

export interface ChaosAlertCard {
  source: string;
  title: string;
  subtitle: string;
  dotClass?: string;
}

interface ChaosHubBoardProps {
  eyebrow: string;
  headlineLines: string[];
  headlineAccent: string;
  description: string;
  fixSummary: string;
  teamTitle: string;
  teamSubtitle: string;
  teamAlert: string;
  alerts: ChaosAlertCard[];
  stickyNote: string;
}

interface HubWire {
  cardIdx: number;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const SOURCE_MEDALLIONS = [
  { bg: "bg-[#8b3a4b] text-[#faf8f2] ring-4 ring-[#8b3a4b]/12", Icon: Megaphone },
  { bg: "bg-[#1e4d40] text-[#faf8f2] ring-4 ring-[#1e4d40]/12", Icon: MessageSquare },
  { bg: "bg-[#9b7b43] text-[#faf8f2] ring-4 ring-[#9b7b43]/12", Icon: Building2 },
  { bg: "bg-[#243752] text-[#faf8f2] ring-4 ring-[#243752]/12", Icon: PhoneCall },
];

function buildHubWire(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): string {
  const midY = (y1 + y2) / 2;
  const r = 10;
  const dx = x2 >= x1 ? 1 : -1;
  const dy = y2 >= y1 ? 1 : -1;
  const absX = Math.abs(x2 - x1);
  const absY = Math.abs(y2 - y1);

  if (absX < 4) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  const radius = Math.min(r, absX / 2, absY / 3);
  return [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - dy * radius}`,
    `Q ${x1} ${midY} ${x1 + dx * radius} ${midY}`,
    `L ${x2 - dx * radius} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + dy * radius}`,
    `L ${x2} ${y2}`,
  ].join(" ");
}

export default function ChaosHubBoard({
  eyebrow,
  headlineLines,
  headlineAccent,
  description,
  fixSummary,
  teamTitle,
  teamSubtitle,
  teamAlert,
  alerts,
  stickyNote,
}: ChaosHubBoardProps) {
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [wires, setWires] = useState<HubWire[]>([]);
  const [diagramSize, setDiagramSize] = useState({ width: 0, height: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | "hub" | null>(null);

  // Order alerts visually so Top row = [0, 2], Bottom row = [1, 3] when 4 alerts exist
  const orderedAlerts =
    alerts.length >= 4
      ? [alerts[0], alerts[2], alerts[1], alerts[3]]
      : alerts;

  useEffect(() => {
    const updateWires = () => {
      const container = diagramRef.current;
      const hubEl = hubRef.current;
      if (!container || !hubEl) return;

      if (window.innerWidth < 640) {
        setWires([]);
        return;
      }

      const cRect = container.getBoundingClientRect();
      const hRectRaw = hubEl.getBoundingClientRect();
      const hub = {
        left: hRectRaw.left - cRect.left,
        top: hRectRaw.top - cRect.top,
        right: hRectRaw.right - cRect.left,
        bottom: hRectRaw.bottom - cRect.top,
        width: hRectRaw.width,
        height: hRectRaw.height,
      };

      setDiagramSize({ width: cRect.width, height: cRect.height });

      const nextWires: HubWire[] = [];

      orderedAlerts.forEach((_, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;

        const rRaw = cardEl.getBoundingClientRect();
        const card = {
          left: rRaw.left - cRect.left,
          top: rRaw.top - cRect.top,
          right: rRaw.right - cRect.left,
          bottom: rRaw.bottom - cRect.top,
          width: rRaw.width,
          height: rRaw.height,
        };

        const isTopRow = idx < 2;
        const isLeftCol = idx % 2 === 0;

        if (isTopRow) {
          const x1 = card.left + card.width * (isLeftCol ? 0.62 : 0.38);
          const y1 = card.bottom;
          const x2 = hub.left + hub.width * (isLeftCol ? 0.25 : 0.75);
          const y2 = hub.top;
          nextWires.push({
            cardIdx: idx,
            x1,
            y1,
            x2,
            y2,
            d: buildHubWire(x1, y1, x2, y2),
          });
        } else {
          const x1 = card.left + card.width * (isLeftCol ? 0.62 : 0.38);
          const y1 = card.top;
          const x2 = hub.left + hub.width * (isLeftCol ? 0.25 : 0.75);
          const y2 = hub.bottom;
          nextWires.push({
            cardIdx: idx,
            x1,
            y1,
            x2,
            y2,
            d: buildHubWire(x1, y1, x2, y2),
          });
        }
      });

      setWires(nextWires);
    };

    updateWires();
    const observer = new ResizeObserver(updateWires);
    if (diagramRef.current) observer.observe(diagramRef.current);
    window.addEventListener("resize", updateWires);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateWires);
    };
  }, [orderedAlerts.length]);

  const renderSourceCard = (alert: ChaosAlertCard, idx: number) => {
    const theme = SOURCE_MEDALLIONS[idx % SOURCE_MEDALLIONS.length];
    const SourceIcon = theme.Icon || Sparkles;
    const isActive = hoveredIdx === idx || hoveredIdx === "hub";
    const numLabel = String(idx + 1).padStart(2, "0");

    return (
      <div
        key={`${alert.source}-${idx}`}
        ref={(el) => {
          cardRefs.current[idx] = el;
        }}
        onMouseEnter={() => setHoveredIdx(idx)}
        onMouseLeave={() => setHoveredIdx(null)}
        className={`relative z-10 rounded-2xl bg-[#fbf9f4] border px-4 py-3.5 transition-all duration-300 ${
          isActive
            ? "-translate-y-1 border-[#0d9488]/45 shadow-[0_20px_34px_-10px_rgba(13,148,136,0.2),0_6px_0_0_#d5cfc1,inset_0_1px_2px_rgba(255,255,255,1)]"
            : "border-[#e2ddd0] shadow-[0_14px_26px_-10px_rgba(24,33,44,0.14),0_4px_0_0_#dfd9cb,inset_0_1px_1px_rgba(255,255,255,0.95)]"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(15,23,42,0.2)] transition-transform duration-300 ${
              isActive ? "scale-105" : ""
            } ${theme.bg}`}
          >
            <SourceIcon className="w-4 h-4 stroke-[1.9]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#6d6558] truncate">
                {alert.source}
              </span>
              <span className="font-serif text-xs font-semibold text-[#9a8e7a] tabular-nums">
                {numLabel}
              </span>
            </div>
            <div className="text-xs sm:text-[13px] font-extrabold text-[#141e2a] mt-1 leading-snug">
              {alert.title}
            </div>
            <div className="text-[11px] text-[#555f6b] mt-0.5 leading-snug">
              {alert.subtitle}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative py-20 sm:py-24 bg-[#eae7df] text-[#141e29] border-b border-[#d8d2c3] overflow-hidden">
      {/* Warm architectural studio light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 18% 20%, rgba(255,255,255,0.75), transparent), radial-gradient(ellipse 60% 50% at 85% 85%, rgba(196,188,172,0.35), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3 max-w-xs">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59352]/60" />
              <span className="inline-block w-2.5 h-2.5 rotate-45 border border-[#b59352] bg-[#faf8f2]" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59352]/60" />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf8f2] border border-[#dcd5c5] shadow-xs text-[11px] font-bold uppercase tracking-[0.14em] text-[#7c2d3a]">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-serif font-semibold text-[#131e2a] tracking-tight leading-[1.08]">
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="italic font-normal text-[#165c53] block mt-1">
                {headlineAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#4f5863] leading-relaxed">
              {description}
            </p>

            {/* Tactile 3D Ivory Solution Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#fbf9f4] border border-[#e2ddd0] shadow-[0_14px_26px_-10px_rgba(24,33,44,0.13),0_4px_0_0_#dfd9cb,inset_0_1px_1px_rgba(255,255,255,0.95)] flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#e6f6f3] border border-[#0d9488]/30 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#0d9488]" />
              </div>
              <p className="text-xs sm:text-[13px] font-medium text-[#2c3642] leading-relaxed">
                {fixSummary}
              </p>
            </div>
          </div>

          {/* Right: 3D Converging Source Cards -> Central Team Hub Diagram */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f4f2ec]/90 border border-[#dbd5c7] p-5 sm:p-8 shadow-[inset_0_2px_10px_rgba(24,33,44,0.05),0_18px_36px_-14px_rgba(24,33,44,0.12)]">
              <div ref={diagramRef} className="relative space-y-6 sm:space-y-8">
                {/* Orthogonal Brass-Pinned Connector Wires (sm+) */}
                {diagramSize.width > 0 && wires.length > 0 && (
                  <svg
                    aria-hidden="true"
                    width={diagramSize.width}
                    height={diagramSize.height}
                    viewBox={`0 0 ${diagramSize.width} ${diagramSize.height}`}
                    className="hidden sm:block absolute inset-0 pointer-events-none z-0 overflow-visible"
                  >
                    <defs>
                      <radialGradient id="chaosBrassPin" cx="35%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#ebd39c" />
                        <stop offset="55%" stopColor="#b9934c" />
                        <stop offset="100%" stopColor="#7a5b24" />
                      </radialGradient>
                    </defs>
                    {wires.map((w) => {
                      const active =
                        hoveredIdx === w.cardIdx || hoveredIdx === "hub";
                      return (
                        <g key={w.cardIdx}>
                          <path
                            d={w.d}
                            fill="none"
                            stroke={active ? "#0d9488" : "#2f3742"}
                            strokeWidth={active ? 2.1 : 1.45}
                            strokeOpacity={active ? 0.95 : 0.6}
                            className="transition-all duration-300"
                          />
                          <circle
                            cx={w.x1}
                            cy={w.y1}
                            r={active ? 4.3 : 3.6}
                            fill="url(#chaosBrassPin)"
                            stroke="#594218"
                            strokeWidth={0.8}
                          />
                          <circle
                            cx={w.x2}
                            cy={w.y2}
                            r={active ? 4.3 : 3.6}
                            fill="url(#chaosBrassPin)"
                            stroke="#594218"
                            strokeWidth={0.8}
                          />
                        </g>
                      );
                    })}
                  </svg>
                )}

                {/* Top Row: Source 01 & 02 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                  {orderedAlerts.slice(0, 2).map((alert, i) =>
                    renderSourceCard(alert, i)
                  )}
                </div>

                {/* Center Elevated Team Hub Plaque */}
                <div className="flex justify-center">
                  <div
                    ref={hubRef}
                    onMouseEnter={() => setHoveredIdx("hub")}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className={`relative z-10 w-full max-w-xs rounded-2xl bg-[#fbf9f4] border-2 px-6 py-5 text-center transition-all duration-300 ${
                      hoveredIdx === "hub"
                        ? "-translate-y-1 border-[#0d9488]/60 shadow-[0_24px_40px_-10px_rgba(13,148,136,0.22),0_7px_0_0_#d5cfc1]"
                        : "border-[#c7ad78]/55 shadow-[0_18px_36px_-10px_rgba(24,33,44,0.18),0_5px_0_0_#dad4c6]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#7c7364] mb-2">
                      <span>CENTRAL HUB</span>
                      <span className="w-2 h-2 rounded-full bg-[#0d9488]" />
                    </div>

                    <div className="w-14 h-14 rounded-full bg-[#142338] text-[#faf8f2] ring-4 ring-[#142338]/12 mx-auto flex items-center justify-center mb-3 shadow-[0_8px_18px_rgba(15,23,42,0.24)]">
                      <Users className="w-6 h-6 stroke-[1.8]" />
                    </div>

                    <div className="text-sm sm:text-[15px] font-extrabold uppercase tracking-[0.04em] text-[#141e2a]">
                      {teamTitle}
                    </div>
                    <div className="text-xs text-[#555f6b] mt-1">
                      {teamSubtitle}
                    </div>

                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span>{teamAlert}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Source 03 & 04 */}
                {orderedAlerts.length > 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                    {orderedAlerts.slice(2, 4).map((alert, i) =>
                      renderSourceCard(alert, i + 2)
                    )}
                  </div>
                )}
              </div>

              {/* Clean Non-Clipped Bottom Stamp */}
              <div className="mt-7 flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#f6eab9] border border-[#d6bc68] text-[#3a2f10] text-[11px] font-extrabold uppercase tracking-[0.12em] shadow-sm -rotate-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b6c45]" />
                  <span>{stickyNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
