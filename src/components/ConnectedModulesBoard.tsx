"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Briefcase,
  Building,
  Building2,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clipboard,
  Cpu,
  CreditCard,
  DollarSign,
  Eye,
  Factory,
  FileText,
  Fingerprint,
  GitMerge,
  Globe,
  HeartPulse,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Network,
  Package,
  Phone,
  PhoneCall,
  PlugZap,
  RefreshCw,
  Scan,
  Server,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
  Zap,
} from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MODULE_ICON_MAP: Record<string, React.ComponentType<any>> = {
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  Briefcase,
  Building,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clipboard,
  Cpu,
  CreditCard,
  DollarSign,
  Eye,
  Factory,
  FileText,
  Fingerprint,
  GitMerge,
  HeartPulse,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Network,
  Package,
  Phone,
  PhoneCall,
  PlugZap,
  RefreshCw,
  Scan,
  Server,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
  Zap,
};

/**
 * Rich architectural medallion tones matching the matte cream wall-tile palette
 * (deep pine, antique bronze, obsidian navy, architectural sage, ocean teal, brass ochre).
 */
const MEDALLION_PALETTES = [
  "bg-[#1e3a2f] text-[#faf8f2] ring-4 ring-[#1e3a2f]/10",
  "bg-[#9b8059] text-[#faf8f2] ring-4 ring-[#9b8059]/12",
  "bg-[#142338] text-[#faf8f2] ring-4 ring-[#142338]/12",
  "bg-[#4b645a] text-[#faf8f2] ring-4 ring-[#4b645a]/12",
  "bg-[#154c4b] text-[#faf8f2] ring-4 ring-[#154c4b]/12",
  "bg-[#5b665e] text-[#faf8f2] ring-4 ring-[#5b665e]/12",
  "bg-[#8b6c45] text-[#faf8f2] ring-4 ring-[#8b6c45]/12",
  "bg-[#17283d] text-[#faf8f2] ring-4 ring-[#17283d]/12",
  "bg-[#2d4e4f] text-[#faf8f2] ring-4 ring-[#2d4e4f]/12",
  "bg-[#335068] text-[#faf8f2] ring-4 ring-[#335068]/12",
];

const DEFAULT_FALLBACK_ICONS = [
  Sparkles,
  PhoneCall,
  Building2,
  Users,
  DollarSign,
  ShieldCheck,
  MessageSquare,
  Cpu,
  BarChart3,
  PlugZap,
];

export interface ConnectedModuleCardItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  iconName?: string;
  points: string[];
  href?: string;
}

export interface PillarItem {
  title: string;
  subtitle: string;
  iconName: "Target" | "GitMerge" | "TrendingUp" | "ShieldCheck";
}

interface ConnectedModulesBoardProps {
  badgeText?: string;
  headlinePrimary: string;
  headlineEmphasis?: string;
  motto?: string;
  subtitle: string;
  modules: ConnectedModuleCardItem[];
  ctaHref?: string;
  ctaLabelPrefix?: string;
  closingTitle?: string;
  closingSubtitle?: string;
  pillars?: PillarItem[];
  showClosingFooter?: boolean;
  children?: React.ReactNode;
}

