import { NextResponse } from "next/server";
import { getBaseUrl } from "@/lib/utils";
import { PRODUCTS, INDUSTRIES, AI_SEO_PAGES } from "@/lib/seo-data";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import { getAllBlogSummaries } from "@/lib/blog-server";
import { getAllCustomSeoPages } from "@/lib/content-store";
import { normalizeSeoPath, readSeoGovernance } from "@/lib/seo-redirects";

export const revalidate = 3600;

function esc(val: string): string {
  return String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
  imageLoc?: string;
  imageTitle?: string;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ type: string }> }
) {
  const { type } = await context.params;
  const baseUrl = getBaseUrl();
  const nowIso = new Date().toISOString();
  const gov = await readSeoGovernance();
  const noindexSet = new Set(gov.noindexPaths.map(normalizeSeoPath));

  const isIndexable = (relativePath: string) =>
    !noindexSet.has(normalizeSeoPath(relativePath));

  let entries: UrlEntry[] = [];

  if (type === "pages.xml") {
    const core = [
      { path: "/", freq: "daily", prio: "1.0" },
      { path: "/products", freq: "weekly", prio: "0.9" },
      { path: "/industries", freq: "weekly", prio: "0.9" },
      { path: "/features", freq: "weekly", prio: "0.85" },
      { path: "/pricing", freq: "weekly", prio: "0.8" },
      { path: "/blog", freq: "daily", prio: "0.9" },
      { path: "/about", freq: "monthly", prio: "0.7" },
      { path: "/contact", freq: "monthly", prio: "0.8" },
    ];
    entries = core
      .filter((c) => isIndexable(c.path))
      .map((c) => ({
        loc: c.path === "/" ? baseUrl : `${baseUrl}${c.path}`,
        lastmod: nowIso,
        changefreq: c.freq,
        priority: c.prio,
      }));
  } else if (type === "products.xml") {
    entries = PRODUCTS.filter((p) => isIndexable(`/products/${p.slug}`)).map((p) => ({
      loc: `${baseUrl}/products/${p.slug}`,
      lastmod: nowIso,
      changefreq: "weekly",
      priority: "0.9",
    }));
  } else if (type === "industries.xml") {
    entries = INDUSTRIES.filter((i) => isIndexable(`/industries/${i.slug}`)).map((i) => ({
      loc: `${baseUrl}/industries/${i.slug}`,
      lastmod: nowIso,
      changefreq: "weekly",
      priority: "0.85",
    }));
  } else if (type === "solutions.xml") {
    const custom = await getAllCustomSeoPages();
    const seen = new Set<string>();
    for (const p of AI_SEO_PAGES) {
      if (!seen.has(p.slug) && isIndexable(`/solutions/${p.slug}`)) {
        seen.add(p.slug);
        entries.push({
          loc: `${baseUrl}/solutions/${p.slug}`,
          lastmod: nowIso,
          changefreq: "weekly",
          priority: "0.82",
        });
      }
    }
    for (const loc of [...GENERATED_LOCATION_SEO_PAGES, ...custom]) {
      if (!seen.has(loc.slug) && isIndexable(`/solutions/${loc.slug}`)) {
        seen.add(loc.slug);
        entries.push({
          loc: `${baseUrl}/solutions/${loc.slug}`,
          lastmod: nowIso,
          changefreq: "weekly",
          priority: "0.8",
        });
      }
    }
  } else if (type === "blogs.xml") {
    const blogs = await getAllBlogSummaries(false);
    entries = blogs
      .filter((b) => isIndexable(`/blog/${b.slug}`))
      .map((b) => ({
        loc: `${baseUrl}/blog/${b.slug}`,
        lastmod: new Date(b.updated_at || b.published_at || nowIso).toISOString(),
        changefreq: "weekly",
        priority: "0.85",
      }));
  } else if (type === "images.xml") {
    const blogs = await getAllBlogSummaries(false);
    entries = blogs
      .filter((b) => b.featured_image && isIndexable(`/blog/${b.slug}`))
      .map((b) => ({
        loc: `${baseUrl}/blog/${b.slug}`,
        lastmod: new Date(b.updated_at || b.published_at || nowIso).toISOString(),
        changefreq: "weekly",
        priority: "0.8",
        imageLoc: b.featured_image.startsWith("http")
          ? b.featured_image
          : `${baseUrl}${b.featured_image.startsWith("/") ? b.featured_image : `/${b.featured_image}`}`,
        imageTitle: b.title,
      }));
  } else {
    return NextResponse.json({ error: "Unknown sitemap segment" }, { status: 404 });
  }

  const isImages = type === "images.xml";
  const urlsetOpen = isImages
    ? `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`
    : `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
${urlsetOpen}
${entries
  .map(
    (e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${esc(e.lastmod)}</lastmod>
    <changefreq>${esc(e.changefreq)}</changefreq>
    <priority>${esc(e.priority)}</priority>${
      e.imageLoc
        ? `\n    <image:image>\n      <image:loc>${esc(e.imageLoc)}</image:loc>\n      <image:title>${esc(
            e.imageTitle || ""
          )}</image:title>\n    </image:image>`
        : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
