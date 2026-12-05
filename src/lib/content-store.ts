import fs from "fs/promises";
import path from "path";
import { PRODUCTS, INDUSTRIES, AI_SEO_PAGES, type ProductItem, type IndustryItem, type AiLandingPage } from "./seo-data";
import { applyBrandDeep, resolveBrandSettings } from "./brand";
import {
  INITIAL_HERO,
  INITIAL_DYNAMIC_PRODUCTS,
  INITIAL_DYNAMIC_INDUSTRIES,
  INITIAL_SETTINGS,
  type HeroContent,
  type DynamicProduct,
  type DynamicIndustry,
  type SiteSettings,
  type CustomLocationSeoPage,
} from "./site-content";
import {
  GENERATED_LOCATION_SEO_PAGES,
  type GeneratedLocationSeoPage,
} from "./seo-locations";

export interface StoredSiteContent {
  hero: HeroContent;
  products: DynamicProduct[];
  industries: DynamicIndustry[];
  settings: SiteSettings;
  seoPages?: CustomLocationSeoPage[];
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "site-content.json");

function buildDefaultContent(): StoredSiteContent {
  return {
    hero: { ...INITIAL_HERO },
    products: [...INITIAL_DYNAMIC_PRODUCTS],
    industries: [...INITIAL_DYNAMIC_INDUSTRIES],
    settings: { ...INITIAL_SETTINGS },
    seoPages: [],
  };
}

export async function readSiteContent(): Promise<StoredSiteContent> {
  const defaults = buildDefaultContent();
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredSiteContent>;

    const products = Array.isArray(parsed.products) && parsed.products.length > 0
      ? parsed.products.map((p, idx) => {
          const base = INITIAL_DYNAMIC_PRODUCTS.find((dp) => dp.slug === p.slug);
          return {
            ...(base || {}),
            ...p,
            sortOrder: p.sortOrder ?? base?.sortOrder ?? idx + 1,
          } as DynamicProduct;
        })
      : defaults.products;

    const industries = Array.isArray(parsed.industries) && parsed.industries.length > 0
      ? parsed.industries.map((ind, idx) => {
          const base = INITIAL_DYNAMIC_INDUSTRIES.find((di) => di.slug === ind.slug);
          return {
            ...(base || {}),
            ...ind,
            sortOrder: ind.sortOrder ?? base?.sortOrder ?? idx + 1,
          } as DynamicIndustry;
        })
      : defaults.industries;

    const resolvedSettings = resolveBrandSettings(parsed.settings);
    return {
      hero: parsed.hero ? { ...defaults.hero, ...parsed.hero } : defaults.hero,
      products: [...products].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)),
      industries: [...industries].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)),
      settings: resolvedSettings,
      seoPages: Array.isArray(parsed.seoPages) ? parsed.seoPages : [],
    };
  } catch {
    return defaults;
  }
}

export async function getBrandedSiteContent(): Promise<StoredSiteContent> {
  const raw = await readSiteContent();
  return {
    ...raw,
    hero: applyBrandDeep(raw.hero, raw.settings),
    products: applyBrandDeep(raw.products, raw.settings),
    industries: applyBrandDeep(raw.industries, raw.settings),
    seoPages: raw.seoPages ? applyBrandDeep(raw.seoPages, raw.settings) : [],
  };
}

export async function getBrandedAiSeoPages(): Promise<AiLandingPage[]> {
  const { settings } = await readSiteContent();
  return applyBrandDeep(AI_SEO_PAGES, settings);
}

export async function writeSiteContent(nextContent: StoredSiteContent): Promise<void> {
  const dir = path.dirname(DATA_FILE_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(nextContent, null, 2), "utf8");
}

