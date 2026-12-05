import fs from "fs/promises";
import path from "path";
import type { BlogPost, BlogSummaryItem } from "./blog-types";
import { toBlogSummary } from "./blog-types";
import { readSiteContent } from "./content-store";
import { applyBrandDeep } from "./brand";
import { enrichBlogKeywords } from "./blog-keywords";
import { PILLAR_BLOGS } from "./blogs/pillar-blogs";
import { REAL_ESTATE_BLOGS } from "./blogs/real-estate-blogs";
import { MANUFACTURING_BLOGS } from "./blogs/manufacturing-blogs";
import { HEALTHCARE_BLOGS } from "./blogs/healthcare-blogs";
import { OPTICAL_BLOGS } from "./blogs/optical-blogs";
import { TRAVEL_BLOGS } from "./blogs/travel-blogs";
import { B2B_SALES_BLOGS } from "./blogs/b2b-sales-blogs";
import { HRMS_BLOGS } from "./blogs/hrms-blogs";
import { BEST_CRM_INDIA_BLOGS } from "./blogs/best-crm-india-blogs";
import { CRM_BUYER_GUIDES_BLOGS } from "./blogs/crm-buyer-guides-blogs";
import { CRM_VS_GLOBAL_BLOGS } from "./blogs/crm-vs-global-blogs";
import { CRM_VS_INDIAN_ERP_BLOGS } from "./blogs/crm-vs-indian-erp-blogs";
import { WHATSAPP_API_INDIA_BLOGS } from "./blogs/whatsapp-api-india-blogs";
import { TRAI_CLOUD_TELEPHONY_BLOGS } from "./blogs/trai-cloud-telephony-blogs";
import { EDTECH_CRM_BLOGS } from "./blogs/edtech-crm-blogs";
import { AUTO_EV_CRM_BLOGS } from "./blogs/auto-ev-crm-blogs";
import { FINTECH_NBFC_CRM_BLOGS } from "./blogs/fintech-nbfc-crm-blogs";
import { JEWELLERY_RETAIL_CRM_BLOGS } from "./blogs/jewellery-retail-crm-blogs";
import { SOLAR_LOGISTICS_CRM_BLOGS } from "./blogs/solar-logistics-vertical-crm-blogs";
import { DPDP_PRIVACY_SECURITY_BLOGS } from "./blogs/dpdp-privacy-security-blogs";
import { ENTERPRISE_SECURITY_COMPLIANCE_BLOGS } from "./blogs/enterprise-security-compliance-blogs";
import { GST_TALLY_FINTECH_PART1_BLOGS } from "./blogs/gst-tally-fintech-erp-part1";
import { GST_TALLY_FINTECH_PART2_BLOGS } from "./blogs/gst-tally-fintech-erp-part2";
import { AI_VOICE_AGENTS_PART1_BLOGS } from "./blogs/ai-voice-agents-crm-part1";
import { AI_VOICE_AGENTS_PART2_BLOGS } from "./blogs/ai-voice-agents-crm-part2";
import { REGIONAL_CITY_PART1_BLOGS } from "./blogs/regional-city-crm-part1";
import { REGIONAL_CITY_PART2_BLOGS } from "./blogs/regional-city-crm-part2";
import { CRM_PLAYBOOKS_PART1_BLOGS } from "./blogs/crm-implementation-playbooks-part1";
import { CRM_PLAYBOOKS_PART2_BLOGS } from "./blogs/crm-implementation-playbooks-part2";
import { D2C_ECOMMERCE_PART1_BLOGS } from "./blogs/d2c-ecommerce-crm-part1";
import { D2C_ECOMMERCE_PART2_BLOGS } from "./blogs/d2c-ecommerce-crm-part2";
import { CA_LEGAL_AGENCY_PART1_BLOGS } from "./blogs/ca-legal-agency-crm-part1";
import { CA_LEGAL_AGENCY_PART2_BLOGS } from "./blogs/ca-legal-agency-crm-part2";
import { HOSPITALITY_WELLNESS_PART1_BLOGS } from "./blogs/hospitality-wellness-crm-part1";
import { HOSPITALITY_WELLNESS_PART2_BLOGS } from "./blogs/hospitality-wellness-crm-part2";
import { SPECIALIZED_MFG_PART1_BLOGS } from "./blogs/specialized-manufacturing-erp-part1";
import { SPECIALIZED_MFG_PART2_BLOGS } from "./blogs/specialized-manufacturing-erp-part2";
import { TIER2_BHARAT_PART1_BLOGS } from "./blogs/tier2-bharat-city-crm-part1";
import { TIER2_BHARAT_PART2_BLOGS } from "./blogs/tier2-bharat-city-crm-part2";
import { OMNICHANNEL_ADS_CAPI_PART1_BLOGS } from "./blogs/omnichannel-ads-capi-blogs-part1";
import { OMNICHANNEL_ADS_CAPI_PART2_BLOGS } from "./blogs/omnichannel-ads-capi-blogs-part2";
import { ENTERPRISE_HRMS_PART1_BLOGS } from "./blogs/enterprise-hrms-field-part1";
import { ENTERPRISE_HRMS_PART2_BLOGS } from "./blogs/enterprise-hrms-field-part2";
import { FSM_VENDOR_PART1_BLOGS } from "./blogs/fsm-vendor-portal-blogs-part1";
import { FSM_VENDOR_PART2_BLOGS } from "./blogs/fsm-vendor-portal-blogs-part2";
import { REALESTATE_INFRA_PART1_BLOGS } from "./blogs/realestate-infra-deep-part1";
import { REALESTATE_INFRA_PART2_BLOGS } from "./blogs/realestate-infra-deep-part2";
import { CIO_ARCHITECTURE_PART1_BLOGS } from "./blogs/cio-architecture-aeo-part1";
import { CIO_ARCHITECTURE_PART2_BLOGS } from "./blogs/cio-architecture-aeo-part2";

