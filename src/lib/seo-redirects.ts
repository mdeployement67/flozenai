import fs from "fs/promises";
import path from "path";

export interface RedirectRule {
  id: string;
  source_path: string;
  target_url: string;
  status_code: 301 | 302 | 410;
  is_active: boolean;
  hits: number;
  notes?: string;
  updated_at: string;
}

export interface NotFoundRecord {
  path: string;
  referrer: string;
  user_agent: string;
  hits: number;
  last_seen_at: string;
}

export interface CrawlerPolicy {
  allowAiSearchBots: boolean;
  allowAiTrainingBots: boolean;
  enforceWwwCanonical: "none" | "strip-www" | "add-www";
  securityContactEmail: string;
}

export interface SeoIntegrationSettings {
  gscPropertyUrl: string;
  ga4MeasurementId: string;
  bingSiteUrl: string;
  indexNowEndpoint: string;
}

export interface SeoGovernanceStore {
  redirects: RedirectRule[];
  notFoundLogs: NotFoundRecord[];
  noindexPaths: string[];
  crawlerPolicy: CrawlerPolicy;
  integrations: SeoIntegrationSettings;
}

const DEFAULT_GOVERNANCE: SeoGovernanceStore = {
  redirects: [
    {
      id: "red-default-1",
      source_path: "/blogs",
      target_url: "/blog",
      status_code: 301,
      is_active: true,
      hits: 0,
      notes: "Normalize plural /blogs path to canonical /blog",
      updated_at: "2026-12-05T00:00:00.000Z",
    },
    {
      id: "red-default-2",
      source_path: "/industry/real-estate",
      target_url: "/industries/real-estate",
      status_code: 301,
      is_active: true,
      hits: 0,
      notes: "Normalize singular Laravel industry URL to Next.js canonical",
      updated_at: "2026-12-05T00:00:00.000Z",
    },
  ],
  notFoundLogs: [],
  noindexPaths: ["/admin", "/admin/login", "/login"],
  crawlerPolicy: {
    allowAiSearchBots: true,
    allowAiTrainingBots: false,
    enforceWwwCanonical: "none",
    securityContactEmail: "security@flowzen.in",
  },
  integrations: {
    gscPropertyUrl: "",
    ga4MeasurementId: "",
    bingSiteUrl: "",
    indexNowEndpoint: "https://api.indexnow.org/indexnow",
  },
};

const STORE_PATH = path.join(process.cwd(), "data", "seo-governance.json");

export async function readSeoGovernance(): Promise<SeoGovernanceStore> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SeoGovernanceStore>;
    return {
      redirects: Array.isArray(parsed.redirects) ? parsed.redirects : DEFAULT_GOVERNANCE.redirects,
      notFoundLogs: Array.isArray(parsed.notFoundLogs) ? parsed.notFoundLogs : [],
      noindexPaths: Array.isArray(parsed.noindexPaths)
        ? parsed.noindexPaths
        : DEFAULT_GOVERNANCE.noindexPaths,
      crawlerPolicy: {
        ...DEFAULT_GOVERNANCE.crawlerPolicy,
        ...(parsed.crawlerPolicy || {}),
      },
      integrations: {
        ...DEFAULT_GOVERNANCE.integrations,
        ...(parsed.integrations || {}),
      },
    };
  } catch {
    return DEFAULT_GOVERNANCE;
  }
}

export async function writeSeoGovernance(store: SeoGovernanceStore): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function readSeoCrawlerPolicy(): Promise<CrawlerPolicy> {
  const store = await readSeoGovernance();
  return store.crawlerPolicy;
}

export function normalizeSeoPath(inputPath: string): string {
  const trimmed = (inputPath || "").trim();
  if (!trimmed) return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, "") : "/";
}
