import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles, HelpCircle, Layers } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoForm from "@/components/DemoForm";
import RichProductExperience from "@/components/RichProductExperience";
import { FaqSchema, SoftwareAppSchema } from "@/components/SchemaMarkup";
import { AI_SEO_PAGES } from "@/lib/seo-data";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import {
  resolveLocationSeoPage,
  getBrandedAiSeoPages,
  readSiteContent,
} from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

// ISR + Dynamic fallback so static location URLs pre-build AND newly added Admin SEO URLs work live
export const revalidate = 3600;
export const dynamicParams = true;

// SSG: Pre-generate all AI SEO guides + 77 multi-location product SEO pages
export async function generateStaticParams() {
  const aiSlugs = AI_SEO_PAGES.map((page) => ({ slug: page.slug }));
  const locationSlugs = GENERATED_LOCATION_SEO_PAGES.map((page) => ({ slug: page.slug }));
  return [...aiSlugs, ...locationSlugs];
}

// Dynamic Metadata: Generates high-intent SEO tags, canonical URL, keywords & OpenGraph
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/solutions/${slug}`;
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;

  const locationPage = await resolveLocationSeoPage(slug);
  if (locationPage) {
    return {
      title: locationPage.seoTitle,
      description: locationPage.metaDescription,
      keywords: locationPage.keywords,
      alternates: { canonical: url },
      openGraph: {
        title: locationPage.seoTitle,
        description: locationPage.metaDescription,
        url,
        type: "website",
        images: [
          {
            url: logoAbs,
            width: 1200,
            height: 630,
            alt: locationPage.h1Title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: locationPage.seoTitle,
        description: locationPage.metaDescription,
      },
    };
  }

  const aiPages = await getBrandedAiSeoPages();
  const page = aiPages.find((p) => p.slug === slug);

  if (!page) {
    return {
      title: "Solution Guide Not Found",
    };
  }

  return {
    title: page.title,
    description: page.metaDescription,
    keywords: [
      page.targetKeyword,
      page.category,
      page.industry,
      `${brand} AI ERP CRM`,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url,
      type: "article",
      images: [
        {
          url: logoAbs,
          width: 1200,
          height: 630,
          alt: page.targetKeyword,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
    },
  };
}

export default async function AiSolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [locationPage, aiPages] = await Promise.all([
    resolveLocationSeoPage(slug),
    getBrandedAiSeoPages(),
  ]);
  if (locationPage) {
    return (
      <RichProductExperience
        product={locationPage.product}
        locationOverride={locationPage}
        breadcrumbItems={[
          { name: "Products", url: "/products" },
          { name: locationPage.product.name, url: `/products/${locationPage.product.slug}` },
          { name: locationPage.locationName, url: `/solutions/${locationPage.slug}` },
        ]}
        canonicalPath={`/solutions/${locationPage.slug}`}
      />
    );
  }

  const page = aiPages.find((p) => p.slug === slug);

  if (!page) {
    notFound();
  }

  const baseUrl = getBaseUrl();
  const pageUrl = `${baseUrl}/solutions/${page.slug}`;

  return (
    <>
      <SoftwareAppSchema
        name={page.title}
        description={page.metaDescription}
        category={page.category}
        priceStarting="₹9,999/month"
        url={pageUrl}
      />
      <FaqSchema faqs={page.faqs} />

      <div className="pt-24 sm:pt-28 pb-12 bg-[#e7e7e4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Solutions Hub", url: "/products" },
              { name: page.targetKeyword, url: `/solutions/${page.slug}` },
            ]}
          />

          {/* Hero Article Header */}
          <article className="my-10 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-100 text-cyan-800 border border-cyan-200">
                  {page.industry}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold text-slate-500 bg-slate-100 border border-slate-200">
                  {page.category}
                </span>
                <span className="text-xs text-slate-400 font-medium ml-2">
                  Updated &bull; 2026 Edition
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {page.title.split("|")[0].trim()}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {page.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#demo-form"
                  className="px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 shadow-md transition-all flex items-center gap-2"
                >
                  <span>{page.ctaHeadline}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/pricing"
                  className="px-5 py-3 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                >
                  View Deployment Plans
                </Link>
              </div>
            </div>

            {/* Strategic Value Highlights */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <h2 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>Primary Strategic Advantages</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.keyBenefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100 text-xs font-semibold text-slate-800 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Deep Capability Breakdown */}
          <div className="my-14 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider block mb-1">
                Architecture &amp; Features
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Detailed Functional Capabilities
              </h2>
            </div>

            <div className="space-y-6">
              {page.coreCapabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-cyan-300 transition-colors"
                >
                  <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-600" />
                    <span>{cap.heading}</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Lead Generation Form */}
          <div className="my-16">
            <DemoForm
              title={page.ctaHeadline}
              subtitle={`Connect with our enterprise solution engineers for a customized ${page.targetKeyword} implementation roadmap.`}
            />
          </div>

          {/* FAQ Section */}
          <div className="my-14 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider block mb-1">
                FAQ
              </span>
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-cyan-600" />
                <span>Frequently Asked Questions</span>
              </h2>
            </div>

            <div className="space-y-4">
              {page.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Internal Linking Related Landing Pages */}
          <div className="my-14">
            <h2 className="text-lg font-black text-slate-900 mb-4">
              Related Industry &amp; Regional Solutions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {AI_SEO_PAGES.filter((p) => p.slug !== page.slug).map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/solutions/${rel.slug}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-400 hover:shadow-md transition-all group block"
                >
                  <span className="text-[10px] font-bold text-cyan-700 uppercase">
                    {rel.industry}
                  </span>
                  <h3 className="text-xs font-black text-slate-900 group-hover:text-cyan-600 transition-colors mt-1 line-clamp-2">
                    {rel.targetKeyword}
                  </h3>
                  <div className="mt-3 text-[11px] font-bold text-cyan-600 flex items-center gap-1">
                    <span>Read Solution</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
