"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Stethoscope,
  Glasses,
  Plane,
  Briefcase,
  Building2,
  Users,
} from "lucide-react";
import { useBrand } from "@/components/BrandContext";
import {
  INITIAL_DYNAMIC_PRODUCTS,
  DynamicProduct,
  STORAGE_KEYS,
} from "@/lib/site-content";

interface SmartScrollProductsProps {
  initialProducts?: DynamicProduct[];
  skipClientFetch?: boolean;
  mode?: "carousel" | "grid";
  selectedPlanSlug?: string;
  onSelectPlan?: (slug: string) => void;
}

export default function SmartScrollProducts({
  initialProducts,
  skipClientFetch = false,
  mode = "carousel",
  selectedPlanSlug,
  onSelectPlan,
}: SmartScrollProductsProps) {
  const { t } = useBrand();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const isProgrammaticWrapRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [products, setProducts] = useState<DynamicProduct[]>(
    initialProducts && initialProducts.length > 0 ? initialProducts : INITIAL_DYNAMIC_PRODUCTS
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Hydrate from server API only if not pre-hydrated via SSR
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!skipClientFetch) {
        fetch("/api/content")
          .then((res) => res.json())
          .then((json) => {
            if (json?.success && Array.isArray(json.data?.products) && json.data.products.length > 0) {
              setProducts(json.data.products);
              localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(json.data.products));
            }
          })
          .catch(() => {
            const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
            if (saved) {
              try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  setProducts(parsed);
                }
              } catch {}
            }
          });
      }

      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === STORAGE_KEYS.PRODUCTS && e.newValue) {
          try {
            setProducts(JSON.parse(e.newValue));
          } catch {}
        }
      };
      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, [skipClientFetch]);

  // Filter active products and sort by Admin sortOrder
  const activeProducts = products
    .filter((p) => p.status === "active")
    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  const displayList = activeProducts.length > 0 ? activeProducts : INITIAL_DYNAMIC_PRODUCTS;
  const totalCount = displayList.length;

  // Triple copy enables infinite smooth two-finger trackpad scroll in BOTH left and right directions
  const tripleList = [...displayList, ...displayList, ...displayList];

  const easeInOutQuart = (t: number) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

  const getStrideAndCycle = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || container.children.length < 2 || totalCount === 0) {
      return { stride: 300, totalCycle: 0 };
    }
    const first = container.children[0] as HTMLElement;
    const second = container.children[1] as HTMLElement;
    const stride = second.offsetLeft - first.offsetLeft;
    return { stride, totalCycle: stride * totalCount };
  }, [totalCount]);

  // Smooth Slow-In, Slow-Out horizontal glide to an exact card index/distance
  const animateToTarget = useCallback(
    (targetLeft: number, duration: number) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

      const startLeft = container.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) {
        isAnimatingRef.current = false;
        return;
      }

      const startTime = performance.now();
      isAnimatingRef.current = true;

      const step = (now: number) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        container.scrollLeft = startLeft + distance * easeInOutQuart(elapsed);

        if (elapsed < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          // Keep scroll position inside the middle copy cleanly
          const { stride, totalCycle } = getStrideAndCycle();
          if (totalCycle > 0) {
            isProgrammaticWrapRef.current = true;
            if (container.scrollLeft >= totalCycle * 2) {
              container.scrollLeft -= totalCycle;
            } else if (container.scrollLeft < totalCycle) {
              container.scrollLeft += totalCycle;
            }
            requestAnimationFrame(() => {
              isProgrammaticWrapRef.current = false;
            });
            const normalizedIdx =
              Math.round((container.scrollLeft - totalCycle) / stride) % totalCount;
            setActiveIndex((normalizedIdx + totalCount) % totalCount);
          }
          isAnimatingRef.current = false;
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    },
    [getStrideAndCycle, totalCount]
  );

  // Glide 1 exact card left/right with visible Slow-In, Slow-Out horizontal motion
  const glideByCards = useCallback(
    (cardDelta: number) => {
      const container = scrollContainerRef.current;
      if (!container || isAnimatingRef.current) return;

      const { stride, totalCycle } = getStrideAndCycle();
      if (stride <= 0 || totalCycle <= 0) return;

      const currentSlot = Math.round(container.scrollLeft / stride);
      const targetSlot = currentSlot + cardDelta;
      animateToTarget(targetSlot * stride, 1150);
    },
    [animateToTarget, getStrideAndCycle]
  );

  const jumpToProductIndex = (targetIdx: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const { stride, totalCycle } = getStrideAndCycle();
    if (stride <= 0 || totalCycle <= 0) return;
    animateToTarget(totalCycle + targetIdx * stride, 950);
  };

  // Start positioned cleanly at the start of the middle copy so left & right two-finger swipes both work seamlessly
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const initMiddle = () => {
      const { totalCycle } = getStrideAndCycle();
      if (totalCycle > 0) {
        isProgrammaticWrapRef.current = true;
        container.scrollLeft = totalCycle;
        requestAnimationFrame(() => {
          isProgrammaticWrapRef.current = false;
        });
      }
    };

    initMiddle();
    window.addEventListener("resize", initMiddle);
    return () => window.removeEventListener("resize", initMiddle);
  }, [getStrideAndCycle]);

  // Automatic Slow-In, Slow-Out glide every 3.6s
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPausedRef.current && !isAnimatingRef.current) {
        glideByCards(1);
      }
    }, 3600);

    return () => {
      clearInterval(interval);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [glideByCards]);

  // Handle native two-finger horizontal trackpad scroll / touch scroll seamlessly
  const handleNativeScroll = () => {
    if (isAnimatingRef.current || isProgrammaticWrapRef.current) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    const { stride, totalCycle } = getStrideAndCycle();
    if (stride <= 0 || totalCycle <= 0) return;

    // Seamless infinite boundary wrap during two-finger / touch scroll
    if (container.scrollLeft >= totalCycle * 2) {
      isProgrammaticWrapRef.current = true;
      container.scrollLeft -= totalCycle;
      requestAnimationFrame(() => {
        isProgrammaticWrapRef.current = false;
      });
    } else if (container.scrollLeft <= stride * 0.4) {
      isProgrammaticWrapRef.current = true;
      container.scrollLeft += totalCycle;
      requestAnimationFrame(() => {
        isProgrammaticWrapRef.current = false;
      });
    }

    const idx = Math.round((container.scrollLeft - totalCycle) / stride) % totalCount;
    setActiveIndex((idx + totalCount) % totalCount);

    // Pause auto-scroll while user scrolls with two fingers, then gently snap to nearest whole 4 cards
    isPausedRef.current = true;
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

    snapTimerRef.current = setTimeout(() => {
      if (!scrollContainerRef.current) return;
      const currentLeft = scrollContainerRef.current.scrollLeft;
      const nearestSlotLeft = Math.round(currentLeft / stride) * stride;
      if (Math.abs(nearestSlotLeft - currentLeft) > 3) {
        animateToTarget(nearestSlotLeft, 420);
      }
    }, 450);

    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 1800);
  };

  const getProductIcon = (slug: string) => {
    switch (slug) {
      case "manufacturing-erp":
        return <Factory className="w-6 h-6 text-cyan-600" />;
      case "healthcare-crm":
        return <Stethoscope className="w-6 h-6 text-teal-600" />;
      case "optical-crm":
        return <Glasses className="w-6 h-6 text-indigo-600" />;
      case "travel-crm":
        return <Plane className="w-6 h-6 text-amber-600" />;
      case "corporate-sales-crm":
      case "b2b-field-sales-crm":
        return <Briefcase className="w-6 h-6 text-blue-600" />;
      case "real-estate-crm":
        return <Building2 className="w-6 h-6 text-emerald-600" />;
      case "hrms-payroll":
        return <Users className="w-6 h-6 text-violet-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-600" />;
    }
  };

  const renderPlatformCard = (prod: DynamicProduct, key: string, cardClassName: string) => {
    const isSelected = selectedPlanSlug === prod.slug;
    const productHref = prod.slug === "real-estate-crm" ? "/products/real-estate-crm" : `/products/${prod.slug}`;
    return (
      <div
        key={key}
        className={`${cardClassName} neu-card rounded-3xl p-5 flex flex-col justify-between border transition-all duration-500 ease-in-out group ${
          isSelected
            ? "border-[#0FD4C0] ring-2 ring-[#0FD4C0]/35 shadow-2xl -translate-y-1"
            : "border-white/85 hover:shadow-2xl hover:-translate-y-1.5"
        }`}
      >
        <div>
          {/* Icon & Badge Header */}
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="p-2.5 rounded-2xl neu-pill group-hover:scale-105 transition-transform">
              {getProductIcon(prod.slug)}
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider neu-pressed-sm text-[#0FD4C0] truncate max-w-[155px]">
              {t(prod.badge)}
            </span>
          </div>

          {/* Title & Tagline */}
          <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug">
            {t(prod.name)}
          </h3>
          <p className="text-xs font-bold text-[#0baaa0] mt-1 leading-snug">
            {t(prod.tagline)}
          </p>

          {/* Summary */}
          <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed line-clamp-2">
            {t(prod.description)}
          </p>

          {/* Core Real Capabilities */}
          <div className="mt-4 space-y-2 pt-3.5 border-t border-slate-200/70">
            {prod.features &&
              prod.features.slice(0, mode === "grid" ? 5 : 3).map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-slate-800 font-semibold"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0FD4C0] shrink-0 mt-0.5" />
                  <span className="leading-snug">{t(feat)}</span>
                </div>
              ))}
          </div>

          {/* ROI Metric Chip */}
          {prod.metrics && prod.metrics[0] && (
            <div className="mt-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-xl neu-pressed-sm text-xs font-medium text-slate-700">
              <span className="font-black text-[#0baaa0] text-xs sm:text-sm">
                {prod.metrics[0].value}
              </span>
              <span className="text-[11px] truncate">{t(prod.metrics[0].label)}</span>
            </div>
          )}
        </div>

        {/* Card Footer: Starting Price + Action CTA */}
        <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
              Starting at
            </span>
            <span className="text-sm sm:text-base font-black text-slate-900">
              {prod.priceStarting}
            </span>
          </div>
          {onSelectPlan ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectPlan(prod.slug)}
                className="px-3.5 py-2 rounded-full neu-btn-primary inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <Link
                href={productHref}
                className="px-3 py-2 rounded-full neu-btn inline-flex items-center text-[11px] font-bold text-slate-700 hover:text-[#0FD4C0] transition-colors"
              >
                Explore
              </Link>
            </div>
          ) : (
            <Link
              href={productHref}
              className="px-3.5 py-2 rounded-full neu-btn inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0FD4C0] transition-colors"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0FD4C0]" />
            </Link>
          )}
        </div>
      </div>
    );
  };

  if (mode === "grid") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 my-12">
        {displayList.map((prod) =>
          renderPlatformCard(prod, prod.slug, "w-full")
        )}
      </div>
    );
  }

  return (
    <section className="py-24 bg-[#e7e7e4] overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title and Left/Right Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider neu-pill text-[#0FD4C0] border border-[#0FD4C0]/40 mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0FD4C0]" />
              <span>Real Enterprise Modules &bull; Verified Industry Workflows</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Six Purpose-Built Platforms. One Unified AI Foundation.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t(
                "Each Flowzen module is built to solve the nuanced operational headaches of specific industries — without the bloat of generic Western software."
              )}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => glideByCards(-1)}
              aria-label="Scroll Left"
              className="w-12 h-12 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-slate-950 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => glideByCards(1)}
              aria-label="Scroll Right"
              className="w-12 h-12 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-slate-950 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH HORIZONTAL TRACK (SUPPORTS TWO-FINGER SCROLL + VISIBLE SLOW-IN/SLOW-OUT GLIDE) */}
      <div
        className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 relative"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          isPausedRef.current = false;
        }}
      >
        <div
          ref={scrollContainerRef}
          onScroll={handleNativeScroll}
          className="flex flex-row items-stretch gap-4 lg:gap-5 overflow-x-auto no-scrollbar px-2 py-6 touch-pan-x"
        >
          {tripleList.map((prod, index) =>
            renderPlatformCard(
              prod,
              `${prod.slug}-${index}`,
              "w-[calc(100%-16px)] sm:w-[calc((100%-32px)/2)] lg:w-[calc((100%-76px)/4)] shrink-0"
            )
          )}
        </div>

        {/* Slide Progress Dots */}
        {totalCount > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {displayList.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-label={`Scroll to ${item.name}`}
                  onClick={() => jumpToProductIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-8 bg-[#0aa898] shadow-xs"
                      : "w-2 bg-slate-400/60 hover:bg-slate-600"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
