import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoForm from "@/components/DemoForm";
import { getMergedProducts, readSiteContent } from "@/lib/content-store";
import { getShortBrandName, formatTelHref } from "@/lib/brand";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return {
    title: `Enterprise ERP & CRM Products Suite | ${brand}`,
    description: `Explore ${brand}'s specialized enterprise software: Manufacturing ERP, Healthcare CRM, Eye & Optical POS, Travel Agency CRM, Corporate Sales Pipeline, HRMS Payroll, and Real Estate CRM.`,
    alternates: {
      canonical: "/products",
    },
  };
}

export default async function ProductsIndexPage() {
  const [products, { settings }] = await Promise.all([
    getMergedProducts(false),
    readSiteContent(),
  ]);
  const brand = getShortBrandName(settings);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Products", url: "/products" }]} />

        <div className="text-center max-w-3xl mx-auto my-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-cyan-700 bg-cyan-100/70 border border-cyan-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Product Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Seven Specialized Engines. Tailored for Indian Businesses.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Eliminate operational friction with software engineered for your specific domain requirements, tax compliances, and daily team workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((prod) => (
            <div
              key={prod.slug}
              className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-cyan-400 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-cyan-50 text-cyan-700 border border-cyan-100 inline-block mb-4">
                  {prod.badge}
                </span>

                <h2 className="text-xl font-black text-slate-900 group-hover:text-cyan-600 transition-colors">
                  {prod.name}
                </h2>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {prod.tagline}
                </p>

                <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                  {prod.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  {prod.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Starting at</span>
                  <span className="text-sm font-black text-slate-900">{prod.priceStarting}</span>
                </div>
                <Link
                  href={prod.slug === "real-estate-crm" ? "/products/real-estate-crm" : `/products/${prod.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-cyan-600 text-white font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Explore Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation & Demo Request Form Section */}
        <div id="demo-form" className="my-20">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="text-xs font-black uppercase tracking-wider text-slate-900 neu-pill px-4 py-1.5 border border-[#0FD4C0]/40 inline-block mb-3">
              Direct Access &bull; Solutions Engineering
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Request a Consultation &amp; Live Demo
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Fill in your company details below and our solution architect will contact you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Corporate Headquarters & Enterprise Guarantee matching Contact Page */}
            <div className="lg:col-span-5 space-y-6">
              <div className="neu-card-lg rounded-[2.5rem] p-8 border border-white/90 space-y-6">
                <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0FD4C0]" />
                  <span>Corporate Headquarters</span>
                </h3>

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
                      <a href={formatTelHref(settings.phone)} className="hover:text-[#089e8f]">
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
                  <span className="text-sm font-black">{brand} Enterprise Promise</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Every {brand} deployment is backed by our direct technical engineering team. We assist in on-premise hardware setup, historical database migration, and hands-on staff training.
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

            {/* Right: The Interactive Neumorphic DemoForm */}
            <div className="lg:col-span-7">
              <DemoForm
                title="Request a Consultation & Live Demo"
                subtitle="Fill in your company details below and our solution architect will contact you."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