interface ConnectorPath {
  fromIdx: number;
  toIdx: number;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const DEFAULT_PILLARS: PillarItem[] = [
  {
    title: "UNIFY",
    subtitle: "Capture every lead in one live ledger.",
    iconName: "Target",
  },
  {
    title: "ALIGN",
    subtitle: "Make every department act in sync.",
    iconName: "GitMerge",
  },
  {
    title: "AUTOMATE",
    subtitle: "Trigger instant AI routing & follow-ups.",
    iconName: "ShieldCheck",
  },
  {
    title: "SCALE",
    subtitle: "Grow pipelines with crystal-clear ROI.",
    iconName: "TrendingUp",
  },
];

function buildOrthogonalStepPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  orientation: "horizontal" | "vertical"
): string {
  const r = 10;

  if (orientation === "horizontal") {
    const midX = (x1 + x2) / 2;
    const dx = x2 >= x1 ? 1 : -1;
    const dy = y2 >= y1 ? 1 : -1;
    const absY = Math.abs(y2 - y1);

    if (absY < 4) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const radius = Math.min(r, absY / 2, Math.abs(midX - x1) / 2);
    return [
      `M ${x1} ${y1}`,
      `L ${midX - dx * radius} ${y1}`,
      `Q ${midX} ${y1} ${midX} ${y1 + dy * radius}`,
      `L ${midX} ${y2 - dy * radius}`,
      `Q ${midX} ${y2} ${midX + dx * radius} ${y2}`,
      `L ${x2} ${y2}`,
    ].join(" ");
  }

  const midY = (y1 + y2) / 2;
  const dx = x2 >= x1 ? 1 : -1;
  const dy = y2 >= y1 ? 1 : -1;
  const absX = Math.abs(x2 - x1);

  if (absX < 4) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  const radius = Math.min(r, absX / 2, Math.abs(midY - y1) / 2);
  return [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - dy * radius}`,
    `Q ${x1} ${midY} ${x1 + dx * radius} ${midY}`,
    `L ${x2 - dx * radius} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + dy * radius}`,
    `L ${x2} ${y2}`,
  ].join(" ");
}

function getColumnOffsetClass(idx: number, total: number): string {
  // Index 0 sits top-right in Column 3 next to the 2-column Editorial Header.
  if (idx === 0) {
    return "lg:col-start-3";
  }

  // If 8 total cards, Card 08 sits cleanly centered in Column 2 just like the architectural reference.
  if (total === 8 && idx === 7) {
    return "lg:col-start-2 lg:-translate-y-4";
  }

  const colSlot = (idx - 1) % 3;
  if (colSlot === 1) {
    return "lg:-translate-y-5";
  }
  if (colSlot === 2) {
    return "lg:translate-y-4";
  }
  return "";
}

export default function ConnectedModulesBoard({
  badgeText = "EVERY MODULE YOUR TEAM NEEDS",
  headlinePrimary,
  headlineEmphasis = "Zero Silos.",
  motto = "EVERY MODULE MATTERS. TOGETHER, THEY ELIMINATE SILOS.",
  subtitle,
  modules,
  ctaHref = "#demo-form",
  ctaLabelPrefix = "Explore",
  closingTitle = "ONE SYSTEM. ENDLESS IMPACT.",
  closingSubtitle = "BUILD IT. INTEGRATE IT. SCALE IT. REPEAT.",
  pillars = DEFAULT_PILLARS,
  showClosingFooter = true,
  children,
}: ConnectedModulesBoardProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [connectors, setConnectors] = useState<ConnectorPath[]>([]);
  const [boardSize, setBoardSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const computeConnectors = () => {
      const container = boardRef.current;
      if (!container) return;

      if (window.innerWidth < 1024) {
        setConnectors([]);
        return;
      }

      const cRect = container.getBoundingClientRect();
      setBoardSize({ width: cRect.width, height: cRect.height });

      const rects = modules.map((_, i) => {
        const el = cardRefs.current[i];
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          left: r.left - cRect.left,
          top: r.top - cRect.top,
          right: r.right - cRect.left,
          bottom: r.bottom - cRect.top,
          width: r.width,
          height: r.height,
        };
      });

      const nextPaths: ConnectorPath[] = [];

      const addLink = (
        fromIdx: number,
        toIdx: number,
        mode: "h" | "v" | "bottom-left-to-top" | "bottom-to-right"
      ) => {
        const a = rects[fromIdx];
        const b = rects[toIdx];
        if (!a || !b) return;

        if (mode === "h") {
          const x1 = a.right;
          const y1 = a.top + a.height * 0.44;
          const x2 = b.left;
          const y2 = b.top + b.height * 0.44;
          nextPaths.push({
            fromIdx,
            toIdx,
            x1,
            y1,
            x2,
            y2,
            d: buildOrthogonalStepPath(x1, y1, x2, y2, "horizontal"),
          });
        } else if (mode === "v") {
          const x1 = a.left + a.width * 0.5;
          const y1 = a.bottom;
          const x2 = b.left + b.width * 0.5;
          const y2 = b.top;
          nextPaths.push({
            fromIdx,
            toIdx,
            x1,
            y1,
            x2,
            y2,
            d: buildOrthogonalStepPath(x1, y1, x2, y2, "vertical"),
          });
        } else if (mode === "bottom-left-to-top") {
          const x1 = a.left + a.width * 0.25;
          const y1 = a.bottom;
          const x2 = b.left + b.width * 0.55;
          const y2 = b.top;
          nextPaths.push({
            fromIdx,
            toIdx,
            x1,
            y1,
            x2,
            y2,
            d: buildOrthogonalStepPath(x1, y1, x2, y2, "vertical"),
          });
        } else if (mode === "bottom-to-right") {
          const x1 = a.left + a.width * 0.45;
          const y1 = a.bottom;
          const x2 = b.right;
          const y2 = b.top + b.height * 0.45;
          const midY = y2;
          const r = 10;
          const d = `M ${x1} ${y1} L ${x1} ${midY - r} Q ${x1} ${midY} ${x1 - r} ${midY} L ${x2} ${midY}`;
          nextPaths.push({ fromIdx, toIdx, x1, y1, x2, y2, d });
        }
      };

      // 1. Card 01 (top right) drops into Card 03 (Col 2) and Card 04 (Col 3)
      if (modules.length > 2) addLink(0, 2, "bottom-left-to-top");
      if (modules.length > 3) addLink(0, 3, "v");

      // 2. Row-by-row horizontal adjacent connectors (02->03, 03->04, 05->06, etc.)
      for (let i = 1; i < modules.length; i++) {
        const isSpecialCenteredEighth = modules.length === 8 && i === 7;
        if (isSpecialCenteredEighth) continue;

        const col = (i - 1) % 3;
        if (col < 2 && i + 1 < modules.length) {
          const nextIsCenteredEighth = modules.length === 8 && i + 1 === 7;
          if (!nextIsCenteredEighth) {
            addLink(i, i + 1, "h");
          }
        }

        // 3. Clean vertical gutter links between aligned columns across rows
        const downIdx = i + 3;
        if (downIdx < modules.length) {
          const downIsCenteredEighth = modules.length === 8 && downIdx === 7;
          if (!downIsCenteredEighth) {
            addLink(i, downIdx, "v");
          }
        }
      }

      // 4. For 8-card layout, Card 07 (idx 6) connects down-left into centered Card 08 (idx 7)
      if (modules.length === 8) {
        addLink(6, 7, "bottom-to-right");
      }

      setConnectors(nextPaths);
    };

    computeConnectors();

    const observer = new ResizeObserver(() => {
      computeConnectors();
    });
    if (boardRef.current) {
      observer.observe(boardRef.current);
    }
    window.addEventListener("resize", computeConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeConnectors);
    };
  }, [modules]);

  return (
    <section className="relative py-20 sm:py-24 bg-[#f0eee8] text-[#141e29] border-y border-[#dfd9cc] overflow-hidden">
      {/* Subtle architectural warm studio lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 15% 10%, rgba(255,255,255,0.85), transparent), radial-gradient(ellipse 65% 55% at 85% 90%, rgba(210,203,189,0.38), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 z-10">
        {/* Main 3-Column Staggered Architectural Board */}
        <div
          ref={boardRef}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-12 gap-y-8 lg:gap-y-14 items-start"
        >
          {/* SVG Orthogonal Architectural Wires & Brass Anchor Pins (Desktop lg+) */}
          {boardSize.width > 0 && connectors.length > 0 && (
            <svg
              aria-hidden="true"
              width={boardSize.width}
              height={boardSize.height}
              viewBox={`0 0 ${boardSize.width} ${boardSize.height}`}
              className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-visible"
            >
              <defs>
                <radialGradient id="brassPinGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ebd39c" />
                  <stop offset="55%" stopColor="#b9934c" />
                  <stop offset="100%" stopColor="#7a5b24" />
                </radialGradient>
              </defs>

              {connectors.map((c, idx) => {
                const isActive =
                  hoveredIdx !== null &&
                  (hoveredIdx === c.fromIdx || hoveredIdx === c.toIdx);
                return (
                  <g key={`${c.fromIdx}-${c.toIdx}-${idx}`}>
                    <path
                      d={c.d}
                      fill="none"
                      stroke={isActive ? "#0d9488" : "#2e3640"}
                      strokeWidth={isActive ? 2.1 : 1.45}
                      strokeOpacity={isActive ? 0.95 : 0.65}
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={c.x1}
                      cy={c.y1}
                      r={isActive ? 4.5 : 3.75}
                      fill="url(#brassPinGrad)"
                      stroke="#594218"
                      strokeWidth={0.8}
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={c.x2}
                      cy={c.y2}
                      r={isActive ? 4.5 : 3.75}
                      fill="url(#brassPinGrad)"
                      stroke="#594218"
                      strokeWidth={0.8}
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Top-Left Editorial Title Block (Occupies Cols 1-2 beside Card 01) */}
          <div className="md:col-span-2 lg:col-span-2 lg:pr-8 lg:pt-2 pb-2 z-10">
            <div className="flex items-center gap-3 mb-5 max-w-sm">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59352]/60" />
              <span className="inline-block w-2.5 h-2.5 rotate-45 border border-[#b59352] bg-[#faf8f2]" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59352]/60" />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf8f2] border border-[#dcd5c5] shadow-xs text-[11px] font-bold uppercase tracking-[0.16em] text-[#4b5563] mb-4">
              <Layers className="w-3.5 h-3.5 text-[#0d9488]" />
              <span>{badgeText}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-serif font-semibold text-[#131e2a] tracking-tight leading-[1.08]">
              {headlinePrimary}{" "}
              {headlineEmphasis && (
                <span className="italic font-normal text-[#165c53] block sm:inline">
                  {headlineEmphasis}
                </span>
              )}
            </h2>

            <p className="mt-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#28323e] leading-snug max-w-lg">
              {motto}
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#525b66] leading-relaxed max-w-xl">
              {subtitle}
            </p>
          </div>

          {/* 3D Sculpted Cream-Ivory Wall Tile Cards (01 .. N) */}
          {modules.map((mod, idx) => {
            const IconComp =
              (mod.iconName && MODULE_ICON_MAP[mod.iconName]) ||
              DEFAULT_FALLBACK_ICONS[idx % DEFAULT_FALLBACK_ICONS.length];
            const paletteClass =
              MEDALLION_PALETTES[idx % MEDALLION_PALETTES.length];
            const numLabel = String(idx + 1).padStart(2, "0");
            const offsetClass = getColumnOffsetClass(idx, modules.length);
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={mod.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`relative z-10 group rounded-2xl bg-[#fbf9f4] border border-[#e3ded2] px-5 sm:px-6 pt-4 pb-5 flex flex-col justify-between transition-all duration-300 ${offsetClass} ${
                  isHovered
                    ? "-translate-y-1.5 shadow-[0_24px_42px_-12px_rgba(13,148,136,0.22),0_7px_0_0_#d5cfc1,inset_0_1px_2px_rgba(255,255,255,1)] border-[#0d9488]/45"
                    : "shadow-[0_16px_32px_-10px_rgba(24,33,44,0.16),0_5px_0_0_#e0dbd0,inset_0_1px_1px_rgba(255,255,255,0.95)]"
                }`}
              >
                <div>
                  {/* Card Top Header Row: Architectural Number + Tag */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-serif text-sm font-semibold text-[#8c816f] tabular-nums tracking-wide">
                      {numLabel}
                    </span>
                    <span className="text-[9px] font-bold tracking-[0.12em] uppercase text-[#666056] bg-[#f1eee5] px-2.5 py-0.5 rounded-full border border-[#e2ddd0]">
                      {mod.badge}
                    </span>
                  </div>

                  {/* Elevated Circular Icon Medallion */}
                  <div className="flex justify-center my-2">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_18px_rgba(15,23,42,0.24),inset_0_2px_3px_rgba(255,255,255,0.28)] group-hover:scale-110 transition-transform duration-300 ${paletteClass}`}
                    >
                      <IconComp className="w-6 h-6 stroke-[1.8]" />
                    </div>
                  </div>

                  {/* Centered Uppercase Title & Concise Copy */}
                  <h3 className="mt-3.5 text-center text-sm sm:text-[15px] font-extrabold tracking-[0.06em] uppercase text-[#141e2a] group-hover:text-[#0d9488] transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-center text-xs text-[#4f5863] leading-relaxed">
                    {mod.desc}
                  </p>

                  {/* Feature Checklist */}
                  {mod.points.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#ece7dc] space-y-1.5">
                      {mod.points.slice(0, 3).map((pt, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-start gap-2 text-[11.5px] font-medium text-[#2c3642]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#0d9488] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Subtle Card Footer Action */}
                {(mod.href || ctaHref).startsWith("/") ? (
                  <Link
                    href={mod.href || ctaHref}
                    className="mt-4 pt-2.5 border-t border-[#ece7dc]/80 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#165c53] hover:text-[#0d9488] transition-colors"
                  >
                    <span>
                      {ctaLabelPrefix} {mod.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <a
                    href={mod.href || ctaHref}
                    className="mt-4 pt-2.5 border-t border-[#ece7dc]/80 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#165c53] hover:text-[#0d9488] transition-colors"
                  >
                    <span>
                      {ctaLabelPrefix} {mod.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            );
          })}

          {/* Balance open corner cell for 6-module or 9-module grids */}
          {modules.length % 3 === 0 && (
            <div className="hidden lg:flex lg:translate-y-4 flex-col justify-center items-center text-center px-6 py-8 rounded-2xl border border-dashed border-[#d2cbb9] bg-[#ebe7dc]/45 z-10">
              <div className="flex items-center gap-2.5 w-32 mb-4">
                <div className="h-px flex-1 bg-[#b59352]/50" />
                <span className="inline-block w-2.5 h-2.5 rotate-45 border border-[#b59352] bg-[#faf8f2]" />
                <div className="h-px flex-1 bg-[#b59352]/50" />
              </div>
              <p className="text-base font-extrabold uppercase tracking-[0.14em] text-[#141e2a] leading-snug">
                {closingTitle}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6d665a] leading-relaxed">
                {closingSubtitle}
              </p>
            </div>
          )}
        </div>

        {children}

        {/* Closing System Motto + Bottom 4-Pillar Architectural Strip */}
        {showClosingFooter && (
          <div className="mt-14 lg:mt-16 space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              <div className="flex items-center gap-3">
                <span className="inline-block w-2.5 h-2.5 rotate-45 border border-[#b59352] bg-[#faf8f2]" />
                <div>
                  <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#16212e]">
                    {closingTitle}
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6d665a] mt-0.5">
                    {closingSubtitle}
                  </p>
                </div>
              </div>

              <a
                href={ctaHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#162332] hover:bg-[#0d9488] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>See All Modules Live</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 4-Pillar Frosted Ivory Bar (Focus / Align / Automate / Scale) */}
            <div className="rounded-2xl bg-[#fbf9f4]/90 backdrop-blur-md border border-[#ded8ca] shadow-[0_10px_28px_rgba(24,33,44,0.08)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e4dfd3]">
              {pillars.map((pillar, idx) => {
                const PillarIcon = MODULE_ICON_MAP[pillar.iconName] || GitMerge;
                return (
                  <div key={idx} className="p-4 sm:p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#f1eee5] border border-[#ded8ca] flex items-center justify-center text-[#1e3a2f] shrink-0">
                      <PillarIcon className="w-4 h-4 stroke-[1.8]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#141e29]">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-[#59626d] mt-1 leading-snug">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