function toProductItem(dp: DynamicProduct, idx: number): ProductItem {
  const matched = PRODUCTS.find((p) => p.slug === dp.slug);
  const base: ProductItem = matched || {
    slug: dp.slug,
    sortOrder: dp.sortOrder ?? idx + 1,
    name: dp.name,
    badge: dp.badge,
    tagline: dp.tagline,
    description: dp.description,
    longDescription: dp.longDescription || dp.description,
    features: dp.features || [],
    modules: dp.modules || [],
    metrics: dp.metrics || [{ value: "99%", label: "Automation Efficiency" }],
    whyChoose: dp.whyChoose || [],
    comparisonTable: dp.comparisonTable || [],
    targetAudience: dp.targetAudience || ["Indian Enterprises", "Growing SMBs"],
    industries: dp.industries || ["Enterprise", "B2B Services"],
    integrations: dp.integrations || ["WhatsApp Business API", "Tally Prime", "Razorpay"],
    faqs: dp.faqs || [],
    category: dp.category || "Enterprise CRM & ERP",
    priceStarting: dp.priceStarting || "₹14,999/month",
    priceMonthly: dp.priceMonthly || dp.priceStarting || "₹14,999",
    seoTitle: dp.seoTitle || `${dp.name} | Features, Pricing & Demo | Flowzen`,
    seoDescription: dp.seoDescription || dp.description.slice(0, 160),
    seoKeywords: dp.seoKeywords || [dp.name, dp.badge],
    heroColor: dp.heroColor || "#0FD4C0",
    status: dp.status || "active",
  };
  return {
    ...base,
    slug: dp.slug || base.slug,
    sortOrder: dp.sortOrder ?? base.sortOrder ?? idx + 1,
    name: dp.name || base.name,
    badge: dp.badge || base.badge,
    tagline: dp.tagline || base.tagline,
    description: dp.description || base.description,
    longDescription: dp.longDescription ?? base.longDescription,
    features: dp.features?.length ? dp.features : base.features,
    modules: dp.modules?.length ? dp.modules : base.modules,
    metrics: dp.metrics?.length ? dp.metrics : base.metrics,
    whyChoose: dp.whyChoose?.length ? dp.whyChoose : base.whyChoose,
    comparisonTable: dp.comparisonTable?.length ? dp.comparisonTable : base.comparisonTable,
    targetAudience: dp.targetAudience?.length ? dp.targetAudience : base.targetAudience,
    industries: dp.industries?.length ? dp.industries : base.industries,
    integrations: dp.integrations?.length ? dp.integrations : base.integrations,
    faqs: dp.faqs?.length ? dp.faqs : base.faqs,
    category: dp.category || base.category,
    priceStarting: dp.priceStarting || base.priceStarting,
    priceMonthly: dp.priceMonthly || base.priceMonthly,
    seoTitle: dp.seoTitle || base.seoTitle,
    seoDescription: dp.seoDescription || base.seoDescription,
    seoKeywords: dp.seoKeywords?.length ? dp.seoKeywords : base.seoKeywords,
    heroColor: dp.heroColor || base.heroColor,
    status: dp.status || "active",
  };
}

export async function getMergedProducts(includeDrafts = false): Promise<ProductItem[]> {
  const stored = await readSiteContent();
  const mapped = stored.products
    .filter((dp) => includeDrafts || dp.status !== "draft")
    .map((dp, idx) => toProductItem(dp, idx))
    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));

  return applyBrandDeep(mapped, stored.settings);
}

export async function getMergedProductBySlug(slug: string): Promise<ProductItem | undefined> {
  const all = await getMergedProducts(true);
  const found = all.find((p) => p.slug === slug);
  if (found) return found;
  const fallback = PRODUCTS.find((p) => p.slug === slug);
  if (!fallback) return undefined;
  const { settings } = await readSiteContent();
  return applyBrandDeep(fallback, settings);
}

