"use client";

import { useState } from "react";
import { Globe, Plus, Trash2, Search, ExternalLink, Sparkles, MapPin } from "lucide-react";
import { PRODUCTS } from "@/lib/seo-data";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import type { CustomLocationSeoPage } from "@/lib/site-content";
import RichTextEditor from "./RichTextEditor";

interface AdminLocationSeoTabProps {
  customPages: CustomLocationSeoPage[];
  onSaveCustomPages: (updated: CustomLocationSeoPage[]) => void;
  triggerToast: (msg: string) => void;
}

export default function AdminLocationSeoTab({
  customPages,
  onSaveCustomPages,
  triggerToast,
}: AdminLocationSeoTabProps) {
  const [productFilter, setProductFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAddForm, setShowAddForm] = useState(false);

  const [formState, setFormState] = useState({
    productSlug: "real-estate-crm",
    locationName: "",
    slug: "",
    h1Title: "",
    seoTitle: "",
    metaDescription: "",
    targetKeyword: "",
    keywordsText: "",
    localHubs: "",
    complianceHighlight: "GST, WhatsApp Business API & Cloud Telephony Ready",
    customContentHtml: "",
  });

  const filteredBuiltIn = GENERATED_LOCATION_SEO_PAGES.filter((item) => {
    const matchProd = productFilter === "all" || item.productSlug === productFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchQuery =
      !q ||
      item.slug.toLowerCase().includes(q) ||
      item.locationName.toLowerCase().includes(q) ||
      item.targetKeyword.toLowerCase().includes(q);
    return matchProd && matchQuery;
  });

  const handleAutoFillFromLocation = (locName: string, prodSlug: string) => {
    const prod = PRODUCTS.find((p) => p.slug === prodSlug) || PRODUCTS[0];
    const cleanCitySlug = locName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const cleanProdShort = prodSlug === "corporate-sales-crm" ? "b2b-sales-crm" : prodSlug;
    const autoSlug = `best-${cleanProdShort}-in-${cleanCitySlug}`;
    const shortNoun = prod.name.replace("Flowzen ", "");
    const locLower = locName.toLowerCase();

    setFormState((prev) => ({
      ...prev,
      locationName: locName,
      productSlug: prodSlug,
      slug: autoSlug,
      h1Title: `Best ${shortNoun} in ${locName} — ${prod.name}`,
      seoTitle: `Best ${shortNoun} in ${locName} | ${prod.name} | Flowzen`,
      metaDescription: `Looking for the best ${shortNoun.toLowerCase()} in ${locName}? Flowzen delivers ${prod.tagline.toLowerCase()} with local support & GST compliance.`,
      targetKeyword: `best ${shortNoun.toLowerCase()} in ${locLower}`,
      keywordsText: [
        `best ${shortNoun.toLowerCase()} in ${locLower}`,
        `${shortNoun.toLowerCase()} software in ${locLower}`,
        `${shortNoun.toLowerCase()} ${locLower}`,
        `top crm software in ${locLower}`,
        ...(prod.seoKeywords || []).slice(0, 6),
      ].join(", "),
    }));
  };

  const handleCreateCustomPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.locationName.trim() || !formState.slug.trim()) {
      alert("Please fill in City/Country Name and SEO URL Slug.");
      return;
    }

    const cleanSlug = formState.slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");

    const newPage: CustomLocationSeoPage = {
      id: Date.now(),
      slug: cleanSlug,
      productSlug: formState.productSlug,
      locationName: formState.locationName.trim(),
      h1Title: formState.h1Title.trim() || `${formState.productSlug} in ${formState.locationName}`,
      seoTitle: formState.seoTitle.trim() || `${formState.h1Title} | Flowzen`,
      metaDescription: formState.metaDescription.trim(),
      targetKeyword: formState.targetKeyword.trim(),
      keywords: formState.keywordsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      localHubs: formState.localHubs.trim() || formState.locationName.trim(),
      complianceHighlight: formState.complianceHighlight.trim(),
      customContentHtml: formState.customContentHtml.trim() || undefined,
      status: "active",
    };

    onSaveCustomPages([newPage, ...customPages]);
    setShowAddForm(false);
    setFormState({
      productSlug: "real-estate-crm",
      locationName: "",
      slug: "",
      h1Title: "",
      seoTitle: "",
      metaDescription: "",
      targetKeyword: "",
      keywordsText: "",
      localHubs: "",
      complianceHighlight: "GST, WhatsApp Business API & Cloud Telephony Ready",
      customContentHtml: "",
    });
    triggerToast(`Live SEO Page created: /solutions/${cleanSlug}`);
  };

  const handleDeleteCustom = (id: string | number) => {
    if (confirm("Delete this custom SEO location URL?")) {
      onSaveCustomPages(customPages.filter((p) => p.id !== id));
      triggerToast("Custom SEO page deleted.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Programmatic SEO &bull; Static Product Architecture</span>
          </div>
          <h3 className="text-base font-black text-slate-900">
            Multi-Location SEO URLs ({GENERATED_LOCATION_SEO_PAGES.length + customPages.length} Active URLs)
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Sabhi core product pages static SSG par hain (fast SEO speed). Har product ke liye Noida, Delhi, Gurgaon, Mumbai, Bangalore, Pune, India, USA &amp; Dubai ke <strong>{GENERATED_LOCATION_SEO_PAGES.length} pre-built location pages</strong> + aapke custom city/keyword URLs automatic sitemap me index hote hain.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] flex items-center gap-2 cursor-pointer shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? "Close Form" : "+ Add New Location / Keyword URL"}</span>
        </button>
      </div>

      {/* Add Custom Location Page Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCustomPage}
          className="bg-white rounded-2xl p-6 border border-[#0FD4C0]/50 shadow-md space-y-4"
        >
          <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#0baaa0]" />
            <span>Create New Location / Keyword SEO Page (Uses Static Product Layout + Custom SEO)</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Select Product Template *</label>
              <select
                value={formState.productSlug}
                onChange={(e) => {
                  const nextProd = e.target.value;
                  setFormState((prev) => ({ ...prev, productSlug: nextProd }));
                  if (formState.locationName.trim()) {
                    handleAutoFillFromLocation(formState.locationName.trim(), nextProd);
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white outline-none focus:border-[#0FD4C0]"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City / Region / Country *</label>
              <input
                type="text"
                required
                value={formState.locationName}
                onChange={(e) => handleAutoFillFromLocation(e.target.value, formState.productSlug)}
                placeholder="e.g. Jaipur, Chandigarh, UK, Canada"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#0FD4C0]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SEO URL Slug (/solutions/...) *</label>
              <input
                type="text"
                required
                value={formState.slug}
                onChange={(e) => setFormState({ ...formState, slug: e.target.value })}
                placeholder="best-real-estate-crm-in-jaipur"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono outline-none focus:border-[#0FD4C0]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Page H1 Headline</label>
              <input
                type="text"
                value={formState.h1Title}
                onChange={(e) => setFormState({ ...formState, h1Title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SEO Title Tag (&lt;title&gt;)</label>
              <input
                type="text"
                value={formState.seoTitle}
                onChange={(e) => setFormState({ ...formState, seoTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description</label>
            <textarea
              rows={2}
              value={formState.metaDescription}
              onChange={(e) => setFormState({ ...formState, metaDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Target SEO Keywords (Comma Separated — Unlimited)
            </label>
            <textarea
              rows={2}
              value={formState.keywordsText}
              onChange={(e) => setFormState({ ...formState, keywordsText: e.target.value })}
              placeholder="best real estate crm in jaipur, builder crm jaipur, property lead management jaipur..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Local Business Hubs / Areas</label>
              <input
                type="text"
                value={formState.localHubs}
                onChange={(e) => setFormState({ ...formState, localHubs: e.target.value })}
                placeholder="e.g. Mansarovar, Vaishali Nagar, Sitapura Industrial Area"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Compliance / USP Highlight</label>
              <input
                type="text"
                value={formState.complianceHighlight}
                onChange={(e) => setFormState({ ...formState, complianceHighlight: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Unlimited Localized Page Content (CKEditor Rich Text / HTML)
            </label>
            <RichTextEditor
              value={formState.customContentHtml}
              onChange={(html) => setFormState({ ...formState, customContentHtml: html })}
              placeholder="Write unlimited city-specific workflows, tables, pricing breakdowns, or FAQs..."
              minHeightClass="min-h-[200px]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#0FD4C0] text-slate-950 text-xs font-black cursor-pointer"
            >
              Publish SEO Location URL
            </button>
          </div>
        </form>
      )}

      {/* Custom Created Pages */}
      {customPages.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="px-5 py-3.5 bg-emerald-50/70 border-b border-emerald-100 text-xs font-black text-emerald-900">
            Custom Added SEO Location URLs ({customPages.length})
          </div>
          <div className="divide-y divide-slate-100">
            {customPages.map((cp) => (
              <div key={cp.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-slate-900 text-xs">{cp.h1Title}</div>
                  <div className="text-[11px] font-mono text-[#0baaa0] mt-0.5">/solutions/{cp.slug}</div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    Keywords: {cp.keywords.slice(0, 4).join(", ")} ({cp.keywords.length} total)
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`/solutions/${cp.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0FD4C0]/20 text-xs font-bold text-slate-700 flex items-center gap-1"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDeleteCustom(cp.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Built-in 77 Location SEO URLs Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs font-black text-slate-900">
            <Globe className="w-4 h-4 text-[#0baaa0]" />
            <span>Pre-Generated Static Location URLs ({filteredBuiltIn.length})</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or keyword..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white outline-none focus:border-[#0FD4C0]"
              />
            </div>
            <select
              value={productFilter}
              onChange={(e) => setProductFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white font-bold outline-none"
            >
              <option value="all">All 7 Products</option>
              {PRODUCTS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase sticky top-0 border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-4">LOCATION</th>
                <th className="py-2.5 px-4">PRIMARY KEYWORD &amp; URL</th>
                <th className="py-2.5 px-4">SEO KEYWORDS</th>
                <th className="py-2.5 px-4 text-right">PREVIEW</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBuiltIn.map((item) => (
                <tr key={item.slug} className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                    {item.locationName}
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-slate-800">{item.targetKeyword}</div>
                    <div className="text-[11px] font-mono text-[#0baaa0]">/solutions/{item.slug}</div>
                  </td>
                  <td className="py-2.5 px-4 text-[11px] text-slate-500">
                    {item.keywords.length} keywords mapped
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <a
                      href={`/solutions/${item.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0FD4C0] hover:text-slate-950 font-bold text-[11px] transition-colors"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
