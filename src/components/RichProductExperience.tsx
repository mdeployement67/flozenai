import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  BarChart3,
  Users,
  Bot,
  TrendingUp,
  Network,
  Cpu,
  FileText,
  CreditCard,
  Bell,
  Eye,
  Target,
  Fingerprint,
  Server,
  RefreshCw,
  Lock,
  Smartphone,
  Video,
  AlertTriangle,
  Calendar,
  CalendarCheck,
  Star,
  Globe,
  Package,
  Layers,
  Activity,
  Building2,
  HeartPulse,
  Factory,
  Car,
  Briefcase,
  Clipboard,
  Settings,
  Check,
  X,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ChaosHubBoard from "@/components/ChaosHubBoard";
import ConnectedModulesBoard from "@/components/ConnectedModulesBoard";
import HomeConsultationSection from "@/components/HomeConsultationSection";
import HomeFaqSection from "@/components/HomeFaqSection";
import OmnichannelAndVoiceShowcase from "@/components/OmnichannelAndVoiceShowcase";
import RealEstateSalesCycle from "@/components/RealEstateSalesCycle";
import ProductInteractiveShowcase from "@/components/ProductInteractiveShowcase";
import SmartScrollProducts from "@/components/SmartScrollProducts";
import { SoftwareAppSchema, FaqSchema } from "@/components/SchemaMarkup";
import type { ProductItem, IndustryItem } from "@/lib/seo-data";
import {
  PRODUCT_RICH_EXTENSIONS,
  getMergedModules,
} from "@/lib/product-rich-sections";
import {
  GENERATED_LOCATION_SEO_PAGES,
  type GeneratedLocationSeoPage,
} from "@/lib/seo-locations";
import { readSiteContent } from "@/lib/content-store";
import { applyBrandDeep, getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  ShieldCheck,
  BarChart3,
  Zap,
  Users,
  Bot,
  TrendingUp,
  Network,
  Cpu,
  FileText,
  CreditCard,
  Bell,
  Eye,
  Target,
  Fingerprint,
  Server,
  RefreshCw,
  Lock,
  Smartphone,
  Video,
  AlertTriangle,
  Calendar,
  CalendarCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Star,
  Globe,
  Package,
  Layers,
  Activity,
  Building2,
  HeartPulse,
  Factory,
  Car,
  Briefcase,
  Clipboard,
  Settings,
};

interface RichProductExperienceProps {
  product: ProductItem;
  industryContext?: IndustryItem | null;
  locationOverride?: GeneratedLocationSeoPage | null;
  relatedProducts?: ProductItem[];
  breadcrumbItems: { name: string; url: string }[];
  canonicalPath: string;
}