export const SEEDED_BLOG_POSTS: BlogPost[] = [
  ...PILLAR_BLOGS,
  ...REAL_ESTATE_BLOGS,
  ...MANUFACTURING_BLOGS,
  ...HEALTHCARE_BLOGS,
  ...OPTICAL_BLOGS,
  ...TRAVEL_BLOGS,
  ...B2B_SALES_BLOGS,
  ...HRMS_BLOGS,
  ...BEST_CRM_INDIA_BLOGS,
  ...CRM_BUYER_GUIDES_BLOGS,
  ...CRM_VS_GLOBAL_BLOGS,
  ...CRM_VS_INDIAN_ERP_BLOGS,
  ...WHATSAPP_API_INDIA_BLOGS,
  ...TRAI_CLOUD_TELEPHONY_BLOGS,
  ...EDTECH_CRM_BLOGS,
  ...AUTO_EV_CRM_BLOGS,
  ...FINTECH_NBFC_CRM_BLOGS,
  ...JEWELLERY_RETAIL_CRM_BLOGS,
  ...SOLAR_LOGISTICS_CRM_BLOGS,
  ...DPDP_PRIVACY_SECURITY_BLOGS,
  ...ENTERPRISE_SECURITY_COMPLIANCE_BLOGS,
  ...GST_TALLY_FINTECH_PART1_BLOGS,
  ...GST_TALLY_FINTECH_PART2_BLOGS,
  ...AI_VOICE_AGENTS_PART1_BLOGS,
  ...AI_VOICE_AGENTS_PART2_BLOGS,
  ...REGIONAL_CITY_PART1_BLOGS,
  ...REGIONAL_CITY_PART2_BLOGS,
  ...CRM_PLAYBOOKS_PART1_BLOGS,
  ...CRM_PLAYBOOKS_PART2_BLOGS,
  ...D2C_ECOMMERCE_PART1_BLOGS,
  ...D2C_ECOMMERCE_PART2_BLOGS,
  ...CA_LEGAL_AGENCY_PART1_BLOGS,
  ...CA_LEGAL_AGENCY_PART2_BLOGS,
  ...HOSPITALITY_WELLNESS_PART1_BLOGS,
  ...HOSPITALITY_WELLNESS_PART2_BLOGS,
  ...SPECIALIZED_MFG_PART1_BLOGS,
  ...SPECIALIZED_MFG_PART2_BLOGS,
  ...TIER2_BHARAT_PART1_BLOGS,
  ...TIER2_BHARAT_PART2_BLOGS,
  ...OMNICHANNEL_ADS_CAPI_PART1_BLOGS,
  ...OMNICHANNEL_ADS_CAPI_PART2_BLOGS,
  ...ENTERPRISE_HRMS_PART1_BLOGS,
  ...ENTERPRISE_HRMS_PART2_BLOGS,
  ...FSM_VENDOR_PART1_BLOGS,
  ...FSM_VENDOR_PART2_BLOGS,
  ...REALESTATE_INFRA_PART1_BLOGS,
  ...REALESTATE_INFRA_PART2_BLOGS,
  ...CIO_ARCHITECTURE_PART1_BLOGS,
  ...CIO_ARCHITECTURE_PART2_BLOGS,
];

interface CustomBlogStore {
  overrides: BlogPost[];
  deletedSlugs: string[];
}

