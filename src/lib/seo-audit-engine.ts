import { PRODUCTS, INDUSTRIES, AI_SEO_PAGES } from "./seo-data";
import { GENERATED_LOCATION_SEO_PAGES } from "./seo-locations";
import { getAllFullBlogs } from "./blog-server";
import { getAllCustomSeoPages } from "./content-store";
import { estimateBlogWordCount } from "./blog-types";
import { normalizeSeoPath, readSeoGovernance } from "./seo-redirects";

export type AuditSeverity = "critical" | "high" | "medium" | "low";

export interface AuditIssueItem {
  id: string;
  issueType: string;
  affectedUrl: string;
  severity: AuditSeverity;
  explanation: string;
  recommendedFix: string;
  status: "open" | "resolved";
  lastCheckedAt: string;
}

export interface CannibalizationWarning {
  keyword: string;
  urls: string[];
  severity: "high" | "medium";
}

export interface InternalLinkSuggestion {
  sourceUrl: string;
  suggestedTargetUrl: string;
  suggestedAnchor: string;
  reason: string;
}

export interface SeoAuditReport {
  checkedAt: string;
  summary: {
    totalIndexableUrls: number;
    corePagesCount: number;
    productsCount: number;
    industriesCount: number;
    solutionsAndLocationsCount: number;
    publishedBlogsCount: number;
    draftBlogsCount: number;
    noindexRoutesCount: number;
    activeRedirectsCount: number;
    openIssuesCount: number;
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    cannibalizationCount: number;
    averageBlogWordCount: number;
    healthScore: number;
  };
  issues: AuditIssueItem[];
  cannibalizationWarnings: CannibalizationWarning[];
  internalLinkSuggestions: InternalLinkSuggestion[];
}

