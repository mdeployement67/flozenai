import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RichProductExperience from "@/components/RichProductExperience";
import { INDUSTRIES, PRODUCTS } from "@/lib/seo-data";
import { INDUSTRY_TO_PRODUCT_MAP } from "@/lib/product-rich-sections";
import { getMergedIndustries, getMergedProducts, readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

// Static SSG + Hourly ISR for maximum SEO speed
export const revalidate = 3600;

export async function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [industries, products, { settings }] = await Promise.all([
    getMergedIndustries(true),
    getMergedProducts(true),
    readSiteContent(),
  ]);
  const brand = getShortBrandName(settings);
  const industry = industries.find((i) => i.slug === slug);

  if (!industry) {
    return { title: "Industry Not Found" };
  }

  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/industries/${industry.slug}`;
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;
  const mappedSlug = INDUSTRY_TO_PRODUCT_MAP[slug] || industry.relatedProducts[0];
  const primaryProduct = products.find((p) => p.slug === mappedSlug);

  return {
    title: primaryProduct?.seoTitle || `${industry.title} CRM & ERP Solutions | ${brand}`,
    description:
      primaryProduct?.seoDescription || industry.heroSubheadline.slice(0, 160),
    keywords: [
      industry.title,
      `${industry.shortTitle} ERP`,
      `${industry.shortTitle} CRM`,
      industry.targetAudience,
      ...(primaryProduct?.seoKeywords || []),
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${industry.title} - ${brand} Solutions`,
      description: industry.heroHeadline,
      url,
      type: "website",
      images: [
        {
          url: logoAbs,
          width: 1200,
          height: 630,
          alt: industry.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: industry.title,
      description: industry.heroHeadline,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [industries, products] = await Promise.all([
    getMergedIndustries(true),
    getMergedProducts(true),
  ]);
  const industry = industries.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const primarySlug =
    INDUSTRY_TO_PRODUCT_MAP[slug] || industry.relatedProducts[0] || "manufacturing-erp";
  const primaryProduct =
    products.find((p) => p.slug === primarySlug) || products[0] || PRODUCTS[0];

  const relatedProducts = products.filter((p) =>
    industry.relatedProducts.includes(p.slug)
  );

  return (
    <RichProductExperience
      product={primaryProduct}
      industryContext={industry}
      relatedProducts={relatedProducts}
      breadcrumbItems={[
        { name: "Industries", url: "/industries" },
        { name: industry.title, url: `/industries/${industry.slug}` },
      ]}
      canonicalPath={`/industries/${industry.slug}`}
    />
  );
}