const CUSTOM_BLOGS_PATH = path.join(process.cwd(), "data", "custom-blogs.json");

async function readCustomStore(): Promise<CustomBlogStore> {
  try {
    const raw = await fs.readFile(CUSTOM_BLOGS_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<CustomBlogStore>;
    return {
      overrides: Array.isArray(parsed.overrides) ? parsed.overrides : [],
      deletedSlugs: Array.isArray(parsed.deletedSlugs) ? parsed.deletedSlugs : [],
    };
  } catch {
    return { overrides: [], deletedSlugs: [] };
  }
}

async function writeCustomStore(store: CustomBlogStore): Promise<void> {
  await fs.mkdir(path.dirname(CUSTOM_BLOGS_PATH), { recursive: true });
  await fs.writeFile(CUSTOM_BLOGS_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function getAllFullBlogs(includeDrafts = false): Promise<BlogPost[]> {
  const [{ overrides, deletedSlugs }, siteContent] = await Promise.all([
    readCustomStore(),
    readSiteContent(),
  ]);
  const settings = siteContent.settings;
  const deletedSet = new Set(deletedSlugs);
  const overrideMap = new Map<string, BlogPost>();
  overrides.forEach((p) => {
    if (p?.slug) {
      overrideMap.set(p.slug, p);
    }
  });

  const mergedSeeded: BlogPost[] = [];
  const seenSlugs = new Set<string>();

  for (const post of SEEDED_BLOG_POSTS) {
    if (deletedSet.has(post.slug)) continue;
    const overridden = overrideMap.get(post.slug);
    mergedSeeded.push(overridden || post);
    seenSlugs.add(post.slug);
  }

  const brandNewOverrides = overrides.filter(
    (p) => p?.slug && !seenSlugs.has(p.slug) && !deletedSet.has(p.slug)
  );

  const combined = [...brandNewOverrides, ...mergedSeeded].map((post) =>
    applyBrandDeep(enrichBlogKeywords(post), settings)
  );
  return includeDrafts ? combined : combined.filter((p) => p.status === "published");
}

export async function getAllBlogSummaries(includeDrafts = false): Promise<BlogSummaryItem[]> {
  const posts = await getAllFullBlogs(includeDrafts);
  return posts.map(toBlogSummary);
}

export async function getRelatedBlogSummaries(
  currentSlug: string,
  category: string,
  limit = 5
): Promise<BlogSummaryItem[]> {
  const published = await getAllBlogSummaries(false);
  const sameCategory = published.filter(
    (p) => p.slug !== currentSlug && p.category.toLowerCase() === category.toLowerCase()
  );
  const others = published.filter(
    (p) => p.slug !== currentSlug && p.category.toLowerCase() !== category.toLowerCase()
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getFullBlogBySlug(
  slug: string,
  includeDrafts = false
): Promise<BlogPost | null> {
  const posts = await getAllFullBlogs(includeDrafts);
  return (
    posts.find((p) => p.slug === slug && p.status === "published") ||
    (includeDrafts ? posts.find((p) => p.slug === slug) : undefined) ||
    null
  );
}

export async function upsertCustomBlog(post: BlogPost): Promise<BlogPost[]> {
  const store = await readCustomStore();
  const normalizedSlug = post.slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const cleanPost: BlogPost = {
    ...post,
    slug: normalizedSlug,
    updated_at: new Date().toISOString().split("T")[0],
  };

  store.deletedSlugs = store.deletedSlugs.filter((s) => s !== normalizedSlug);
  const idx = store.overrides.findIndex((o) => o.slug === normalizedSlug);
  if (idx >= 0) {
    store.overrides[idx] = cleanPost;
  } else {
    store.overrides.unshift(cleanPost);
  }

  await writeCustomStore(store);
  return getAllFullBlogs(true);
}

export async function toggleCustomBlogStatus(slug: string): Promise<BlogPost | null> {
  const existing = await getFullBlogBySlug(slug, true);
  if (!existing) return null;
  const nextPost: BlogPost = {
    ...existing,
    status: existing.status === "published" ? "draft" : "published",
    updated_at: new Date().toISOString().split("T")[0],
  };
  await upsertCustomBlog(nextPost);
  return nextPost;
}

export async function deleteCustomBlog(slug: string): Promise<boolean> {
  const store = await readCustomStore();
  const isSeeded = SEEDED_BLOG_POSTS.some((p) => p.slug === slug);
  store.overrides = store.overrides.filter((o) => o.slug !== slug);
  if (isSeeded && !store.deletedSlugs.includes(slug)) {
    store.deletedSlugs.push(slug);
  }
  await writeCustomStore(store);
  return true;
}
