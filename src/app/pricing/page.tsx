import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import PricingPageClient from "@/components/PricingPageClient";
import HomeFaqSection from "@/components/HomeFaqSection";
import { FaqSchema } from "@/components/SchemaMarkup";
import { getBrandedSiteContent, readSiteContent } from "@/lib/content-store";
import { applyBrandDeep, getShortBrandName } from "@/lib/brand";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return {
    title: `Transparent Enterprise Pricing & Licensing | ${brand}`,
    description: `Explore ${brand}'s predictable, transparent pricing for Manufacturing ERP, Healthcare CRM, Optical Retail POS, and Travel Operating Systems.`,
    alternates: {
      canonical: "/pricing",
    },
  };
}

export default async function PricingPage() {
  const siteContent = await getBrandedSiteContent();
  const rawPricingFaqs = [
    {
      q: "Are there any hidden implementation or per-invoice transaction charges?",
      a: "No. Flowzen provides 100% transparent pricing. There are zero per-invoice fees, zero surprise gateway charges, and no hidden add-on costs.",
    },
    {
      q: "Can we start with one module and add others later?",
      a: "Yes. All Flowzen modules share the same unified architecture. You can start with Manufacturing ERP or Corporate Sales CRM today and connect HRMS or Optical modules later seamlessly.",
    },
    {
      q: "What kind of support is included in standard subscriptions?",
      a: "All active plans include dedicated phone, WhatsApp, and remote desktop support from our engineering center in Delhi NCR.",
    },
  ];
  const pricingFaqs = applyBrandDeep(rawPricingFaqs, siteContent.settings);

  return (
    <>
      <FaqSchema faqs={pricingFaqs} />

      <div className="py-12 bg-[#e7e7e4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Pricing", url: "/pricing" }]} />

          <div className="text-center max-w-3xl mx-auto my-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider neu-pill text-slate-900 border border-[#0FD4C0]/40 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0aa898]" />
              <span>Real Enterprise Modules &bull; Predictable Pricing</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Invest in Speed, Precision and Scale
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600">
              No exorbitant multinational licensing fees. Choose the specialized module your business needs with flexible monthly or annual enterprise terms.
            </p>
          </div>

          <PricingPageClient initialProducts={siteContent.products} />

          <HomeFaqSection
            faqs={pricingFaqs}
            badgeText="Pricing FAQs"
            title="Pricing & Contract FAQs"
            subtitle="Everything you need to know about transparent licensing, deployment, and enterprise support."
          />
        </div>
      </div>
    </>
  );
}
