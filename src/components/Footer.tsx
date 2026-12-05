"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Phone,
  Mail,
} from "lucide-react";
import { useBrand } from "@/components/BrandContext";

export default function Footer() {
  const { brandName, companyName, logoUrl, settings, telHref } = useBrand();
  const platformLinks = [
    { title: "Features & Omnichannel Hub", href: "/features" },
    { title: "Mobile App", href: "/products" },
    { title: "Pipeline Management", href: "/products/corporate-sales-crm" },
    { title: "Inbox - Calls, WhatsApp, Emails", href: "/products/corporate-sales-crm" },
    { title: "Automations & Triggers", href: "/products/corporate-sales-crm" },
    { title: "AI - Call Intelligence", href: "/products" },
    { title: "Manufacturing ERP (BOM & WIP)", href: "/products/manufacturing-erp" },
    { title: "Clinic & Healthcare EHR", href: "/products/healthcare-crm" },
    { title: "Optical POS & Lens Lab", href: "/products/optical-crm" },
    { title: "Dashboards & GST Reports", href: "/products" },
    { title: "Tailor Fitted Customisations", href: "/contact" },
  ];

  const industriesCol1 = [
    { title: "Manufacturing ERP", href: "/industries/manufacturing" },
    { title: "Healthcare & Clinics", href: "/industries/healthcare" },
    { title: "Eye & Optical Retail", href: "/industries/optical" },
    { title: "Travel & Tours", href: "/industries/travel" },
    { title: "Real Estate & Builders", href: "/products/real-estate-crm" },
    { title: "Automotive & Dealerships", href: "/industries" },
    { title: "K-12 Schools & Institutes", href: "/industries" },
  ];

  const industriesCol2 = [
    { title: "Corporate B2B Sales", href: "/products/corporate-sales-crm" },
    { title: "Field Sales & Distribution", href: "/products/corporate-sales-crm" },
    { title: "Fintech & NBFC Lending", href: "/industries" },
    { title: "SMB & Trading", href: "/industries" },
    { title: "Higher Education", href: "/industries" },
    { title: "Study Abroad Consultants", href: "/industries" },
    { title: "Edtech & E-Learning", href: "/industries" },
  ];

  const resourcesCol1 = [
    { title: `${brandName} Blog`, href: "/blog" },
    { title: "Free ROI Calculators", href: "/solutions/cloud-erp-for-delhi-ncr-industries" },
    { title: "Success Stories", href: "/about" },
    { title: "Customer Testimonials", href: "/about" },
    { title: "Data Security & Trust", href: "/about" },
    { title: "Implementation FAQs", href: "/pricing" },
    { title: "Customizable CRM", href: "/products" },
  ];

  const resourcesCol2 = [
    { title: "Field Sales CRM", href: "/products/corporate-sales-crm" },
    { title: "Best Manufacturing ERP", href: "/solutions/best-ai-crm-for-manufacturing" },
    { title: "Healthcare Patient CRM", href: "/solutions/healthcare-patient-crm-software" },
    { title: "Travel Lead System", href: "/solutions/travel-agency-lead-management-system" },
    { title: "Delhi NCR Cloud ERP", href: "/solutions/cloud-erp-for-delhi-ncr-industries" },
    { title: "Real Estate CRM FAQ", href: "/about" },
    { title: "XML Sitemap", href: "/sitemap.xml" },
  ];

  const aboutLinks = [
    { title: "Purpose & Values", href: "/about" },
    { title: "Become a Partner", href: "/about" },
    { title: "Contact Domain Engineer", href: "/contact" },
    { title: "Transparent Pricing", href: "/pricing" },
    { title: "Admin Portal", href: "/admin/login" },
  ];

  const competitors = [
    { name: "vs LeadSquared", href: "/about" },
    { name: "vs ExtraaEdge", href: "/about" },
    { name: "vs Zoho", href: "/pricing" },
    { name: "vs Kylas", href: "/about" },
    { name: "vs Salesforce", href: "/pricing" },
  ];

  return (
    <footer className="bg-[#0B0914] text-slate-300 border-t border-[#0CE8D2]/20 text-sm pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row with Logo & Trust Pill */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-white/5">
          <Link href="/" className="inline-block">
            {logoUrl === "/images/flowzen-logo.png" ? (
              <Image
                src={logoUrl}
                alt={`${brandName} CRM & ERP`}
                width={260}
                height={70}
                className="h-12 sm:h-16 w-auto object-contain brightness-0 invert hover:scale-105 transition-transform"
              />
            ) : (
              <img
                src={logoUrl}
                alt={`${brandName} CRM & ERP`}
                className="h-12 sm:h-16 w-auto max-w-[240px] object-contain hover:scale-105 transition-transform"
              />
            )}
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={telHref}
              className="neu-dark-pressed rounded-full px-4 py-1.5 text-xs font-semibold text-slate-200 hover:text-[#0CE8D2] flex items-center gap-2 transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#0CE8D2]" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="neu-dark-pressed rounded-full px-4 py-1.5 text-xs font-semibold text-slate-200 hover:text-[#0CE8D2] flex items-center gap-2 transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#0CE8D2]" />
              <span>{settings.email}</span>
            </a>
            <div className="neu-dark-pressed rounded-full px-4 py-1.5 text-xs font-semibold text-[#0CE8D2] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0CE8D2]" />
              <span>100% Indian Data Sovereignty &bull; GST &amp; ABDM Compliant</span>
            </div>
            <div className="neu-dark-pressed rounded-full px-4 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#0CE8D2]" />
              <span>256-Bit Military Encryption</span>
            </div>
          </div>
        </div>

        {/* 5-Column Navigation Architecture (Erino Style in Dark Neumorphic Soft UI) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 py-12">
          
          {/* Col 1: PLATFORM (2.5 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
              PLATFORM
            </h3>
            <ul className="space-y-2.5 text-xs">
              {platformLinks.map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: INDUSTRIES (Split into 2 Columns: 3.5 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
              INDUSTRIES
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <ul className="space-y-2.5">
                {industriesCol1.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {industriesCol2.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: RESOURCES (Split into 2 Columns: 3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
              RESOURCES
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <ul className="space-y-2.5">
                {resourcesCol1.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {resourcesCol2.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 4 & 5: ABOUT, FOLLOW US & GET APP (3 Cols) */}
          <div className="lg:col-span-3 space-y-7">
            {/* ABOUT */}
            <div className="space-y-3">
              <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
                ABOUT
              </h3>
              <ul className="space-y-2 text-xs">
                {aboutLinks.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#0CE8D2] transition-colors block py-0.5"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* FOLLOW US */}
            <div className="space-y-3">
              <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
                FOLLOW US
              </h3>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-xl neu-dark-pill flex items-center justify-center text-xs font-black text-slate-300"
                >
                  in
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="w-9 h-9 rounded-xl neu-dark-pill flex items-center justify-center text-xs font-black text-slate-300"
                >
                  𝕏
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl neu-dark-pill flex items-center justify-center text-xs text-slate-300"
                >
                  📸
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-xl neu-dark-pill flex items-center justify-center text-xs text-slate-300"
                >
                  ▶
                </a>
              </div>
            </div>

            {/* GET THE APP */}
            <div className="space-y-3">
              <h3 className="text-xs font-black tracking-widest uppercase text-[#0CE8D2] drop-shadow-[0_0_8px_rgba(12,232,210,0.4)]">
                GET THE APP
              </h3>
              <div className="flex flex-col gap-2">
                <div className="neu-dark-pill px-4 py-2 rounded-2xl flex items-center gap-3 cursor-pointer group">
                  <span className="text-xl">▶</span>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
                      GET IT ON
                    </div>
                    <div className="text-xs font-bold text-white group-hover:text-[#0CE8D2]">
                      Google Play
                    </div>
                  </div>
                </div>

                <div className="neu-dark-pill px-4 py-2 rounded-2xl flex items-center gap-3 cursor-pointer group">
                  <span className="text-xl"></span>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
                      Available on the
                    </div>
                    <div className="text-xs font-bold text-white group-hover:text-[#0CE8D2]">
                      App Store
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Compare Flowzen Banner (Erino Bottom Section with #0CE8D2 Neumorphic 3D Card) */}
        <div className="neu-dark-card rounded-3xl p-6 sm:p-8 my-8 flex flex-col xl:flex-row items-center justify-between gap-6">
          {/* Left: Competitor Compare Pills */}
          <div className="space-y-3 text-center xl:text-left">
            <h4 className="text-lg font-black text-white flex items-center justify-center xl:justify-start gap-2">
              <span>Compare {brandName}</span>
              <span className="text-xs font-normal text-slate-400">vs generic foreign software</span>
            </h4>
            <div className="flex flex-wrap items-center justify-center xl:justify-start gap-2">
              {competitors.map((comp, i) => (
                <Link
                  key={i}
                  href={comp.href}
                  className="neu-dark-pill px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-[#0CE8D2]"
                >
                  {comp.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Data in India badge & CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Mascot / Speech Bubble */}
            <div className="neu-dark-pressed rounded-full px-4 py-2 text-xs font-bold text-[#0CE8D2] flex items-center gap-2">
              <span>🇮🇳</span>
              <span>Your data stays in India.</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/about"
                className="neu-dark-pill px-5 py-2.5 rounded-full text-xs font-bold text-slate-200 flex items-center gap-1.5"
              >
                <span>See all comparisons</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0CE8D2]" />
              </Link>

              <Link
                href="/contact#demo-form"
                className="neu-dark-btn-primary px-6 py-2.5 rounded-full text-xs font-black flex items-center gap-1.5"
              >
                <span>Switch to {brandName}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="hover:text-[#0CE8D2] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-[#0CE8D2] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#0CE8D2] transition-colors">
              Acceptable Usage
            </Link>
            <Link href="/about" className="hover:text-[#0CE8D2] transition-colors">
              Data Security
            </Link>
            <Link href="/contact" className="hover:text-[#0CE8D2] transition-colors">
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}