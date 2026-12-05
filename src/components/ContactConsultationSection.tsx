"use client";

import { Mail, Phone, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import DemoForm from "@/components/DemoForm";
import { useBrand } from "@/components/BrandContext";

interface ContactConsultationSectionProps {
  productPreselect?: string;
  industryPreselect?: string;
  formTitle?: string;
  formSubtitle?: string;
}

export default function ContactConsultationSection({
  productPreselect = "manufacturing-erp",
  industryPreselect = "manufacturing",
  formTitle = "Request a Consultation & Live Demo",
  formSubtitle = "Fill in your company details below and our solution architect will contact you.",
}: ContactConsultationSectionProps) {
  const { settings, brandName, telHref } = useBrand();

  return (
    <div id="contact-section" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start my-12">
      {/* Contact Cards & Info Column */}
      <div className="lg:col-span-5 space-y-6">
        <div className="neu-card-lg rounded-[2.5rem] p-8 border border-white/90 space-y-6">
          <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0FD4C0]" />
            <span>Corporate Headquarters</span>
          </h2>

          <div className="flex items-start gap-4">
            <div className="p-3 neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Registered Office</div>
              <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                {settings.address}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Phone &amp; WhatsApp Support</div>
              <div className="text-xs font-mono text-slate-800 font-semibold mt-1">
                <a href={telHref} className="hover:text-[#089e8f]">
                  {settings.phone}
                </a>
                {settings.secondary_phone ? ` / ${settings.secondary_phone}` : ""}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{settings.hours}</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Direct Inquiries</div>
              <div className="text-xs text-slate-600 mt-1">
                <a href={`mailto:${settings.email}`} className="hover:text-[#089e8f]">
                  {settings.email}
                </a>
                {settings.sales_email && settings.sales_email !== settings.email ? (
                  <>
                    {" "}
                    &bull;{" "}
                    <a href={`mailto:${settings.sales_email}`} className="hover:text-[#089e8f]">
                      {settings.sales_email}
                    </a>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Implementation Guarantee Box */}
        <div className="neu-card rounded-[2.5rem] p-8 space-y-4 text-xs border border-white/80">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <div className="w-8 h-8 rounded-full neu-pill flex items-center justify-center text-[#0FD4C0]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-sm font-black">{brandName} Enterprise Promise</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Every {brandName} deployment is backed by our direct technical engineering team. We assist in on-premise hardware setup, historical database migration, and hands-on staff training.
          </p>
          <div className="pt-2 space-y-2 text-slate-700">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">On-site rollout available across North &amp; Western India</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">Comprehensive data non-disclosure agreements (NDA)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Form Column with White Neumorphic UI */}
      <div className="lg:col-span-7">
        <DemoForm
          productPreselect={productPreselect}
          industryPreselect={industryPreselect}
          title={formTitle}
          subtitle={formSubtitle}
        />
      </div>
    </div>
  );
}
