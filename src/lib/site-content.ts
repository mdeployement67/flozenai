import { PRODUCTS as DEFAULT_PRODUCTS, INDUSTRIES as DEFAULT_INDUSTRIES } from "./seo-data";
import { INITIAL_REVIEWS as DEFAULT_REVIEWS, ReviewItem } from "./reviews-data";

export interface HeroContent {
  badge: string;
  headline_line1: string;
  headline_line2: string;
  description: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
  video_url: string;
  trust_items: {
    title: string;
    subtitle: string;
  }[];
}

export interface DynamicProduct {
  id: string | number;
  slug: string;
  sortOrder: number;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription?: string;
  features: string[];
  modules?: { id: string; title: string; badge: string; desc: string; points: string[]; color: string }[];
  metrics: { value: string; label: string }[];
  whyChoose?: { title: string; desc: string; icon: string }[];
  comparisonTable?: { feature: string; flowzen: boolean; competitor: boolean; competitorLabel: string }[];
  targetAudience?: string[];
  industries?: string[];
  integrations?: string[];
  faqs?: { q: string; a: string }[];
  priceStarting: string;
  priceMonthly?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  heroColor?: string;
  category?: string;
  status: "active" | "draft";
}

export interface DynamicIndustry {
  slug: string;
  sortOrder?: number;
  title: string;
  shortTitle?: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline?: string;
  targetAudience?: string;
  challenges?: { problem: string; solution: string }[];
  features?: { title: string; desc: string }[];
  faqs?: { q: string; a: string }[];
  relatedProducts?: string[];
  stats: { value: string; label: string }[];
  status: "active" | "draft";
}

export interface SiteSettings {
  brand_name?: string;
  company_name: string;
  short_code?: string;
  logo_url?: string;
  tagline: string;
  phone: string;
  secondary_phone?: string;
  whatsapp: string;
  email: string;
  sales_email?: string;
  address: string;
  hours: string;
  brand_color: string;
  twitter_handle?: string;
  domain_display?: string;
}

// Initial Defaults
export const INITIAL_HERO: HeroContent = {
  badge: "Next-Gen Enterprise AI Architecture • Designed for India",
  headline_line1: "India's Leading AI Operating Suite.",
  headline_line2: "High-Velocity Enterprise Growth.",
  description:
    "Eliminate disconnected spreadsheets and rigid legacy software. Flowzen unifies Manufacturing ERP, Healthcare Clinics, Optical Retail, Travel Agencies, and Corporate B2B Pipelines into a lightning-fast intelligent platform.",
  cta_primary_text: "Schedule Live Demo",
  cta_primary_link: "#demo-section",
  cta_secondary_text: "Explore Flowzen",
  cta_secondary_link: "/products",
  video_url: "/videos/flowzen-intro.mp4",
  trust_items: [
    { title: "GST E-Invoicing", subtitle: "100% Tax Compliant" },
    { title: "ABDM Ready", subtitle: "Encrypted Data" },
    { title: "WhatsApp Native", subtitle: "1-Click Updates" },
    { title: "Hybrid Cloud", subtitle: "Private Server" },
  ],
};

export const INITIAL_DYNAMIC_PRODUCTS: DynamicProduct[] = DEFAULT_PRODUCTS.map(
  (p, index) => ({
    id: index + 1,
    slug: p.slug,
    sortOrder: p.sortOrder ?? index + 1,
    name: p.name,
    badge: p.badge,
    tagline: p.tagline,
    description: p.description,
    longDescription: p.longDescription,
    features: p.features,
    modules: p.modules,
    metrics: p.metrics,
    whyChoose: p.whyChoose,
    comparisonTable: p.comparisonTable,
    targetAudience: p.targetAudience,
    industries: p.industries,
    integrations: p.integrations,
    faqs: p.faqs,
    priceStarting: p.priceStarting,
    priceMonthly: p.priceMonthly,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    seoKeywords: p.seoKeywords,
    heroColor: p.heroColor,
    category: p.category,
    status: "active" as const,
  })
);

export const INITIAL_DYNAMIC_INDUSTRIES: DynamicIndustry[] = DEFAULT_INDUSTRIES.map(
  (ind, index) => ({
    slug: ind.slug,
    sortOrder: index + 1,
    title: ind.title,
    shortTitle: ind.shortTitle,
    badge: ind.badge,
    heroHeadline: ind.heroHeadline,
    heroSubheadline: ind.heroSubheadline,
    targetAudience: ind.targetAudience,
    challenges: ind.challenges,
    features: ind.features,
    faqs: ind.faqs,
    relatedProducts: ind.relatedProducts,
    stats: ind.stats,
    status: "active" as const,
  })
);

export const INITIAL_SETTINGS: SiteSettings = {
  brand_name: "Flowzen",
  company_name: "Flowzen Technologies",
  short_code: "FLZ",
  logo_url: "/images/flowzen-logo.png",
  tagline: "India's Premier AI Operating Suite for Manufacturing, Healthcare & Retail",
  phone: "+91 98210 12345",
  secondary_phone: "+91 120 4567890",
  whatsapp: "+91 98210 12345",
  email: "support@flowzen.in",
  sales_email: "sales@flowzen.in",
  address: "Ecotech Industrial Area, Greater Noida, Delhi NCR, UP - 201306",
  hours: "Mon - Sat, 9:30 AM to 6:30 PM IST",
  brand_color: "#0FD4C0",
  twitter_handle: "@flowzencrm",
  domain_display: "flowzen.ai",
};

export interface CustomLocationSeoPage {
  id: string | number;
  slug: string;           // e.g. "best-real-estate-crm-in-jaipur"
  productSlug: string;    // linked static product template e.g. "real-estate-crm"
  locationName: string;   // e.g. "Jaipur"
  h1Title: string;        // e.g. "Best Real Estate CRM in Jaipur — Flowzen"
  seoTitle: string;
  metaDescription: string;
  targetKeyword: string;
  keywords: string[];
  localHubs: string;
  complianceHighlight: string;
  customContentHtml?: string;
  status: "active" | "draft";
}

// LocalStorage Keys
export const STORAGE_KEYS = {
  HERO: "flowzen_hero_content",
  PRODUCTS: "flowzen_dynamic_products",
  REVIEWS: "flowzen_crm_reviews",
  INDUSTRIES: "flowzen_dynamic_industries",
  SETTINGS: "flowzen_site_settings",
  LEADS: "flowzen_demo_leads",
  SEO_PAGES: "flowzen_custom_seo_pages",
};
