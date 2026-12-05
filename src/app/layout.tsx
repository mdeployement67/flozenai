import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteLayoutWrapper from "@/components/SiteLayoutWrapper";
import { OrganizationSchema, WebSiteSchema } from "@/components/SchemaMarkup";
import { BrandProvider } from "@/components/BrandContext";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";
import { getBaseUrl } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const company = settings.company_name || `${brand} Technologies`;
  const baseUrl = getBaseUrl();
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${brand} | India's Leading AI-Powered CRM & ERP Operating Suite`,
      template: `%s | ${brand} Enterprise Suite`,
    },
    description:
      settings.tagline ||
      `${brand} is India's leading AI-powered ERP & CRM operating suite. Engineered for Manufacturing, Healthcare, Optical Retail, Travel Agencies, Corporate Sales, and HRMS Payroll.`,
    keywords: [
      "AI CRM India",
      "Manufacturing ERP Software",
      "Healthcare Clinic CRM",
      "Optical Store POS Software",
      "Travel Agency Itinerary CRM",
      "Corporate B2B Sales Pipeline",
      "HRMS Payroll Software India",
      brand,
      "GST E-Invoicing ERP",
    ],
    authors: [{ name: company, url: baseUrl }],
    creator: company,
    publisher: company,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: baseUrl,
      title: `${brand} | India's Leading AI-Powered CRM & ERP Suite`,
      description: `Transform business efficiency with ${brand} AI-powered suites for Manufacturing, Clinics, Opticians, Travel, and Corporate Sales.`,
      siteName: brand,
      images: [
        {
          url: logoAbs,
          width: 1200,
          height: 630,
          alt: `${brand} Enterprise AI CRM & ERP`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand} | AI-Powered CRM & ERP Software`,
      description: `Engineered for Indian businesses. Manufacturing ERP, Healthcare EHR, Optical Retail, Travel Itineraries, and Corporate Sales.`,
      images: [logoAbs],
      creator: settings.twitter_handle || "@flowzencrm",
    },
    alternates: {
      canonical: baseUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  const baseUrl = getBaseUrl();
  const rawLogo = settings.logo_url || "/images/flowzen-logo.png";
  const logoAbs = rawLogo.startsWith("http")
    ? rawLogo
    : rawLogo.startsWith("data:")
    ? `${baseUrl}/images/flowzen-logo.png`
    : `${baseUrl}${rawLogo.startsWith("/") ? rawLogo : `/${rawLogo}`}`;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <OrganizationSchema
          name={settings.company_name || `${brand} Technologies`}
          url={baseUrl}
          logo={logoAbs}
          description={settings.tagline}
          telephone={settings.phone}
          email={settings.email}
          twitterHandle={settings.twitter_handle}
          brandSlug={brand.toLowerCase().replace(/[^a-z0-9]/g, "") || "flowzen"}
        />
        <WebSiteSchema name={brand} url={baseUrl} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${brand} CRM & ERP Insights Feed`}
          href="/feed.xml"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#e7e7e4] text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
        <BrandProvider initialSettings={settings}>
          <SiteLayoutWrapper>{children}</SiteLayoutWrapper>
        </BrandProvider>
      </body>
    </html>
  );
}