export async function runLiveSeoAudit(): Promise<SeoAuditReport> {
  const checkedAt = new Date().toISOString();
  const [blogs, customSeoPages, governance] = await Promise.all([
    getAllFullBlogs(true),
    getAllCustomSeoPages(),
    readSeoGovernance(),
  ]);

  const noindexSet = new Set(governance.noindexPaths.map(normalizeSeoPath));
  const validRoutes = new Set<string>([
    "/",
    "/products",
    "/industries",
    "/features",
    "/pricing",
    "/blog",
    "/about",
    "/contact",
    "/solutions",
  ]);

  for (const p of PRODUCTS) validRoutes.add(`/products/${p.slug}`);
  for (const i of INDUSTRIES) validRoutes.add(`/industries/${i.slug}`);
  for (const a of AI_SEO_PAGES) validRoutes.add(`/solutions/${a.slug}`);
  for (const l of [...GENERATED_LOCATION_SEO_PAGES, ...customSeoPages]) {
    validRoutes.add(`/solutions/${l.slug}`);
  }
  for (const b of blogs) {
    if (b.status === "published") validRoutes.add(`/blog/${b.slug}`);
  }

  const issues: AuditIssueItem[] = [];
  const titleMap = new Map<string, string[]>();
  const descMap = new Map<string, string[]>();
  const kwMap = new Map<string, string[]>();
  const inboundCount = new Map<string, number>();

  const recordTitle = (title: string | undefined, url: string) => {
    const clean = (title || "").trim();
    if (!clean) {
      issues.push({
        id: `title-missing-${url}`,
        issueType: "Missing SEO Title",
        affectedUrl: url,
        severity: "critical",
        explanation: "Page is missing a <title> tag or meta_title definition.",
        recommendedFix: "Add a unique 45-62 character SEO title containing the primary keyword.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
      return;
    }
    if (clean.length > 70) {
      issues.push({
        id: `title-long-${url}`,
        issueType: "SEO Title Truncation Risk",
        affectedUrl: url,
        severity: "low",
        explanation: `Title length is ${clean.length} characters (> 70 chars may truncate in SERPs).`,
        recommendedFix: "Trim SEO title to 50-62 characters while preserving brand & intent.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
    const key = clean.toLowerCase();
    titleMap.set(key, [...(titleMap.get(key) || []), url]);
  };

  const recordDesc = (desc: string | undefined, url: string) => {
    const clean = (desc || "").trim();
    if (!clean) {
      issues.push({
        id: `desc-missing-${url}`,
        issueType: "Missing Meta Description",
        affectedUrl: url,
        severity: "high",
        explanation: "Page lacks a meta description tag.",
        recommendedFix: "Write a clear 140-160 character value proposition summary.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
      return;
    }
    if (clean.length < 75) {
      issues.push({
        id: `desc-short-${url}`,
        issueType: "Short Meta Description",
        affectedUrl: url,
        severity: "low",
        explanation: `Meta description is only ${clean.length} characters (< 75).`,
        recommendedFix: "Expand description to 135-160 characters for stronger CTR.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
    const key = clean.toLowerCase();
    descMap.set(key, [...(descMap.get(key) || []), url]);
  };

  const recordKeyword = (kw: string | undefined, url: string) => {
    const clean = (kw || "").trim().toLowerCase();
    if (!clean) return;
    kwMap.set(clean, [...(kwMap.get(clean) || []), url]);
  };

  // Audit Products
  for (const p of PRODUCTS) {
    const url = `/products/${p.slug}`;
    recordTitle(p.seoTitle || p.name, url);
    recordDesc(p.seoDescription || p.description, url);
    recordKeyword(p.seoKeywords?.[0] || p.name, url);
  }

  // Audit Industries
  for (const ind of INDUSTRIES) {
    const url = `/industries/${ind.slug}`;
    recordTitle(`${ind.title} CRM & ERP Solutions`, url);
    recordDesc(ind.heroSubheadline, url);
    recordKeyword(`${ind.shortTitle} CRM`, url);
  }

  // Audit AI & Location Pages
  for (const pg of AI_SEO_PAGES) {
    const url = `/solutions/${pg.slug}`;
    recordTitle(pg.title, url);
    recordDesc(pg.metaDescription, url);
    recordKeyword(pg.targetKeyword, url);
  }
  const seenLoc = new Set<string>();
  const allLocations = [...GENERATED_LOCATION_SEO_PAGES, ...customSeoPages];
  for (const loc of allLocations) {
    if (seenLoc.has(loc.slug)) continue;
    seenLoc.add(loc.slug);
    const url = `/solutions/${loc.slug}`;
    recordTitle(loc.seoTitle, url);
    recordDesc(loc.metaDescription, url);
    recordKeyword(loc.keywords?.[0] || loc.h1Title, url);
    if (!loc.h1Title) {
      issues.push({
        id: `h1-missing-${url}`,
        issueType: "Missing H1 Heading",
        affectedUrl: url,
        severity: "high",
        explanation: "Location SEO page has no h1Title.",
        recommendedFix: "Populate a unique descriptive H1 heading.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
  }

  // Audit Blogs
  const publishedBlogs = blogs.filter((b) => b.status === "published");
  const draftBlogs = blogs.filter((b) => b.status !== "published");
  let wordSum = 0;

  for (const b of publishedBlogs) {
    const url = `/blog/${b.slug}`;
    if (noindexSet.has(url)) continue;

    recordTitle(b.meta_title || b.title, url);
    recordDesc(b.meta_description || b.summary, url);
    recordKeyword(b.primary_keyword, url);

    if (!b.h1_heading && !b.title) {
      issues.push({
        id: `h1-missing-${url}`,
        issueType: "Missing H1 Heading",
        affectedUrl: url,
        severity: "critical",
        explanation: "Blog post lacks both h1_heading and title.",
        recommendedFix: "Set a descriptive H1 heading.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }

    if (!b.featured_image_alt) {
      issues.push({
        id: `alt-missing-${url}`,
        issueType: "Missing Featured Image Alt Text",
        affectedUrl: url,
        severity: "medium",
        explanation: "Hero featured_image_alt attribute is empty.",
        recommendedFix: "Provide concise accessibility & topical alt text.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }

    const wc = estimateBlogWordCount(b);
    wordSum += wc;
    if (wc < 400) {
      issues.push({
        id: `thin-content-${url}`,
        issueType: "Thin Editorial Content",
        affectedUrl: url,
        severity: "high",
        explanation: `Published article has only ${wc} words (< 400).`,
        recommendedFix: "Expand with actionable steps, examples, tables, and FAQs.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }

    const links = b.internal_links || [];
    if (links.length > 12) {
      issues.push({
        id: `excessive-links-${url}`,
        issueType: "Excessive Internal Links",
        affectedUrl: url,
        severity: "low",
        explanation: `Article defines ${links.length} internal links (> 12 recommended).`,
        recommendedFix: "Curate top 4-6 contextually strongest internal links.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }

    for (const l of links) {
      const cleanHref = normalizeSeoPath((l.href || "").split("#")[0]);
      inboundCount.set(cleanHref, (inboundCount.get(cleanHref) || 0) + 1);
      if (!validRoutes.has(cleanHref)) {
        issues.push({
          id: `broken-link-${b.id}-${cleanHref}`,
          issueType: "Broken Internal Link",
          affectedUrl: url,
          severity: "high",
          explanation: `Internal link targets unknown route "${l.href}".`,
          recommendedFix: "Update href to an active canonical route or configure a 301 redirect.",
          status: "open",
          lastCheckedAt: checkedAt,
        });
      }
    }
  }

  // Duplicate Title & Description checks
  for (const [dupTitle, urls] of titleMap.entries()) {
    if (urls.length > 1) {
      issues.push({
        id: `dup-title-${urls[0]}`,
        issueType: "Duplicate SEO Title",
        affectedUrl: urls.join(", "),
        severity: "high",
        explanation: `${urls.length} URLs share identical title "${dupTitle.slice(0, 60)}".`,
        recommendedFix: "Differentiate SEO titles cleanly by search intent or city.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
  }
  for (const [dupDesc, urls] of descMap.entries()) {
    if (urls.length > 1) {
      issues.push({
        id: `dup-desc-${urls[0]}`,
        issueType: "Duplicate Meta Description",
        affectedUrl: urls.join(", "),
        severity: "medium",
        explanation: `${urls.length} URLs share identical meta description (${dupDesc.slice(0, 50)}...).`,
        recommendedFix: "Customize meta description per URL to maximize CTR.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
  }

  // Redirect chain / loop sanity check
  const sourceSet = new Set(
    governance.redirects.filter((r) => r.is_active).map((r) => normalizeSeoPath(r.source_path))
  );
  for (const rule of governance.redirects.filter((r) => r.is_active)) {
    const src = normalizeSeoPath(rule.source_path);
    const dst = normalizeSeoPath(rule.target_url);
    if (src === dst) {
      issues.push({
        id: `redirect-loop-${rule.id}`,
        issueType: "Redirect Loop Detected",
        affectedUrl: src,
        severity: "critical",
        explanation: `Redirect rule points ${src} back to itself.`,
        recommendedFix: "Change target_url or disable the rule immediately.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    } else if (sourceSet.has(dst)) {
      issues.push({
        id: `redirect-chain-${rule.id}`,
        issueType: "Redirect Chain Detected",
        affectedUrl: `${src} -> ${dst}`,
        severity: "medium",
        explanation: `Target ${dst} is itself the source of another active redirect.`,
        recommendedFix: "Point ${src} directly to the final destination URL.",
        status: "open",
        lastCheckedAt: checkedAt,
      });
    }
  }

  // Keyword Cannibalization Detection
  const cannibalizationWarnings: CannibalizationWarning[] = [];
  for (const [kw, urls] of kwMap.entries()) {
    const uniqueUrls = Array.from(new Set(urls));
    if (uniqueUrls.length > 1) {
      cannibalizationWarnings.push({
        keyword: kw,
        urls: uniqueUrls,
        severity: uniqueUrls.length >= 3 ? "high" : "medium",
      });
    }
  }

  // Internal Link Suggestions for under-linked products/industries
  const internalLinkSuggestions: InternalLinkSuggestion[] = [];
  for (const b of publishedBlogs.slice(0, 12)) {
    if ((b.internal_links || []).length < 3) {
      const c = b.category.toLowerCase();
      const target = c.includes("real estate")
        ? "/products/real-estate-crm"
        : c.includes("manufacturing") || c.includes("gst")
        ? "/products/manufacturing-erp"
        : c.includes("healthcare")
        ? "/products/healthcare-crm"
        : c.includes("hrms")
        ? "/products/hrms-payroll"
        : "/products/corporate-sales-crm";
      internalLinkSuggestions.push({
        sourceUrl: `/blog/${b.slug}`,
        suggestedTargetUrl: target,
        suggestedAnchor: `Explore ${b.category} workflow automation`,
        reason: "Fewer than 3 curated product/hub links present.",
      });
    }
  }

  const criticalCount = issues.filter((i) => i.severity === "critical").length;
  const highCount = issues.filter((i) => i.severity === "high").length;
  const mediumCount = issues.filter((i) => i.severity === "medium").length;
  const lowCount = issues.filter((i) => i.severity === "low").length;

  const totalIndexableUrls =
    8 + PRODUCTS.length + INDUSTRIES.length + AI_SEO_PAGES.length + seenLoc.size + publishedBlogs.length;

  const penalty = criticalCount * 8 + highCount * 3 + mediumCount * 1;
  const healthScore = Math.max(40, Math.min(100, 100 - Math.round(penalty / Math.max(1, totalIndexableUrls / 30))));

  return {
    checkedAt,
    summary: {
      totalIndexableUrls,
      corePagesCount: 8,
      productsCount: PRODUCTS.length,
      industriesCount: INDUSTRIES.length,
      solutionsAndLocationsCount: AI_SEO_PAGES.length + seenLoc.size,
      publishedBlogsCount: publishedBlogs.length,
      draftBlogsCount: draftBlogs.length,
      noindexRoutesCount: governance.noindexPaths.length,
      activeRedirectsCount: governance.redirects.filter((r) => r.is_active).length,
      openIssuesCount: issues.length,
      criticalCount,
      highCount,
      mediumCount,
      lowCount,
      cannibalizationCount: cannibalizationWarnings.length,
      averageBlogWordCount: publishedBlogs.length ? Math.round(wordSum / publishedBlogs.length) : 0,
      healthScore,
    },
    issues: issues.slice(0, 150),
    cannibalizationWarnings: cannibalizationWarnings.slice(0, 40),
    internalLinkSuggestions,
  };
}
