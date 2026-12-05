import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Factory, Activity, Plane, Building2, Sparkles } from "lucide-react";
import VideoHeroSection from "@/components/VideoHeroSection";
import DynamicHeroSection from "@/components/DynamicHeroSection";
import AiGrowthShowcase from "@/components/AiGrowthShowcase";
import { FaqSchema } from "@/components/SchemaMarkup";
import { getBrandedSiteContent, getBrandedAiSeoPages } from "@/lib/content-store";
import { applyBrandDeep } from "@/lib/brand";

export const revalidate = 3600;

const SmartScrollProducts = dynamic(() => import("@/components/SmartScrollProducts"));
const OmnichannelAndVoiceShowcase = dynamic(() => import("@/components/OmnichannelAndVoiceShowcase"));
const AiPoweredSolutionsSection = dynamic(() => import("@/components/AiPoweredSolutionsSection"));
const TechnologiesWeMaster = dynamic(() => import("@/components/TechnologiesWeMaster"));
const CrmImplementationRoadmap = dynamic(() => import("@/components/CrmImplementationRoadmap"));
const FlowzenDashboardShowcase = dynamic(() => import("@/components/FlowzenDashboardShowcase"));
const ReviewsSection = dynamic(() => import("@/components/ReviewsSection"));
const HomeConsultationSection = dynamic(() => import("@/components/HomeConsultationSection"));
const HomeFaqSection = dynamic(() => import("@/components/HomeFaqSection"));

export default async function HomePage() {
  const [siteContent, aiSeoPages] = await Promise.all([
    getBrandedSiteContent(),
    getBrandedAiSeoPages(),
  ]);

  const rawHomeFaqs = [
    {
      q: "What makes Flowzen different from traditional global ERP and CRM software?",
      a: "Flowzen is designed from the ground up for Indian business realities. It includes native GST e-Invoicing, E-Way bills, multi-level BOM for Indian job-work, WhatsApp Business API automation, and seamless UPI payment links without requiring expensive third-party integrations.",
    },
    {
      q: "Can Flowzen be deployed on our local private servers (on-premise)?",
      a: "Yes. In addition to our high-availability cloud hosting on Indian datacenters, we offer on-premise hybrid enterprise deployments for manufacturing plants and healthcare institutions with dedicated data security needs.",
    },
    {
      q: "How does Flowzen's AI improve employee productivity?",
      a: "Our integrated AI models automatically extract leads from webhooks and ads, summarize customer call discussions, generate instant multi-language WhatsApp quotes, predict inventory stockouts, and score deal win probabilities.",
    },
    {
      q: "Is Flowzen compliant with Indian GST laws and MCA audit trails?",
      a: "Yes, Flowzen is 100% compliant with Indian tax mandates, supporting IRN e-invoicing with QR codes, GSTR-1 & GSTR-3B reconciliation, and tamper-proof audit logs.",
    },
    {
      q: "How quickly can our team migrate from existing Excel spreadsheets or Tally?",
      a: "Our dedicated onboarding team imports your existing customer databases, product catalogs, and historical ledgers. Most businesses go live within 5 to 14 business days.",
    },
    {
      q: "Does Flowzen prevent staff from exporting or leaking customer phone numbers?",
      a: "Yes. Flowzen enforces Role-Based Access Control (RBAC), virtual cloud-calling number masking, and export lock permissions so every lead and conversation stays strictly inside your organization.",
    },
  ];

  const homeFaqs = applyBrandDeep(rawHomeFaqs, siteContent.settings);

  return (
    <>
      <FaqSchema faqs={homeFaqs} />

      {/* Top Full-Bleed 3D Motion Video Hero Section */}
      <VideoHeroSection />

      {/* Dynamic Hero Section with 360 3D Tech Grid & Interactive Video */}
      <div id="operating-suite" className="perf-defer-section">
        <DynamicHeroSection initialHero={siteContent.hero} skipClientFetch />
      </div>

      {/* Products That Power Growth & Built-in AI Showcase */}
      <div className="perf-defer-section">
        <AiGrowthShowcase />
      </div>

      {/* Enterprise Products Single Row with Smart Horizontal Scroll */}
      <div className="perf-defer-section">
        <SmartScrollProducts initialProducts={siteContent.products} skipClientFetch />
      </div>

      {/* Omnichannel Direct Lead Ingestion, Built-in Cloud Telephony & AI WhatsApp */}
      <div className="perf-defer-section">
        <OmnichannelAndVoiceShowcase />
      </div>

      {/* Transform Your Business with AI-Powered Solutions */}
      <div className="perf-defer-section">
        <AiPoweredSolutionsSection />
      </div>

      {/* Technologies We Master */}
      <div className="perf-defer-section">
        <TechnologiesWeMaster />
      </div>

      {/* How We Work - CRM Implementation Journey */}
      <div className="perf-defer-section">
        <CrmImplementationRoadmap />
      </div>

      {/* Live Enterprise Software Interface & Dashboard Gallery */}
      <div className="perf-defer-section">
        <FlowzenDashboardShowcase />
      </div>

      {/* AI SEO Landing Pages Section - Large Elevated Neumorphic Cards */}
      <section className="py-20 bg-[#e7e7e4] perf-defer-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider neu-pill text-slate-800 border border-[#0FD4C0]/40">
                <Sparkles className="w-3.5 h-3.5 text-[#0baaa0]" />
                <span>Programmatic SEO &bull; Enterprise Knowledge Hub</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
                AI Solutions &amp; Regional Industry Guides
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md">
              Comprehensive technical architectures and deployment playbooks purpose-engineered for Indian regional business clusters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {aiSeoPages.map((page, idx) => {
              const icons = [
                <Factory key="1" className="w-5 h-5 text-[#078074]" />,
                <Activity key="2" className="w-5 h-5 text-[#078074]" />,
                <Plane key="3" className="w-5 h-5 text-[#078074]" />,
                <Building2 key="4" className="w-5 h-5 text-[#078074]" />,
              ];

  const homeFaqs = applyBrandDeep(rawHomeFaqs, siteContent.settings);
              const icon = icons[idx % icons.length];

              return (
                <Link
                  key={page.slug}
                  href={`/solutions/${page.slug}`}
                  className="p-7 sm:p-9 rounded-[2.5rem] neu-card-lg hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between border border-white/90 space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl neu-pill shrink-0">
                          {icon}
                        </div>
                        <span className="text-xs font-black uppercase tracking-wider text-[#078074] neu-pill px-3.5 py-1">
                          {page.industry}
                        </span>
                      </div>
                      <span className="p-2.5 rounded-xl neu-pill text-slate-400 group-hover:text-slate-950 group-hover:translate-x-1 transition">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-slate-950 group-hover:text-[#078074] transition-colors leading-snug">
                      {page.targetKeyword}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {page.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">
                      Enterprise Guide &bull; Verified Architecture
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#078074] group-hover:underline">
                      <span>Read Full Solution</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Verified ROI Reviews */}
      <div className="perf-defer-section">
        <ReviewsSection skipInitialFetch />
      </div>

      {/* Live Demo Booking & Lead Capture */}
      <div className="perf-defer-section">
        <HomeConsultationSection />
      </div>

      {/* Frequently Asked Questions */}
      <div className="perf-defer-section">
        <HomeFaqSection faqs={homeFaqs} />
      </div>
    </>
  );
}
