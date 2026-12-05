import { getBaseUrl } from "@/lib/utils";

interface OrganizationSchemaProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  telephone?: string;
  email?: string;
  twitterHandle?: string;
  brandSlug?: string;
}

export function OrganizationSchema({
  name = "Flowzen Technologies",
  url = getBaseUrl(),
  logo = `${getBaseUrl()}/images/flowzen-logo.png`,
  description = "India's premier AI-powered ERP & CRM suite for Manufacturing, Healthcare, Optical, Travel, and Corporate Sales.",
  telephone = "+91 98210 12345",
  email = "support@flowzen.in",
  twitterHandle = "@flowzencrm",
  brandSlug = "flowzen",
}: OrganizationSchemaProps) {
  const cleanHandle = twitterHandle.replace(/^@/, "") || "flowzencrm";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo,
    description,
    founder: {
      "@type": "Person",
      name: "Vivek Chauhan",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone,
        email,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      `https://www.linkedin.com/company/${brandSlug}`,
      `https://twitter.com/${cleanHandle}`,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema({
  name = "Flowzen",
  url = getBaseUrl(),
}: {
  name?: string;
  url?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/blog?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function SoftwareAppSchema({
  name,
  description,
  category,
  priceStarting,
  url,
  verifiedRatingValue,
  verifiedReviewCount,
}: {
  name: string;
  description: string;
  category: string;
  priceStarting?: string;
  url: string;
  verifiedRatingValue?: string;
  verifiedReviewCount?: number;
}) {
  const numericPrice = priceStarting ? priceStarting.replace(/[^0-9]/g, "") : "";
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: "Cloud, Windows, Linux, iOS, Android",
    url,
  };

  if (numericPrice) {
    schema.offers = {
      "@type": "Offer",
      price: numericPrice,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    };
  }

  // Only emit aggregateRating when verified live database review metrics exist (never fabricate ratings)
  if (verifiedRatingValue && verifiedReviewCount && verifiedReviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: verifiedRatingValue,
      reviewCount: String(verifiedReviewCount),
      bestRating: "5",
      worstRating: "1",
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  providerName = "Flowzen Technologies",
  areaServed = "IN",
  url,
}: {
  name: string;
  description: string;
  providerName?: string;
  areaServed?: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: providerName,
      url: getBaseUrl(),
    },
    areaServed,
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function VideoObjectSchema({
  name,
  description,
  thumbnailUrl,
  contentUrl,
  uploadDate,
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadDate: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    contentUrl,
    uploadDate,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema({
  name,
  description,
  addressLocality,
  addressRegion,
  addressCountry = "IN",
  telephone,
  url,
}: {
  name: string;
  description: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry?: string;
  telephone?: string;
  url: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    description,
    url,
    address: {
      "@type": "PostalAddress",
      addressLocality,
      addressRegion,
      addressCountry,
    },
  };
  if (telephone) {
    schema.telephone = telephone;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqSchema({
  faqs,
}: {
  faqs: { q?: string; a?: string; question?: string; answer?: string }[];
}) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q || item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a || item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${getBaseUrl()}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
