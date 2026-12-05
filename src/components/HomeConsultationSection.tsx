"use client";

import { Cpu, Database, TrendingUp } from "lucide-react";
import DemoForm from "./DemoForm";
import { useBrand } from "@/components/BrandContext";

interface HomeConsultationSectionProps {
  sectionId?: string;
  badgeText?: string;
  headline?: string;
  subheadline?: string;
  prototypeText?: string;
  migrationText?: string;
  roiText?: string;
  regionText?: string;
  productPreselect?: string;
  industryPreselect?: string;
  formTitle?: string;
  formSubtitle?: string;
}

export default function HomeConsultationSection({
  sectionId = "demo-section",
  badgeText = "Tailored Walkthrough",
  headline = "See How Flowzen Fits Your Exact Factory, Clinic or Sales Team",
  subheadline = "In this 30-minute focused consultation, our enterprise solution architect will showcase:",
  prototypeText = "See your actual BOM, patient OPD queue, or tour quotation generated in real-time.",
  migrationText = "How we migrate your historical ledgers, Excel contacts, and Tally balances safely.",
  roiText = "Clear breakdown of labor hours saved and inventory leakage eliminated.",
  regionText = "On-site deployment available across Delhi NCR, Mumbai, Gujarat, and Bangalore.",
  productPreselect = "manufacturing-erp",
  industryPreselect = "manufacturing",
  formTitle = "Book Your Customized Walkthrough",
  formSubtitle = "Select your industry module and our domain specialist will connect with you.",
}: HomeConsultationSectionProps) {
  const { shortCode, t } = useBrand();
  return (
    <section id={sectionId} className="py-20 bg-[#e7e7e4] text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content (Homepage Tailored Walkthrough Cards) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider neu-pill text-slate-900 border border-[#0FD4C0]/40">
              {t(badgeText)}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {t(headline)}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(subheadline)}
            </p>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-700">
              <div className="neu-card-sm rounded-2xl p-4 flex items-start gap-3">
                <Cpu className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Customized Workflow Prototype:</strong>{" "}
                  {t(prototypeText)}
                </div>
              </div>
              <div className="neu-card-sm rounded-2xl p-4 flex items-start gap-3">
                <Database className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Legacy Data Migration Plan:</strong>{" "}
                  {t(migrationText)}
                </div>
              </div>
              <div className="neu-card-sm rounded-2xl p-4 flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Transparent ROI Forecast:</strong>{" "}
                  {t(roiText)}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl neu-card flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl neu-btn-primary text-slate-950 flex items-center justify-center font-black text-lg shrink-0">
                {shortCode}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Dedicated Implementation Engineering
                </div>
                <div className="text-[11px] text-slate-500">
                  {t(regionText)}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Neumorphic Form */}
          <div className="lg:col-span-6">
            <DemoForm
              productPreselect={productPreselect}
              industryPreselect={industryPreselect}
              title={formTitle}
              subtitle={formSubtitle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
