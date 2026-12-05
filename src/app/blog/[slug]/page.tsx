import type { Metadata } from "next";
import BlogPostClient from "@/components/BlogPostClient";
import {
  getAllFullBlogs,
  getAllBlogSummaries,
  getFullBlogBySlug,
  getRelatedBlogSummaries,
} from "@/lib/blog-server";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

export const revalidate = 3600;
export const dynamicParams = true;

// Pre-generate static params for all published SEO articles
export async function generateStaticParams() {
  const posts = await getAllFullBlogs(false);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Dynamic SEO Metadata for every blog article
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [post, { settings }] = await Promise.all([
    getFullBlogBySlug(slug, false),
    readSiteContent(),
  ]);
  const brand = getShortBrandName(settings);

  if (!post) {
    return {
      title: `Article | ${brand} Blog`,
      description: `Read the latest engineering playbooks and insights from ${brand} AI.`,
    };
  }

  const baseUrl = getBaseUrl();
  const canonicalUrl = post.canonical_url
    ? `${baseUrl}${post.canonical_url.startsWith("/") ? post.canonical_url : `/${post.canonical_url}`}`
    : `${baseUrl}/blog/${post.slug}`;

  return {
    title: post.meta_title || `${post.title} | ${brand} Insights`,
    description: post.meta_description || post.summary,
    keywords: [
      ...(post.primary_keyword ? [post.primary_keyword] : []),
      ...(post.secondary_keywords || []),
      ...(post.long_tail_keywords || []),
      ...(post.semantic_keywords || []),
      ...(post.tags || []),
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || post.summary,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.published_at,
      modifiedTime: post.updated_at || post.published_at,
      authors: [post.author],
      tags: post.tags || [post.category],
      images: [
        {
          url: post.featured_image.startsWith("http")
            ? post.featured_image
            : `${baseUrl}${post.featured_image}`,
          width: 1200,
          height: 630,
          alt: post.featured_image_alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || post.summary,
      images: [
        post.featured_image.startsWith("http")
          ? post.featured_image
          : `${baseUrl}${post.featured_image}`,
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, { settings }] = await Promise.all([
    getFullBlogBySlug(slug, false),
    readSiteContent(),
  ]);
  const companyName = settings.company_name || "FlowZen Technologies";
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const baseUrl = getBaseUrl();
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;
  const relatedBlogs = post
    ? await getRelatedBlogSummaries(post.slug, post.category, 5)
    : (await getAllBlogSummaries(false)).slice(0, 5);

  const articleUrl = `${baseUrl}/blog/${slug}`;

  // 1. Structured BlogPosting / Article Schema
  const plainWordCount = post
    ? `${post.content || ""} ${(post.sections || []).map((s) => `${s.heading} ${s.content}`).join(" ")}`
        .replace(/<[^>]+>/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    : 0;

  const articleSchema = post
    ? {
        "@context": "https://schema.org",
        "@type": post.schema_type || "BlogPosting",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        headline: post.h1_heading || post.title,
        alternativeHeadline: post.title,
        description: post.meta_description || post.summary,
        articleSection: post.category,
        wordCount: plainWordCount,
        keywords: [
          ...(post.primary_keyword ? [post.primary_keyword] : []),
          ...(post.secondary_keywords || []),
          ...(post.long_tail_keywords || []),
          ...(post.semantic_keywords || []),
          ...(post.tags || []),
        ].join(", "),
        image: [
          post.featured_image.startsWith("http")
            ? post.featured_image
            : `${baseUrl}${post.featured_image}`,
        ],
        datePublished: post.published_at,
        dateModified: post.updated_at || post.published_at,
        author: {
          "@type": "Person",
          name: post.author,
        },
        publisher: {
          "@type": "Organization",
          name: companyName,
          logo: {
            "@type": "ImageObject",
            url: logoAbs,
          },
        },
      }
    : null;

  // 2. FAQPage Schema
  const faqSchema =
    post && post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  // 3. BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post ? post.title : slug,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD Schemas */}
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <BlogPostClient initialPost={post} relatedBlogs={relatedBlogs} slug={slug} />
    </>
  );
}