export async function getMergedIndustries(includeDrafts = false): Promise<IndustryItem[]> {
  const stored = await readSiteContent();
  const mapped = stored.industries
    .filter((di) => includeDrafts || di.status !== "draft")
    .map((di) => {
      const matched = INDUSTRIES.find((i) => i.slug === di.slug);
      const base: IndustryItem = matched || {
        slug: di.slug,
        title: di.title,
        shortTitle: di.shortTitle || di.title.split(" ")[0] || di.title,
        badge: di.badge,
        heroHeadline: di.heroHeadline,
        heroSubheadline: di.heroSubheadline || di.heroHeadline,
        challenges: di.challenges || [],
        features: di.features || [],
        stats: di.stats || [],
        faqs: di.faqs || [],
        targetAudience: di.targetAudience || "Indian Enterprises & Growing Teams",
        relatedProducts: di.relatedProducts?.length ? di.relatedProducts : ["corporate-sales-crm"],
      };
      return {
        ...base,
        slug: di.slug || base.slug,
        title: di.title || base.title,
        shortTitle: di.shortTitle || base.shortTitle,
        badge: di.badge || base.badge,
        heroHeadline: di.heroHeadline || base.heroHeadline,
        heroSubheadline: di.heroSubheadline || base.heroSubheadline,
        targetAudience: di.targetAudience || base.targetAudience,
        challenges: di.challenges?.length ? di.challenges : base.challenges,
        features: di.features?.length ? di.features : base.features,
        faqs: di.faqs?.length ? di.faqs : base.faqs,
        relatedProducts: di.relatedProducts?.length ? di.relatedProducts : base.relatedProducts,
        stats: di.stats?.length ? di.stats : base.stats,
      };
    });
  return applyBrandDeep(mapped, stored.settings);
}

function convertCustomSeoPage(cp: CustomLocationSeoPage): GeneratedLocationSeoPage | null {
  if (cp.status === "draft") {
    return null;
  }
  const product = PRODUCTS.find((p) => p.slug === cp.productSlug) || PRODUCTS[0];
  return {
    slug: cp.slug,
    productSlug: product.slug,
    locationSlug: cp.locationName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    locationName: cp.locationName,
    product,
    h1Title: cp.h1Title || `${product.name} in ${cp.locationName}`,
    seoTitle: cp.seoTitle || `${cp.h1Title} | Flowzen`,
    metaDescription: cp.metaDescription || product.description.slice(0, 160),
    targetKeyword: cp.targetKeyword || `${product.name} in ${cp.locationName}`,
    keywords: cp.keywords?.length ? cp.keywords : [...(product.seoKeywords || []), cp.targetKeyword],
    localContextParagraph:
      cp.customContentHtml && cp.customContentHtml.trim().length > 0
        ? cp.customContentHtml
        : `${product.name} is tailored for businesses in ${cp.locationName} (${cp.localHubs || cp.locationName}). ${cp.complianceHighlight || "100% GST, WhatsApp Business API & enterprise automation ready."}`,
    localHubs: cp.localHubs || cp.locationName,
    complianceHighlight: cp.complianceHighlight || "GST, WhatsApp API & Enterprise Cloud Ready",
    localFaq: {
      q: `Does Flowzen support ${product.name} setup in ${cp.locationName}?`,
      a: `Yes, Flowzen offers full implementation, migration, and live support across ${cp.locationName} (${cp.localHubs || cp.locationName}).`,
    },
  };
}

export async function resolveLocationSeoPage(
  slug: string
): Promise<GeneratedLocationSeoPage | undefined> {
  const stored = await readSiteContent();
  const customMatch = (stored.seoPages || []).find((cp) => cp.slug === slug);
  if (customMatch) {
    const converted = convertCustomSeoPage(customMatch);
    if (converted) {
      return applyBrandDeep(converted, stored.settings);
    }
  }
  const generated = GENERATED_LOCATION_SEO_PAGES.find((p) => p.slug === slug);
  return generated ? applyBrandDeep(generated, stored.settings) : undefined;
}

export async function getAllCustomSeoPages(): Promise<GeneratedLocationSeoPage[]> {
  const stored = await readSiteContent();
  const list = (stored.seoPages || [])
    .map(convertCustomSeoPage)
    .filter((item): item is GeneratedLocationSeoPage => item !== null);
  return applyBrandDeep(list, stored.settings);
}
