"use client";

import { useState } from "react";
import SmartScrollProducts from "@/components/SmartScrollProducts";
import ContactConsultationSection from "@/components/ContactConsultationSection";
import type { DynamicProduct } from "@/lib/site-content";

interface PricingPageClientProps {
  initialProducts: DynamicProduct[];
}

export default function PricingPageClient({ initialProducts }: PricingPageClientProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>(
    initialProducts[0]?.slug || "real-estate-crm"
  );

  const handleSelectPlan = (slug: string) => {
    setSelectedPlan(slug);
    if (typeof document !== "undefined") {
      const el = document.getElementById("demo-form");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      {/* Home Page Dynamic Pricing Cards synced live with Admin Panel */}
      <SmartScrollProducts
        mode="grid"
        initialProducts={initialProducts}
        selectedPlanSlug={selectedPlan}
        onSelectPlan={handleSelectPlan}
      />

      {/* Exact Same Consultation & Contact Section as Contact Page */}
      <div className="mt-16 pt-6 border-t border-slate-300/60">
        <ContactConsultationSection
          productPreselect={selectedPlan}
          formTitle="Request a Consultation & Live Demo"
          formSubtitle="Fill in your company details below and our solution architect will contact you."
        />
      </div>
    </>
  );
}
