"use client";

import { useState, useEffect } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileSearch,
  Globe,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { SeoAuditReport } from "@/lib/seo-audit-engine";
import type { SeoGovernanceStore } from "@/lib/seo-redirects";
import type { AiSeoDraftRecord } from "@/app/api/seo/ai-generate/route";

interface AdminSeoSuiteTabProps {
  triggerToast: (msg: string) => void;
}

type SubView =
  | "overview"
  | "audit"
  | "sitemaps"
  | "redirects"
  | "ai-generator"
  | "schema"
  | "integrations";

export default function AdminSeoSuiteTab({ triggerToast }: AdminSeoSuiteTabProps) {
  const [subView, setSubView] = useState<SubView>("overview");
  const [audit, setAudit] = useState<SeoAuditReport | null>(null);
  const [loadingAudit, setLoadingAudit] = useState(false);

  const [gov, setGov] = useState<SeoGovernanceStore | null>(null);
  const [newSource, setNewSource] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newStatus, setNewStatus] = useState<301 | 302 | 410>(301);
  const [newNotes, setNewNotes] = useState("");
  const [newNoindex, setNewNoindex] = useState("");

  // AI Draft State
  const [aiDrafts, setAiDrafts] = useState<AiSeoDraftRecord[]>([]);
  const [aiConfig, setAiConfig] = useState({ gemini: false, openai: false, fastapi: false });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiForm, setAiForm] = useState({
    primary_keyword: "",
    secondary_keywords: "",
    industry: "Real Estate",
    product: "Real Estate CRM",
    location: "India",
    search_intent: "Commercial Investigation",
    content_type: "Blog Guide",
    target_language: "English (en-IN)",
  });

  // Schema Validator State
  const [schemaInput, setSchemaInput] = useState(
    JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Flowzen Technologies",
        url: "https://flowzen.in",
      },
      null,
      2
    )
  );
  const [schemaValidation, setSchemaValidation] = useState<{ ok: boolean; messages: string[] } | null>(null);

  // Real Local Leads Attribution State
  const [attributedLeads, setAttributedLeads] = useState<
    Array<{
      id: number;
      name: string;
      company_name: string;
      industry: string;
      source_url?: string;
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
      ai_referral_engine?: string;
      created_at: string;
    }>
  >([]);

  const [indexNowUrls, setIndexNowUrls] = useState("/blog\n/products\n/features");
  const [pingingIndexNow, setPingingIndexNow] = useState(false);

  const loadAll = async () => {
    setLoadingAudit(true);
    try {
      const [auditRes, govRes, aiRes] = await Promise.all([
        fetch("/api/seo/audit"),
        fetch("/api/seo/redirects"),
        fetch("/api/seo/ai-generate"),
      ]);
      const [auditJson, govJson, aiJson] = await Promise.all([
        auditRes.json(),
        govRes.json(),
        aiRes.json(),
      ]);
      if (auditJson?.success) setAudit(auditJson.data);
      if (govJson?.success) setGov(govJson.data);
      if (aiJson?.success) {
        setAiDrafts(aiJson.data || []);
        setAiConfig(aiJson.configured || { gemini: false, openai: false, fastapi: false });
      }
    } catch {
      triggerToast("Error loading live SEO suite telemetry.");
    } finally {
      setLoadingAudit(false);
    }

    if (typeof window !== "undefined") {
      try {
        const storedLeads = JSON.parse(localStorage.getItem("flowzen_demo_leads") || "[]");
        if (Array.isArray(storedLeads)) setAttributedLeads(storedLeads);
      } catch {
        // ignore storage parse error
      }
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveRedirect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSource.trim()) return;
    const res = await fetch("/api/seo/redirects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "upsertRedirect",
        source_path: newSource,
        target_url: newTarget,
        status_code: newStatus,
        notes: newNotes,
      }),
    });
    const json = await res.json();
    if (json?.success) {
      setGov(json.data);
      setNewSource("");
      setNewTarget("");
      setNewNotes("");
      triggerToast("Redirect rule saved & verified.");
    } else {
      triggerToast(json?.message || "Failed to save redirect.");
    }
  };

  const handleDeleteRedirect = async (id: string) => {
    const res = await fetch("/api/seo/redirects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteRedirect", id }),
    });
    const json = await res.json();
    if (json?.success) {
      setGov(json.data);
      triggerToast("Redirect rule removed.");
    }
  };

  const handleUpdateCrawlerPolicy = async (patch: Partial<SeoGovernanceStore["crawlerPolicy"]>) => {
    if (!gov) return;
    const updated = { ...gov.crawlerPolicy, ...patch };
    const res = await fetch("/api/seo/redirects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateCrawlerPolicy", ...updated }),
    });
    const json = await res.json();
    if (json?.success) {
      setGov(json.data);
      triggerToast("robots.txt & AI crawler policy updated.");
    }
  };

  const handleToggleNoindex = async (p: string) => {
    if (!p.trim()) return;
    const res = await fetch("/api/seo/redirects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggleNoindex", path: p }),
    });
    const json = await res.json();
    if (json?.success) {
      setGov(json.data);
      setNewNoindex("");
      triggerToast("Updated noindex sitemap exclusion.");
    }
  };

  const handleSaveIntegrations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gov) return;
    const res = await fetch("/api/seo/redirects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateIntegrations", ...gov.integrations }),
    });
    const json = await res.json();
    if (json?.success) {
      setGov(json.data);
      triggerToast("GSC, GA4 & Bing Webmaster properties saved.");
    }
  };

  const handlePingIndexNow = async () => {
    setPingingIndexNow(true);
    try {
      const urls = indexNowUrls
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch("/api/seo/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls }),
      });
      const json = await res.json();
      triggerToast(
        json?.success
          ? `IndexNow submitted ${json.submittedCount} URLs.`
          : json?.message || "IndexNow unavailable."
      );
    } finally {
      setPingingIndexNow(false);
    }
  };

  const handleAiGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);
    try {
      const res = await fetch("/api/seo/ai-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aiForm),
      });
      const json = await res.json();
      if (json?.success) {
        setAiDrafts(json.data || []);
        triggerToast("AI draft generated in Under-Review queue.");
      } else {
        triggerToast(json?.message || "AI provider not configured.");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleDraftStatus = async (id: string, editorial_status: AiSeoDraftRecord["editorial_status"]) => {
    const res = await fetch("/api/seo/ai-generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateStatus", id, editorial_status }),
    });
    const json = await res.json();
    if (json?.success) {
      setAiDrafts(json.data || []);
      triggerToast(`Editorial status updated to "${editorial_status}".`);
    }
  };

  const handleValidateSchema = () => {
    try {
      const parsed = JSON.parse(schemaInput);
      const errors: string[] = [];
      if (parsed["@context"] !== "https://schema.org") {
        errors.push('Missing or invalid "@context": expected "https://schema.org".');
      }
      if (!parsed["@type"]) {
        errors.push('Missing "@type" property.');
      }
      if (parsed.aggregateRating && (!parsed.aggregateRating.ratingValue || !parsed.aggregateRating.reviewCount)) {
        errors.push("aggregateRating must specify genuine verified ratingValue & reviewCount.");
      }
      setSchemaValidation({
        ok: errors.length === 0,
        messages: errors.length === 0 ? ["Valid Schema.org JSON-LD structure."] : errors,
      });
    } catch (e: unknown) {
      setSchemaValidation({
        ok: false,
        messages: [`JSON syntax error: ${e instanceof Error ? e.message : "Invalid JSON"}`],
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-Navigation Pills */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "overview", label: "SEO Overview", icon: Activity },
            { id: "audit", label: "Audit & Links", icon: FileSearch },
            { id: "sitemaps", label: "Sitemaps, Robots & AEO", icon: Globe },
            { id: "redirects", label: "Redirects & Noindex", icon: Link2 },
            { id: "ai-generator", label: "AI Draft Queue", icon: Bot },
            { id: "schema", label: "Schema Validator", icon: Code2 },
            { id: "integrations", label: "GSC, GA4 & Attribution", icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubView(item.id as SubView)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  subView === item.id
                    ? "bg-slate-950 text-white"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={loadAll}
          disabled={loadingAudit}
          className="px-3.5 py-2 rounded-xl bg-[#0FD4C0]/20 hover:bg-[#0FD4C0]/30 text-[#065f56] text-xs font-black flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadingAudit ? "animate-spin" : ""}`} />
          <span>Run Live Sweep</span>
        </button>
      </div>

      {/* 1. OVERVIEW */}
      {subView === "overview" && audit && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Indexable Footprint</div>
              <div className="text-3xl font-black text-slate-950 mt-1">
                {audit.summary.totalIndexableUrls}
              </div>
              <div className="text-xs text-slate-600 mt-1">
                {audit.summary.publishedBlogsCount} Blogs &middot; {audit.summary.solutionsAndLocationsCount} Solutions/Cities
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Technical Health Score</div>
              <div className="text-3xl font-black text-[#089e8f] mt-1">
                {audit.summary.healthScore}%
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Checked {new Date(audit.checkedAt).toLocaleTimeString()}
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Open Audit Issues</div>
              <div className="text-3xl font-black text-amber-600 mt-1">
                {audit.summary.openIssuesCount}
              </div>
              <div className="text-xs text-slate-600 mt-1">
                {audit.summary.criticalCount} Critical &middot; {audit.summary.highCount} High
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Avg. Blog Depth</div>
              <div className="text-3xl font-black text-slate-950 mt-1">
                {audit.summary.averageBlogWordCount} w
              </div>
              <div className="text-xs text-slate-600 mt-1">
                {audit.summary.cannibalizationCount} Intent overlap alerts
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h3 className="text-sm font-black text-slate-950">
              Active Enterprise SEO, AEO &amp; GEO Endpoints
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {[
                { label: "Sitemap Index XML", href: "/sitemap-index.xml" },
                { label: "Unified XML Sitemap", href: "/sitemap.xml" },
                { label: "Blogs & Images Sitemaps", href: "/sitemaps/blogs.xml" },
                { label: "Robots & AI Bot Policy", href: "/robots.txt" },
                { label: "AEO / GEO llms.txt", href: "/llms.txt" },
                { label: "Full Knowledge llms-full.txt", href: "/llms-full.txt" },
                { label: "RSS 2.0 Insight Feed", href: "/feed.xml" },
                { label: "RFC 9116 security.txt", href: "/.well-known/security.txt" },
                { label: "Web App Manifest", href: "/manifest.webmanifest" },
              ].map((ep) => (
                <a
                  key={ep.href}
                  href={ep.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-50 hover:bg-[#0FD4C0]/10 border border-slate-200 flex items-center justify-between font-semibold text-slate-800"
                >
                  <span>{ep.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#089e8f]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. LIVE TECHNICAL AUDIT & CANNIBALIZATION */}
      {subView === "audit" && audit && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-950">
                Detected Technical SEO Issues ({audit.issues.length})
              </h3>
              <span className="text-xs text-slate-500">
                Scanned across {audit.summary.totalIndexableUrls} URLs
              </span>
            </div>

            {audit.issues.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero critical, high, or broken-link issues found in this scan!</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-2.5 font-bold">Severity</th>
                      <th className="p-2.5 font-bold">Issue</th>
                      <th className="p-2.5 font-bold">Affected URL</th>
                      <th className="p-2.5 font-bold">Recommended Fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {audit.issues.slice(0, 50).map((issue) => (
                      <tr key={issue.id} className="border-b border-slate-100">
                        <td className="p-2.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              issue.severity === "critical"
                                ? "bg-rose-100 text-rose-800"
                                : issue.severity === "high"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {issue.severity}
                          </span>
                        </td>
                        <td className="p-2.5 font-bold text-slate-900">{issue.issueType}</td>
                        <td className="p-2.5 font-mono text-[11px] text-slate-700 max-w-xs truncate">
                          {issue.affectedUrl}
                        </td>
                        <td className="p-2.5 text-slate-600">{issue.recommendedFix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {audit.cannibalizationWarnings.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-amber-200 space-y-3">
              <div className="flex items-center gap-2 text-amber-800 font-black text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>Keyword Cannibalization Warnings ({audit.cannibalizationWarnings.length})</span>
              </div>
              <div className="space-y-2 text-xs">
                {audit.cannibalizationWarnings.slice(0, 15).map((w) => (
                  <div key={w.keyword} className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                    <div className="font-bold text-slate-900">Keyword: &ldquo;{w.keyword}&rdquo;</div>
                    <div className="font-mono text-[11px] text-slate-600 mt-1">
                      Competing URLs: {w.urls.join(" | ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. SITEMAPS, ROBOTS & AI CRAWLERS */}
      {subView === "sitemaps" && gov && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-950">AI Search vs. Training Crawler Policy</h3>
            <p className="text-xs text-slate-600">
              Separates answer-engine discovery crawlers from model-training scrapers inside <code className="bg-slate-100 px-1 rounded">/robots.txt</code>.
            </p>
            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-900">Allow AI Search / Retrieval Bots</div>
                  <div className="text-slate-600">OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot</div>
                </div>
                <input
                  type="checkbox"
                  checked={gov.crawlerPolicy.allowAiSearchBots}
                  onChange={(e) => handleUpdateCrawlerPolicy({ allowAiSearchBots: e.target.checked })}
                  className="w-4 h-4 accent-[#089e8f]"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-900">Allow AI Model-Training Scrapers</div>
                  <div className="text-slate-600">GPTBot, CCBot, Google-Extended, Bytespider</div>
                </div>
                <input
                  type="checkbox"
                  checked={gov.crawlerPolicy.allowAiTrainingBots}
                  onChange={(e) => handleUpdateCrawlerPolicy({ allowAiTrainingBots: e.target.checked })}
                  className="w-4 h-4 accent-[#089e8f]"
                />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-950">Split XML Sitemaps &amp; Bing IndexNow</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: "Sitemap Index", url: "/sitemap-index.xml" },
                { label: "Core Pages", url: "/sitemaps/pages.xml" },
                { label: "Products XML", url: "/sitemaps/products.xml" },
                { label: "Industries XML", url: "/sitemaps/industries.xml" },
                { label: "Solutions & Cities", url: "/sitemaps/solutions.xml" },
                { label: "Blogs XML", url: "/sitemaps/blogs.xml" },
                { label: "Images Sitemap", url: "/sitemaps/images.xml" },
                { label: "RSS Feed XML", url: "/feed.xml" },
              ].map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 font-bold text-slate-800 flex items-center justify-between"
                >
                  <span>{s.label}</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="pt-2 space-y-2">
              <label className="text-[11px] font-bold text-slate-700 block">
                Instant IndexNow URL Submission (1 URL per line, requires server INDEXNOW_KEY)
              </label>
              <textarea
                rows={3}
                value={indexNowUrls}
                onChange={(e) => setIndexNowUrls(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono"
              />
              <button
                type="button"
                onClick={handlePingIndexNow}
                disabled={pingingIndexNow}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                {pingingIndexNow ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Ping IndexNow</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. REDIRECTS & NOINDEX */}
      {subView === "redirects" && gov && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handleSaveRedirect} className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-950">301 / 302 / 410 Redirect Manager</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="/old-path"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
              <input
                type="text"
                placeholder={newStatus === 410 ? "(Gone - No Target)" : "/new-canonical-path"}
                disabled={newStatus === 410}
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(Number(e.target.value) as 301 | 302 | 410)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              >
                <option value={301}>301 Permanent</option>
                <option value={302}>302 Temporary</option>
                <option value={410}>410 Gone</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Optional migration note..."
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-950 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Redirect Rule</span>
            </button>

            <div className="space-y-2 pt-2">
              {gov.redirects.map((r) => (
                <div
                  key={r.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 font-black mr-2">
                      {r.status_code}
                    </span>
                    <span className="font-mono text-slate-900">{r.source_path}</span>
                    {r.status_code !== 410 && (
                      <span className="text-slate-600 font-mono"> &rarr; {r.target_url}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteRedirect(r.id)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-950">Noindex &amp; Sitemap Exclusion List</h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="/path-to-exclude"
                value={newNoindex}
                onChange={(e) => setNewNoindex(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => handleToggleNoindex(newNoindex)}
                className="px-4 py-2 rounded-xl bg-slate-950 text-white font-bold text-xs cursor-pointer"
              >
                Exclude
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {gov.noindexPaths.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleToggleNoindex(p)}
                  className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-mono font-bold cursor-pointer"
                  title="Click to remove from noindex list"
                >
                  {p} &times;
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. AI CONTENT GENERATOR WITH EDITORIAL APPROVAL GATE */}
      {subView === "ai-generator" && (
        <div className="space-y-6">
          <form onSubmit={handleAiGenerate} className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#089e8f]" />
                <span>AI SEO Draft Generator (Human Approval Required Before Publish)</span>
              </h3>
              <div className="flex gap-2 text-[11px] font-bold">
                <span className={`px-2.5 py-0.5 rounded-full ${aiConfig.gemini ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                  Gemini: {aiConfig.gemini ? "Connected" : "Env Unset"}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full ${aiConfig.openai ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                  OpenAI: {aiConfig.openai ? "Connected" : "Env Unset"}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full ${aiConfig.fastapi ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                  FastAPI: {aiConfig.fastapi ? "Connected" : "Env Unset"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Primary Keyword *"
                value={aiForm.primary_keyword}
                onChange={(e) => setAiForm({ ...aiForm, primary_keyword: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200 font-semibold"
              />
              <input
                type="text"
                placeholder="Secondary Keywords (comma-separated)"
                value={aiForm.secondary_keywords}
                onChange={(e) => setAiForm({ ...aiForm, secondary_keywords: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                placeholder="Target Location (e.g. Pune, Mumbai, India)"
                value={aiForm.location}
                onChange={(e) => setAiForm({ ...aiForm, location: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                placeholder="Industry"
                value={aiForm.industry}
                onChange={(e) => setAiForm({ ...aiForm, industry: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                placeholder="Product"
                value={aiForm.product}
                onChange={(e) => setAiForm({ ...aiForm, product: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <select
                value={aiForm.content_type}
                onChange={(e) => setAiForm({ ...aiForm, content_type: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-200 font-bold"
              >
                <option value="Blog Guide">Blog Guide</option>
                <option value="Comparison Page">Comparison Page</option>
                <option value="Location Landing Page">Location Landing Page</option>
                <option value="Product Documentation">Product Documentation</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={aiLoading}
              className="px-5 py-2.5 rounded-xl bg-slate-950 text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
            >
              {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
              <span>Generate AI Draft</span>
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
              Editorial Review Queue ({aiDrafts.length})
            </h4>
            {aiDrafts.length === 0 ? (
              <p className="text-xs text-slate-500">No AI drafts queued yet.</p>
            ) : (
              <div className="space-y-2.5">
                {aiDrafts.map((d) => (
                  <div key={d.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-bold text-slate-900">{d.seo_title}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        {d.suggested_url} &middot; {d.model_used} &middot; Status:{" "}
                        <strong className="uppercase">{d.editorial_status}</strong>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDraftStatus(d.id, "under_review")}
                        className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold cursor-pointer"
                      >
                        Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDraftStatus(d.id, "approved")}
                        className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold cursor-pointer"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. SCHEMA VALIDATOR */}
      {subView === "schema" && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
          <h3 className="text-sm font-black text-slate-950">Schema.org JSON-LD Live Validator</h3>
          <textarea
            rows={10}
            value={schemaInput}
            onChange={(e) => setSchemaInput(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 font-mono text-xs bg-slate-50"
          />
          <button
            type="button"
            onClick={handleValidateSchema}
            className="px-5 py-2.5 rounded-xl bg-slate-950 text-white font-bold text-xs cursor-pointer"
          >
            Validate JSON-LD Structure
          </button>
          {schemaValidation && (
            <div
              className={`p-3.5 rounded-xl border text-xs font-bold ${
                schemaValidation.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-rose-50 border-rose-200 text-rose-800"
              }`}
            >
              {schemaValidation.messages.join(" ")}
            </div>
          )}
        </div>
      )}

      {/* 7. GSC, GA4, BING & REAL LEAD ATTRIBUTION */}
      {subView === "integrations" && gov && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handleSaveIntegrations} className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-950">Search Engine Properties (Secrets Kept Server-Side)</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Google Search Console Property URL</label>
                <input
                  type="text"
                  placeholder="sc-domain:flowzen.in or https://flowzen.in/"
                  value={gov.integrations.gscPropertyUrl}
                  onChange={(e) =>
                    setGov({ ...gov, integrations: { ...gov.integrations, gscPropertyUrl: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Google Analytics 4 Measurement ID</label>
                <input
                  type="text"
                  placeholder="G-XXXXXXXXXX"
                  value={gov.integrations.ga4MeasurementId}
                  onChange={(e) =>
                    setGov({ ...gov, integrations: { ...gov.integrations, ga4MeasurementId: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Bing Webmaster Verified Site URL</label>
                <input
                  type="text"
                  placeholder="https://flowzen.in"
                  value={gov.integrations.bingSiteUrl}
                  onChange={(e) =>
                    setGov({ ...gov, integrations: { ...gov.integrations, bingSiteUrl: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-slate-950 text-white font-bold text-xs cursor-pointer"
            >
              Save Integration Config
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h3 className="text-sm font-black text-slate-950">
              Captured Lead &amp; AI Referral Attribution ({attributedLeads.length} Leads)
            </h3>
            <p className="text-xs text-slate-600">
              Shows genuine recorded first-touch UTMs, landing URLs, and identifiable AI referrers (no mock numbers).
            </p>
            {attributedLeads.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                Submit a test inquiry via the Contact/Demo form to verify UTM &amp; AI referral capture live.
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto text-xs">
                {attributedLeads.slice(0, 15).map((lead) => (
                  <div key={lead.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="font-bold text-slate-900">
                      {lead.name} &mdash; {lead.company_name}
                    </div>
                    <div className="font-mono text-[11px] text-slate-600 break-all">
                      Source: {lead.utm_source || "direct/organic"} &middot; AI Ref:{" "}
                      {lead.ai_referral_engine || "none"} &middot; URL: {lead.source_url || "/"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