export default async function RichProductExperience({
  product,
  industryContext,
  locationOverride,
  relatedProducts = [],
  breadcrumbItems,
  canonicalPath,
}: RichProductExperienceProps) {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const baseUrl = getBaseUrl();
  const rawExt =
    PRODUCT_RICH_EXTENSIONS[product.slug] ||
    PRODUCT_RICH_EXTENSIONS["corporate-sales-crm"];
  const ext = applyBrandDeep(rawExt, settings);
  const allModules = applyBrandDeep(getMergedModules(product), settings);
  const heroColor = product.heroColor || "#0FD4C0";
  const cityPagesForProduct = applyBrandDeep(
    GENERATED_LOCATION_SEO_PAGES.filter((lp) => lp.productSlug === product.slug),
    settings
  );

  const isRichLongDesc = Boolean(
    product.longDescription && /<[a-z][\s\S]*>/i.test(product.longDescription)
  );
  const longDescParagraphs =
    !isRichLongDesc && product.longDescription
      ? product.longDescription.split("\n\n").filter(Boolean)
      : [];

  // Merge industry FAQs and location FAQs cleanly without duplicates
  const combinedFaqs = [...(product.faqs || [])];
  if (locationOverride?.localFaq) {
    combinedFaqs.unshift(locationOverride.localFaq);
  }
  if (industryContext?.faqs) {
    const existingQ = new Set(combinedFaqs.map((f) => f.q.toLowerCase()));
    for (const indFaq of industryContext.faqs) {
      if (!existingQ.has(indFaq.q.toLowerCase())) {
        combinedFaqs.push(indFaq);
      }
    }
  }

  const heroTitle = locationOverride
    ? locationOverride.h1Title
    : industryContext
    ? industryContext.heroHeadline
    : product.name;
  const heroDesc = locationOverride
    ? locationOverride.localContextParagraph
    : industryContext
    ? industryContext.heroSubheadline
    : product.description;
  const heroBadge = locationOverride
    ? `${locationOverride.locationName.toUpperCase()} • ${product.badge.toUpperCase()}`
    : industryContext
    ? `${industryContext.badge.toUpperCase()} • ${product.badge.toUpperCase()}`
    : product.badge.toUpperCase();
  const heroStats = industryContext?.stats?.length
    ? industryContext.stats
    : product.metrics;

  return (
    <div className="min-h-screen bg-[#040816] text-white selection:bg-[#0FD4C0] selection:text-slate-950">
      <SoftwareAppSchema
        name={product.name}
        category={product.category}
        priceStarting={product.priceStarting}
        url={`${baseUrl}${canonicalPath}`}
        description={product.description}
      />
      {combinedFaqs.length > 0 && <FaqSchema faqs={combinedFaqs} />}

      {/* 1. HERO SECTION + INTERACTIVE APP LIFECYCLE WINDOW (Light Neumorphic Theme) */}
      <section className="relative pt-24 sm:pt-28 pb-16 md:pb-24 overflow-hidden bg-[#e7e7e4] text-slate-900 border-b border-slate-300/60">
        <div
          className="absolute top-1/4 left-1/4 w-[550px] h-[550px] rounded-full blur-[160px] pointer-events-none opacity-15"
          style={{ background: heroColor }}
        />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#0FD4C0]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-4">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill border border-[#0FD4C0]/40 text-xs font-bold text-teal-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{heroBadge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.12]">
                {heroTitle}
              </h1>

              <p className="text-base sm:text-lg font-bold text-teal-700">
                {product.tagline}
              </p>

              {/<[a-z][\s\S]*>/i.test(heroDesc) ? (
                <div
                  className="blog-rich-content max-w-xl"
                  dangerouslySetInnerHTML={{ __html: heroDesc }}
                />
              ) : (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {heroDesc}
                </p>
              )}

              {industryContext?.targetAudience && (
                <div className="p-3.5 rounded-2xl bg-white/90 border border-slate-200/80 text-xs text-slate-700 flex items-center gap-3 shadow-xs">
                  <Building2 className="w-5 h-5 text-[#0aa898] shrink-0" />
                  <div>
                    <strong className="text-slate-950">Tailored For:</strong>{" "}
                    {industryContext.targetAudience}
                  </div>
                </div>
              )}

              {locationOverride && (
                <div className="p-3.5 rounded-2xl bg-white/90 border border-emerald-300/70 text-xs text-slate-700 flex items-center gap-3 shadow-xs">
                  <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <strong className="text-slate-950">Local Deployment Hubs ({locationOverride.locationName}):</strong>{" "}
                    {locationOverride.localHubs} &bull; {locationOverride.complianceHighlight}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#demo-form"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-[#0FD4C0] hover:from-emerald-400 hover:to-[#0bd4c0] text-slate-950 font-black text-sm shadow-[0_12px_28px_-6px_rgba(15,212,192,0.45)] transition-all flex items-center gap-2 group"
                >
                  <span>Request a Free Live Demo</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  href="/pricing"
                  className="px-6 py-4 rounded-xl neu-card hover:scale-[1.02] border border-white text-sm font-bold text-slate-800 transition-all"
                >
                  Starting {product.priceStarting}
                </Link>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
                {heroStats.slice(0, 3).map((metric, idx) => (
                  <div key={idx}>
                    <div
                      className={`text-xl sm:text-2xl font-black ${
                        idx === 0
                          ? "text-slate-950"
                          : idx === 1
                          ? "text-emerald-600"
                          : "text-teal-700"
                      }`}
                    >
                      {metric.value}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Light Neumorphic Live App Lifecycle Window */}
            <div className="lg:col-span-6">
              <div className="neu-card-lg bg-white/90 rounded-3xl border border-white p-5 sm:p-7 backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-[11px] text-slate-500">
                      {ext.heroMockup.urlLabel}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold bg-cyan-50 text-teal-700 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                    {ext.heroMockup.liveBadge}
                  </span>
                </div>

                <div className="mt-5 space-y-6">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-950">
                      {ext.heroMockup.windowTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ext.heroMockup.windowSubtitle}
                    </p>
                  </div>

                  {/* 5-Stage Lifecycle Grid */}
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {ext.heroMockup.lifecycleStages.map((s) => {
                      const lightNoteColor = s.noteColor
                        .replace("text-emerald-400", "text-emerald-600")
                        .replace("text-cyan-400", "text-cyan-700")
                        .replace("text-blue-400", "text-blue-600")
                        .replace("text-amber-400", "text-amber-600");
                      return (
                        <div
                          key={s.stage}
                          className="p-2.5 rounded-xl bg-[#e7e7e4] border border-white shadow-xs"
                        >
                          <div className="text-[10px] text-slate-500 font-bold uppercase truncate">
                            {s.stage}
                          </div>
                          <div className="text-xs font-black text-slate-950 mt-1">
                            {s.value}
                          </div>
                          <div className={`text-[9px] font-bold ${lightNoteColor}`}>
                            {s.note}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Efficiency Bars & Record Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        {ext.heroMockup.efficiencyHeading}
                      </div>
                      <div className="space-y-2 text-xs">
                        {ext.heroMockup.efficiencyBars.map((bar) => {
                          const lightBarText = bar.textClass
                            .replace("text-emerald-400", "text-emerald-600")
                            .replace("text-cyan-400", "text-cyan-700");
                          return (
                            <div key={bar.label}>
                              <div className="flex justify-between text-slate-700 pt-1">
                                <span>{bar.label}</span>
                                <span className={`font-bold ${lightBarText}`}>
                                  {bar.valueLabel}
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
                                <div
                                  className={`${bar.barClass} h-full`}
                                  style={{ width: `${bar.percent}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-1.5 text-xs text-slate-700">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        {ext.heroMockup.recordHeading}
                      </div>
                      {ext.heroMockup.recordItems.map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.dotClass}`}
                          />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE CHAOS WE REPLACE (Tactile 3D Connected Architectural Hub) */}
      <ChaosHubBoard
        eyebrow={ext.chaosSection.eyebrow}
        headlineLines={ext.chaosSection.headlineLines}
        headlineAccent={ext.chaosSection.headlineAccent}
        description={ext.chaosSection.description}
        fixSummary={ext.chaosSection.fixSummary}
        teamTitle={ext.chaosSection.teamTitle}
        teamSubtitle={ext.chaosSection.teamSubtitle}
        teamAlert={ext.chaosSection.teamAlert}
        alerts={ext.chaosSection.floatingAlerts.map((a) => ({
          source: a.source,
          title: a.title,
          subtitle: a.subtitle,
          dotClass: a.dotClass,
        }))}
        stickyNote={ext.chaosSection.stickyNote}
      />

      {/* 2B. 5-STEP REAL ESTATE SALES LIFECYCLE (For Real Estate & Regional Real Estate Pages) */}
      {product.slug === "real-estate-crm" && <RealEstateSalesCycle />}

      {/* 3. INDUSTRY BOTTLENECKS -> FLOWZEN FIXES (When on Industry page) */}
      {industryContext?.challenges && industryContext.challenges.length > 0 && (
        <section className="py-20 bg-[#040816] border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-800/60 text-xs font-bold text-emerald-400 mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PROBLEM VS {brand.toUpperCase()} FIX &bull; {industryContext.shortTitle.toUpperCase()}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Solving Real {industryContext.shortTitle} Bottlenecks
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {industryContext.challenges.map((c, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl p-6 bg-[#091126] border border-slate-800 space-y-4 shadow-xl"
                >
                  <div className="flex items-start gap-2.5 text-xs text-rose-200 bg-rose-950/60 p-4 rounded-2xl border border-rose-800/60">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-rose-300 mb-1">
                        The Bottleneck:
                      </strong>
                      <span>{c.problem}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-emerald-100 bg-emerald-950/50 p-4 rounded-2xl border border-emerald-800/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-emerald-300 mb-1">
                        The {brand} Automation:
                      </strong>
                      <span>{c.solution}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. PRODUCT-SPECIFIC ANIMATED INTERACTIVE SIMULATOR */}
      <ProductInteractiveShowcase
        productSlug={product.slug}
        productName={product.name}
      />

      {/* 5. COMPLETE CORE FEATURES & CAPABILITIES CHECKLIST (Mandatory per product) */}
      <section className="py-20 bg-[#e7e7e4] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full neu-pill text-xs font-black uppercase tracking-widest text-[#0baaa0] mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Included Core Features</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Every Feature Built into{" "}
              <span className="text-[#0baaa0]">{product.name}</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Zero pricey add-on surprises — every essential workflow ships enabled out of the box.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.features.map((feat, idx) => (
              <div
                key={idx}
                className="neu-card p-6 rounded-2xl flex items-start gap-3.5 hover:scale-[1.02] transition-transform border border-white/80"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0FD4C0]/15 flex items-center justify-center shrink-0 text-[#0baaa0]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-800 leading-snug">
                  {feat}
                </div>
              </div>
            ))}

            {industryContext?.features?.map((indFeat, idx) => (
              <div
                key={`ind-${idx}`}
                className="neu-card p-6 rounded-2xl flex flex-col gap-2 hover:scale-[1.02] transition-transform border border-cyan-200/70"
              >
                <div className="flex items-center gap-2 text-[#0baaa0] font-black text-sm">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{indFeat.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{indFeat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONNECTED MODULES ARCHITECTURAL BOARD */}
      {allModules.length > 0 && (
        <ConnectedModulesBoard
          badgeText="EVERY MODULE YOUR TEAM NEEDS"
          headlinePrimary={`${allModules.length} Connected Modules. One AI-Native Suite.`}
          headlineEmphasis="Zero Silos."
          motto="EVERY MODULE MATTERS. TOGETHER, THEY ELIMINATE SILOS."
          subtitle="Every department shares the same live source of truth — zero duplicate spreadsheets."
          modules={allModules.map((mod) => ({
            id: mod.id,
            title: mod.title,
            badge: mod.badge,
            desc: mod.desc,
            iconName: mod.icon,
            points: mod.points,
          }))}
          ctaHref="#demo-form"
        />
      )}

      {/* 7. PURPOSE-BUILT INDIAN WORKFLOWS (Light Theme) */}
      <section className="py-24 bg-[#F8FAF9] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-slate-900 tracking-tight">
              Purpose-Built for Indian {industryContext?.shortTitle || product.category} Workflows
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Engineered around Indian GST compliance, WhatsApp habits, and practical ground realities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ext.workflowCards.map((w, idx) => {
              const IconComp = ICON_MAP[w.icon] || Sparkles;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-emerald-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-5px_rgba(16,185,129,0.15)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {w.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{w.desc}</p>
                  </div>
                  <a
                    href="#demo-form"
                    className="mt-6 pt-3 text-xs font-bold text-emerald-600 hover:text-emerald-800 flex items-center gap-1.5 transition-colors border-t border-slate-100"
                  >
                    <span>Explore workflow</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. BUILT FOR A BIGGER TOMORROW IMPACT BANNER */}
      <section className="py-24 bg-[#030611] relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 via-slate-950 to-blue-950/30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-xs font-bold text-emerald-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{ext.tomorrowBanner.eyebrow}</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            {ext.tomorrowBanner.headlineLine1} <br />
            <span className="italic bg-gradient-to-r from-emerald-400 via-teal-300 to-[#0FD4C0] bg-clip-text text-transparent">
              {ext.tomorrowBanner.headlineAccent}
            </span>
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            {ext.tomorrowBanner.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demo-form"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-[#0FD4C0] text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all"
            >
              {ext.tomorrowBanner.ctaLabel} &rarr;
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-12 text-xs font-mono font-bold text-slate-400 uppercase">
            {ext.tomorrowBanner.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE FLOWZEN (6 Trust Pillars) */}
      {product.whyChoose && product.whyChoose.length > 0 && (
        <section className="py-20 bg-[#e7e7e4] text-slate-900 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="neu-pill text-xs font-black uppercase tracking-widest text-[#0baaa0] px-4 py-1.5 mb-4 inline-block">
                Why Choose {brand}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
                Why Leading Businesses Switch to{" "}
                <span className="text-[#0baaa0]">{product.name}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.whyChoose.map((item, i) => {
                const IconComp = ICON_MAP[item.icon] || ShieldCheck;
                return (
                  <div
                    key={i}
                    className="neu-card p-7 rounded-3xl hover:scale-[1.02] transition-transform border border-white/80"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#0FD4C0]/15 flex items-center justify-center mb-5 text-[#0baaa0]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 10. 4-COLUMN COMPARISON TABLE: Spreadsheets vs Generic Tools vs Flowzen */}
      <section className="py-24 bg-[#F8FAF9] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-slate-900 tracking-tight">
              Spreadsheets vs Generic Software vs {brand}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              See why high-growth Indian teams outgrow manual registers and legacy tools.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    <th className="p-5 sm:p-6 font-semibold">CAPABILITY</th>
                    <th className="p-5 sm:p-6 text-slate-700">EXCEL / PAPER REGISTERS</th>
                    <th className="p-5 sm:p-6 text-slate-700">
                      LEGACY / GENERIC SOFTWARE ({product.comparisonTable?.[0]?.competitorLabel || "Others"})
                    </th>
                    <th className="p-5 sm:p-6 text-emerald-800 bg-emerald-50/70 border-l border-emerald-100 font-extrabold">
                      {product.name.toUpperCase()}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ext.detailedComparison.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-5 sm:p-6 font-bold text-slate-900 whitespace-nowrap sm:whitespace-normal">
                        {row.capability}
                      </td>
                      <td className="p-5 sm:p-6 text-slate-600">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                            <X className="w-3.5 h-3.5 text-rose-500" />
                          </div>
                          <span>{row.excel}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 text-slate-600">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                          </div>
                          <span>{row.generic}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 bg-emerald-50/40 border-l border-emerald-100 text-emerald-950 font-semibold">
                        <div className="flex items-center gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          </div>
                          <span>{row.flowzen}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 11. OMNICHANNEL TELEPHONY & AI WHATSAPP SHOWCASE */}
      <div id="features-showcase" className="bg-[#e7e7e4] text-slate-900">
        <OmnichannelAndVoiceShowcase />
      </div>

      {/* 12. DEEP SEO GUIDE, AUDIENCE, INTEGRATIONS & FAQS */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Long Description (Plain Paragraphs or Unlimited CKEditor Rich HTML) */}
          {(isRichLongDesc || longDescParagraphs.length > 0) && (
            <div className="rounded-3xl bg-[#f8fafc] border border-slate-200 p-8 sm:p-12">
              <span className="text-xs font-black uppercase tracking-widest text-[#0baaa0] mb-2 block">
                Complete Architecture Guide
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-950 mb-6">
                Inside {product.name}
              </h2>
              {isRichLongDesc ? (
                <div
                  className="blog-rich-content max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.longDescription }}
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {longDescParagraphs.map((para, idx) => (
                    <p key={idx} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Audience + Industries + Integrations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.targetAudience && product.targetAudience.length > 0 && (
              <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200">
                <h3 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#0baaa0]" />
                  Who Uses This Platform
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.targetAudience.map((a) => (
                    <span
                      key={a}
                      className="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.industries && product.industries.length > 0 && (
              <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200">
                <h3 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#0baaa0]" />
                  Sectors &amp; Verticals
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.industries.map((ind) => (
                    <span
                      key={ind}
                      className="px-3 py-1.5 rounded-xl bg-white text-slate-700 border border-slate-200 text-xs font-bold"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.integrations && product.integrations.length > 0 && (
              <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200">
                <h3 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                  <Network className="w-5 h-5 text-[#0baaa0]" />
                  Native Integrations
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.integrations.map((intg) => (
                    <span
                      key={intg}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold"
                    >
                      {intg}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Related Connected Modules on Industry Page */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-black text-slate-950 mb-6">
                Connected {brand} Suites Recommended Together
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProducts.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={
                      rp.slug === "real-estate-crm"
                        ? "/products/real-estate-crm"
                        : `/products/${rp.slug}`
                    }
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#0FD4C0] hover:shadow-lg transition-all group block"
                  >
                    <span className="text-[10px] font-bold text-teal-700 uppercase bg-teal-50 px-2.5 py-0.5 rounded">
                      {rp.badge}
                    </span>
                    <h3 className="text-base font-black text-slate-900 group-hover:text-[#0baaa0] mt-2">
                      {rp.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {rp.tagline}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#0baaa0]">
                      <span>Explore Full Suite</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Location Coverage & Multi-City SEO Links */}
          {cityPagesForProduct.length > 0 && (
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#0baaa0] block mb-1">
                    Regional &amp; Global Coverage
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                    {product.name} — Available Across India, USA &amp; Dubai
                  </h2>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Cloud &amp; On-Premise Deployments
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cityPagesForProduct.map((lp) => (
                  <Link
                    key={lp.slug}
                    href={`/solutions/${lp.slug}`}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      locationOverride?.slug === lp.slug
                        ? "bg-[#0FD4C0] text-slate-950 border-[#0FD4C0]"
                        : "bg-white text-slate-700 border-slate-200 hover:border-[#0FD4C0] hover:text-[#0baaa0]"
                    }`}
                  >
                    {product.name.replace(new RegExp(`^${brand}\\s+`, "i"), "").replace(/^Flowzen\s+/i, "")} in {lp.locationName}
                  </Link>
                ))}
              </div>

              {(locationOverride?.keywords || product.seoKeywords)?.length ? (
                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                  {(locationOverride?.keywords || product.seoKeywords || []).slice(0, 12).map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-500"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* 12B. HOMEPAGE 4-CARD PRODUCT SHOWCASE CAROUSEL */}
      <SmartScrollProducts />

      {/* 13. CONSULTATION & DEMO FORM SUITE (Homepage Tailored Walkthrough + DemoForm) */}
      <HomeConsultationSection
        sectionId="demo-form"
        headline={`See How ${product.name} Fits Your Exact Operations`}
        subheadline={`In this 30-minute focused consultation for ${product.name}, our solution architect will showcase:`}
        prototypeText={`See your actual ${product.category} workflows, WhatsApp templates, and dashboards tailored live.`}
        productPreselect={product.slug}
        industryPreselect={industryContext?.slug}
        formTitle={`Schedule a ${product.name} Live Demo`}
        formSubtitle="Fill in your company details below and our solution architect will contact you."
      />

      {/* 14. FAQ ACCORDION (Homepage Neumorphic Design) */}
      <HomeFaqSection
        faqs={combinedFaqs}
        subtitle={`Everything teams ask about ${product.name} licensing, WhatsApp automation, and deployment.`}
      />
    </div>
  );
}
