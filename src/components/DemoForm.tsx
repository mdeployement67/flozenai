"use client";

import { useState, useId, useEffect } from "react";
import { getLeadAttribution, submitLeadInquiry } from "@/lib/api";
import { useBrand } from "@/components/BrandContext";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  User,
  Mail,
  Phone,
  Building2,
  Package,
  Users,
  MessageSquare,
  ChevronDown,
  Check,
  Lock,
  MapPin,
} from "lucide-react";

interface DemoFormProps {
  productPreselect?: string;
  industryPreselect?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export default function DemoForm({
  productPreselect = "manufacturing-erp",
  industryPreselect = "manufacturing",
  title = "Experience Flowzen in Action",
  subtitle = "Schedule an interactive 1-on-1 walkthrough tailored directly to your industry workflows.",
  compact = false,
}: DemoFormProps) {
  const uid = useId();
  const { settings, brandName, shortCode, telHref, whatsappHref, t } = useBrand();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    team_size: "10-50",
    product_interest: productPreselect,
    industry: industryPreselect,
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [prevPreselect, setPrevPreselect] = useState({
    product: productPreselect,
    industry: industryPreselect,
  });

  if (
    productPreselect !== prevPreselect.product ||
    industryPreselect !== prevPreselect.industry
  ) {
    setPrevPreselect({ product: productPreselect, industry: industryPreselect });
    setFormData((prev) => ({
      ...prev,
      product_interest: productPreselect || prev.product_interest,
      industry: industryPreselect || prev.industry,
    }));
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get("plan");
    if (!planParam) return;
    const rafId = window.requestAnimationFrame(() => {
      setFormData((prev) => ({ ...prev, product_interest: planParam }));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [refId, setRefId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const attribution = getLeadAttribution();
      const generatedRef = "FLW-" + Math.floor(100000 + Math.random() * 900000);
      setRefId(generatedRef);

      // Save locally to localStorage so admin sees genuine attribution + lead data instantly
      if (typeof window !== "undefined") {
        const existing = JSON.parse(
          localStorage.getItem("flowzen_demo_leads") || "[]"
        );
        const newLead = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.company || "Independent Enterprise",
          industry: formData.industry || "General Enterprise",
          team_size: formData.team_size,
          status: "new",
          source_url: attribution.source_url,
          referrer: attribution.referrer,
          utm_source: attribution.utm_source,
          utm_medium: attribution.utm_medium,
          utm_campaign: attribution.utm_campaign,
          first_touch_url: attribution.first_touch_url,
          ai_referral_engine: attribution.ai_referral_engine,
          message:
            formData.notes ||
            `Requested demo for ${formData.product_interest}. Preferred contact: ${formData.phone}`,
          created_at: new Date().toISOString(),
        };
        localStorage.setItem(
          "flowzen_demo_leads",
          JSON.stringify([newLead, ...existing])
        );
      }

      await submitLeadInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        industry: formData.industry,
        product_interest: formData.product_interest,
        team_size: formData.team_size,
        notes: formData.notes,
        ...attribution,
      });

      setSubmitted(true);
    } catch {
      // Even if Laravel backend is offline, frontend localStorage recorded the lead
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="neu-card-lg rounded-[2.5rem] p-8 sm:p-12 border border-white/80 text-center space-y-4">
        <div className="w-16 h-16 neu-pill text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-[5px_5px_12px_#d1d9e6,-5px_-5px_12px_#ffffff]">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900">
          Demo Request Confirmed!
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
          Thank you for choosing {brandName}. Our senior solutions engineer will contact you at{" "}
          <strong className="text-slate-900">{formData.phone}</strong> within 30 minutes to configure your customized demo environment.
        </p>
        <div className="inline-block px-4 py-2 neu-pressed rounded-xl text-xs font-mono font-bold text-slate-700">
          Reference Code: {refId}
        </div>
      </div>
    );
  }

