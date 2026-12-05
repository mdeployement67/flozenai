"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import TechGridBackground3D from "./TechGridBackground3D";
import { INITIAL_HERO, HeroContent, STORAGE_KEYS } from "@/lib/site-content";

interface DynamicHeroSectionProps {
  initialHero?: HeroContent;
  skipClientFetch?: boolean;
}

export default function DynamicHeroSection({
  initialHero,
  skipClientFetch = false,
}: DynamicHeroSectionProps) {
  const [hero, setHero] = useState<HeroContent>(initialHero || INITIAL_HERO);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { rootMargin: "200px" }
    );
    observer.observe(vid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!skipClientFetch) {
        fetch("/api/content")
          .then((res) => res.json())
          .then((json) => {
            if (json?.success && json.data?.hero) {
              setHero((prev) => ({ ...prev, ...json.data.hero }));
              localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(json.data.hero));
            }
          })
          .catch(() => {
            const saved = localStorage.getItem(STORAGE_KEYS.HERO);
            if (saved) {
              try {
                const parsed = JSON.parse(saved);
                setHero((prev) => ({ ...prev, ...parsed }));
              } catch {}
            }
          });
      }

      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === STORAGE_KEYS.HERO && e.newValue) {
          try {
            setHero(JSON.parse(e.newValue));
          } catch {}
        }
      };
      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, [skipClientFetch]);

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-4.5rem)] flex items-center py-4 sm:py-6 bg-[#e7e7e4]">
      {/* 3D 360-Degree Animated Rotating White Technology Grid */}
      <TechGridBackground3D />

      {/* Subtle Neumorphic Grey Background Contour */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(15,212,192,0.06),transparent)] pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Borderless Video Showcase (~10% smaller height & width) */}
          <div className="lg:col-span-6 w-full order-2 lg:order-1">
            <div className="relative w-full h-[270px] sm:h-[360px] lg:h-[430px] xl:h-[485px] rounded-3xl overflow-hidden bg-slate-950 shadow-2xl">
              <video
                ref={videoRef}
                loop
                muted
                playsInline
                disablePictureInPicture
                preload="none"
                poster="/images/flowzen-crm-lead-pipeline.png"
                className="w-full h-full object-cover block pointer-events-none select-none"
              >
                <source src="/videos/flowzen-intro.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-6 text-left space-y-4 order-1 lg:order-2">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider text-slate-900 neu-pill border border-[#0FD4C0]/40">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0FD4C0] shadow-xs shadow-[#0FD4C0]"></span>
              <span>{hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[46px] font-black text-slate-950 tracking-tight leading-[1.08] uppercase">
              {hero.headline_line1}{" "}
              <span className="text-[#0FD4C0] block mt-1 drop-shadow-xs">
                {hero.headline_line2}
              </span>
            </h1>

            {/* Subheadline with Recessed Neumorphic Panel */}
            <div className="neu-pressed rounded-2xl p-4 sm:p-5 border-l-4 border-[#0FD4C0]">
              <p className="text-xs sm:text-sm lg:text-[14px] font-semibold text-slate-800 leading-relaxed max-w-xl">
                {hero.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={hero.cta_secondary_link || "/products"}
                className="px-6 py-3 rounded-full neu-btn text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-3 cursor-pointer"
              >
                <span>{hero.cta_secondary_text || "Explore Flowzen"}</span>
                <span className="w-5 h-5 rounded-full neu-pill flex items-center justify-center text-[#0FD4C0] text-[9px] font-black">
                  ▶
                </span>
              </Link>

              <Link
                href={hero.cta_primary_link || "#demo-section"}
                className="px-7 py-3 rounded-full neu-btn-primary text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <span>{hero.cta_primary_text || "Schedule Live Demo"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Trust Highlights Grid */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {hero.trust_items &&
                hero.trust_items.map((item, idx) => (
                  <div
                    key={idx}
                    className="neu-card-sm rounded-2xl p-3 flex items-center gap-2.5"
                  >
                    {idx === 0 && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {idx === 1 && (
                      <ShieldCheck className="w-4 h-4 text-[#0FD4C0] shrink-0" />
                    )}
                    {idx === 2 && (
                      <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                    {idx >= 3 && (
                      <CheckCircle2 className="w-4 h-4 text-[#0FD4C0] shrink-0" />
                    )}
                    <div>
                      <div className="text-xs font-bold text-slate-900 leading-tight">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
