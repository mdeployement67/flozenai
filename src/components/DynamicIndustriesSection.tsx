"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  INITIAL_DYNAMIC_INDUSTRIES,
  DynamicIndustry,
  STORAGE_KEYS,
} from "@/lib/site-content";

interface DynamicIndustriesSectionProps {
  initialIndustries?: DynamicIndustry[];
  skipClientFetch?: boolean;
}

export default function DynamicIndustriesSection({
  initialIndustries,
  skipClientFetch = false,
}: DynamicIndustriesSectionProps) {
  const [industries, setIndustries] = useState<DynamicIndustry[]>(
    initialIndustries && initialIndustries.length > 0
      ? initialIndustries
      : INITIAL_DYNAMIC_INDUSTRIES
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!skipClientFetch) {
        fetch("/api/content")
          .then((res) => res.json())
          .then((json) => {
            if (json?.success && Array.isArray(json.data?.industries) && json.data.industries.length > 0) {
              setIndustries(json.data.industries);
              localStorage.setItem(STORAGE_KEYS.INDUSTRIES, JSON.stringify(json.data.industries));
            }
          })
          .catch(() => {
            const saved = localStorage.getItem(STORAGE_KEYS.INDUSTRIES);
            if (saved) {
              try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  setIndustries(parsed);
                }
              } catch {}
            }
          });
      }

      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === STORAGE_KEYS.INDUSTRIES && e.newValue) {
          try {
            setIndustries(JSON.parse(e.newValue));
          } catch {}
        }
      };
      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, [skipClientFetch]);

  const activeIndustries = industries
    .filter((ind) => ind.status === "active")
    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  const displayList =
    activeIndustries.length > 0 ? activeIndustries : INITIAL_DYNAMIC_INDUSTRIES;

  return (
    <section className="py-24 bg-[#e7e7e4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider neu-pill text-[#0FD4C0] border border-[#0FD4C0]/40 mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0FD4C0]" />
            <span>Deep Domain Specialization</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Tailored for Critical Indian Business Sectors
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Select your domain to see pre-configured workflows, statutory compliance automations, and live ROI metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayList.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="p-7 rounded-3xl neu-card hover:scale-[1.01] transition-all group block border border-white/60"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold neu-pressed-sm text-[#0FD4C0] px-3.5 py-1 rounded-full">
                  {ind.badge}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0FD4C0] group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-[#0FD4C0] transition-colors">
                {ind.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                {ind.heroHeadline}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-slate-200/60 text-xs">
                {ind.stats &&
                  ind.stats.slice(0, 2).map((st, i) => (
                    <div key={i}>
                      <span className="font-black text-slate-900 text-base sm:text-lg block">
                        {st.value}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {st.label}
                      </span>
                    </div>
                  ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