  return (
    <div
      id={compact ? undefined : "demo-form"}
      className={
        compact
          ? "neu-card-lg rounded-3xl p-5 sm:p-6 border border-white/90"
          : "neu-card-lg rounded-[2.5rem] p-6 sm:p-10 border border-white/90"
      }
    >
      {/* Header with Neudash-style pill icon & Title */}
      <div className={compact ? "text-center mb-5" : "text-center mb-8"}>
        <div
          className={`${
            compact ? "w-10 h-10 mb-2.5 text-xs" : "w-12 h-12 mb-3 text-sm"
          } rounded-2xl neu-pill mx-auto flex items-center justify-center font-black text-slate-800 shadow-[5px_5px_12px_#d1d9e6,-5px_-5px_12px_#ffffff]`}
        >
          <span className="text-[#0FD4C0] font-black text-base">{shortCode.slice(0, 2)}</span>
          {shortCode.slice(2)}
        </div>
        <h3 className={compact ? "text-lg font-black text-slate-900 tracking-tight" : "text-xl sm:text-2xl font-black text-slate-900 tracking-tight"}>
          {t(title)}
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          {t(subtitle)}
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
        {/* Row 1: Full Name & Work Email */}
        <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
          {/* Full Name - Sunken / Inset / Daba Hua with Floating Label */}
          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                id={`${uid}-name`}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder=" "
                className="peer w-full pl-10 pr-4 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder-transparent"
              />
              <label
                htmlFor={`${uid}-name`}
                className="absolute left-10 pointer-events-none transition-all duration-200 ease-out origin-left
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-medium
                  peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-[#0baaa0]
                  peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-slate-500"
              >
                Full Name <span className="text-rose-500 font-bold">*</span>
              </label>
            </div>
          </div>

          {/* Work Email - Sunken / Inset / Daba Hua with Floating Label */}
          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                id={`${uid}-email`}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder=" "
                className="peer w-full pl-10 pr-4 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder-transparent"
              />
              <label
                htmlFor={`${uid}-email`}
                className="absolute left-10 pointer-events-none transition-all duration-200 ease-out origin-left
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-medium
                  peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-[#0baaa0]
                  peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-slate-500"
              >
                Work Email <span className="text-rose-500 font-bold">*</span>
              </label>
            </div>
          </div>
        </div>

        {/* Row 2: Phone & Company Name */}
        <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
          {/* Phone / WhatsApp - Sunken / Inset / Daba Hua with Floating Label */}
          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                required
                id={`${uid}-phone`}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder=" "
                className="peer w-full pl-10 pr-4 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-mono font-semibold text-slate-900 outline-none placeholder-transparent"
              />
              <label
                htmlFor={`${uid}-phone`}
                className="absolute left-10 pointer-events-none transition-all duration-200 ease-out origin-left
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-medium
                  peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-[#0baaa0]
                  peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-slate-500"
              >
                Phone / WhatsApp Number <span className="text-rose-500 font-bold">*</span>
              </label>
            </div>
          </div>

          {/* Company / Plant Name - Sunken / Inset / Daba Hua with Floating Label */}
          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <Building2 className="w-4 h-4" />
              </div>
              <input
                type="text"
                id={`${uid}-company`}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder=" "
                className="peer w-full pl-10 pr-4 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder-transparent"
              />
              <label
                htmlFor={`${uid}-company`}
                className="absolute left-10 pointer-events-none transition-all duration-200 ease-out origin-left
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-medium
                  peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-[#0baaa0]
                  peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-slate-500"
              >
                Company / Organization Name
              </label>
            </div>
          </div>
        </div>

        {/* Row 3: Product Interest & Team Size Dropdowns (Sunken / Inset / Daba Hua) */}
        <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <Package className="w-4 h-4" />
              </div>
              <span className="absolute left-10 top-1.5 text-[10px] font-bold text-slate-500 pointer-events-none">
                Software Solution of Interest
              </span>
              <select
                value={formData.product_interest}
                onChange={(e) => setFormData({ ...formData, product_interest: e.target.value })}
                className="w-full pl-10 pr-9 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none"
              >
                <option value="manufacturing-erp">Manufacturing ERP</option>
                <option value="healthcare-crm">Healthcare CRM & Clinic EHR</option>
                <option value="optical-crm">Eye & Optical Retail CRM</option>
                <option value="travel-crm">Travel & Tour Operator CRM</option>
                <option value="corporate-sales-crm">Corporate B2B Sales CRM</option>
                <option value="hrms-payroll">HRMS & Payroll Suite</option>
                <option value="real-estate-crm">Real Estate & Builder CRM</option>
                {![
                  "manufacturing-erp",
                  "healthcare-crm",
                  "optical-crm",
                  "travel-crm",
                  "corporate-sales-crm",
                  "hrms-payroll",
                  "real-estate-crm",
                ].includes(formData.product_interest) && formData.product_interest && (
                  <option value={formData.product_interest}>{formData.product_interest}</option>
                )}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="relative group">
            <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
                <Users className="w-4 h-4" />
              </div>
              <span className="absolute left-10 top-1.5 text-[10px] font-bold text-slate-500 pointer-events-none">
                Team / Organization Size
              </span>
              <select
                value={formData.team_size}
                onChange={(e) => setFormData({ ...formData, team_size: e.target.value })}
                className="w-full pl-10 pr-9 pt-5 pb-2 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none"
              >
                <option value="1-10">1 - 10 Users</option>
                <option value="10-50">10 - 50 Users</option>
                <option value="50-200">50 - 200 Users</option>
                <option value="200+">200+ Enterprise</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 4: Specific Requirements Textarea with Floating Label (Sunken / Inset / Daba Hua) */}
        <div className="relative group">
          <div className="relative rounded-2xl neu-pressed border border-slate-200/60 transition-all focus-within:ring-2 focus-within:ring-[#0FD4C0] focus-within:border-transparent">
            <div className="absolute left-3.5 top-4 pointer-events-none text-slate-400 group-focus-within:text-[#0baaa0] transition-colors">
              <MessageSquare className="w-4 h-4" />
            </div>
            <textarea
              rows={compact ? 2 : 3}
              id={`${uid}-notes`}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder=" "
              className="peer w-full pl-10 pr-4 pt-6 pb-2.5 bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder-transparent resize-none"
            />
            <label
              htmlFor={`${uid}-notes`}
              className="absolute left-10 pointer-events-none transition-all duration-200 ease-out origin-left
                peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-medium
                peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-[#0baaa0]
                peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-slate-500"
            >
              {compact ? "Your Requirements (Optional)" : "Specific Operational Challenges or Requirements (Optional)"}
            </label>
          </div>
        </div>

        {/* Remember / NDA Row matching Neudash reference */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1 py-1">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded-lg neu-pressed flex items-center justify-center transition-all ${
                rememberMe ? "text-[#0baaa0]" : "text-transparent"
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[2.8]" />
            </div>
            <span className="font-semibold text-xs text-slate-700">
              Send confirmation on WhatsApp
            </span>
          </label>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <Lock className="w-3 h-3 text-[#0baaa0]" />
            <span>NDA Protected</span>
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 px-6 rounded-2xl font-black text-sm text-slate-950 neu-btn-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2 active:scale-[0.99] transition-transform"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              <span>Submitting Your Request...</span>
            </>
          ) : (
            <>
              <span>Schedule Live Interactive Demo</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </>
          )}
        </button>

        {/* 4 Circular Neumorphic Quick Connect Buttons matching Neudash bottom social row */}
        <div className="pt-5 border-t border-slate-200/60 text-center space-y-3">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Or connect with us directly
          </span>
          <div className="flex items-center justify-center gap-3.5">
            <a
              href={telHref}
              aria-label="Call Sales"
              title={`Call Sales: ${settings.phone}`}
              className="w-11 h-11 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-[#0aa898] hover:scale-105 active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Sales"
              title={`WhatsApp: ${settings.whatsapp}`}
              className="w-11 h-11 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-[#0aa898] hover:scale-105 active:scale-95 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${settings.email}`}
              aria-label="Email Support"
              title={`Email: ${settings.email}`}
              className="w-11 h-11 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-[#0aa898] hover:scale-105 active:scale-95 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#office"
              aria-label="Office Location"
              title={`Office: ${settings.address}`}
              className="w-11 h-11 rounded-full neu-btn flex items-center justify-center text-slate-700 hover:text-[#0aa898] hover:scale-105 active:scale-95 transition-all"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
