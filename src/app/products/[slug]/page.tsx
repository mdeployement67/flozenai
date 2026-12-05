import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RichProductExperience from "@/components/RichProductExperience";
import { PRODUCTS } from "@/lib/seo-data";
import { getMergedProductBySlug, readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

// Static SSG + Hourly ISR for fast loading and top SEO Core Web Vitals
export const revalidate = 3600;

export async function generateStaticParams() {
  return PRODUCTS.map((prod) => ({
    slug: prod.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [product, { settings }] = await Promise.all([
    getMergedProductBySlug(slug),
    readSiteContent(),
  ]);
  const brand = getShortBrandName(settings);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/products/${product.slug}`;
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;
  const title = product.seoTitle || `${product.name} | Features, Pricing & Demo`;
  const description = product.seoDescription || product.description.slice(0, 160);
  const keywords = product.seoKeywords?.length
    ? product.seoKeywords
    : [product.name, product.category, product.badge, ...product.features.slice(0, 4)];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} - ${brand} Enterprise`,
      description: product.description,
      url,
      type: "website",
      images: [
        {
          url: logoAbs,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.tagline,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getMergedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <RichProductExperience
      product={product}
      breadcrumbItems={[
        { name: "Products", url: "/products" },
        { name: product.name, url: `/products/${product.slug}` },
      ]}
      canonicalPath={`/products/${product.slug}`}
    />
  );
}
