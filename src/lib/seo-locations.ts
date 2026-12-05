import { PRODUCTS, type ProductItem } from "./seo-data";

export interface SeoLocationConfig {
  slug: string;
  name: string;
  regionLabel: string;
  hubs: string;
  complianceHighlight: string;
  currencyNote: string;
  localPitch: string;
}

export interface ProductSeoCluster {
  productSlug: string;
  urlPrefix: string; // e.g. "best-real-estate-crm-in" -> /solutions/best-real-estate-crm-in-noida
  keywordNoun: string;
  keywordTemplates: string[]; // uses {loc}
}

export interface GeneratedLocationSeoPage {
  slug: string;
  productSlug: string;
  locationSlug: string;
  locationName: string;
  product: ProductItem;
  h1Title: string;
  seoTitle: string;
  metaDescription: string;
  targetKeyword: string;
  keywords: string[];
  localContextParagraph: string;
  localHubs: string;
  complianceHighlight: string;
  localFaq: { q: string; a: string };
}

export const SEO_LOCATIONS: SeoLocationConfig[] = [
  {
    slug: "noida",
    name: "Noida",
    regionLabel: "Noida & Greater Noida, UP",
    hubs: "Sector 62, Sector 150, Noida Expressway, Ecotech & Greater Noida West",
    complianceHighlight: "UP RERA, Indian GST E-Invoicing & E-Way Bill Ready",
    currencyNote: "INR Pricing with Local Delhi NCR Onboarding",
    localPitch:
      "Backed directly by our Greater Noida engineering headquarters with rapid on-site setup, team training, and dedicated account support across Noida Expressway and Greater Noida sectors.",
  },
  {
    slug: "delhi",
    name: "Delhi",
    regionLabel: "New Delhi & South/West Delhi",
    hubs: "Connaught Place, Okhla Industrial Area, Nehru Place, Rohini & Dwarka",
    complianceHighlight: "Delhi GSTN Portal, MCA Audit Trails & ABDM Ready",
    currencyNote: "INR Pricing with Same-Day Delhi NCR Support",
    localPitch:
      "Trusted by high-velocity sales desks, manufacturers, clinics, and property consultants operating from Okhla, Nehru Place, Connaught Place, and West Delhi corridors.",
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    regionLabel: "Delhi, Noida, Gurgaon, Faridabad & Ghaziabad",
    hubs: "Okhla, Manesar, Udyog Vihar, Noida Sec-63, Ecotech & Sahibabad",
    complianceHighlight: "Multi-State GST Billing, E-Way Bill & Tally Prime Sync",
    currencyNote: "Multi-Branch NCR Enterprise Pricing",
    localPitch:
      "Unified cloud and on-premise deployments connecting head offices in Delhi/Gurgaon with plants, showrooms, or project sites across Noida, Faridabad, and Ghaziabad.",
  },
  {
    slug: "gurgaon",
    name: "Gurgaon",
    regionLabel: "Gurugram, Cyber City & Manesar",
    hubs: "DLF Cyber City, Golf Course Extension, Sohna Road, Udyog Vihar & IMT Manesar",
    complianceHighlight: "HRERA Compliant, Enterprise NDA & Multi-Branch GST",
    currencyNote: "Enterprise & High-Growth SaaS Pricing",
    localPitch:
      "Engineered for high-ticket enterprise sales floors, Grade-A real estate developers on Golf Course Road, and automotive/industrial plants across IMT Manesar and Udyog Vihar.",
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    regionLabel: "Mumbai, Navi Mumbai & Thane",
    hubs: "BKC, Lower Parel, Andheri, Powai, Thane & Vashi",
    complianceHighlight: "MahaRERA Ready, GST E-Invoice & High-Volume Cloud Telephony",
    currencyNote: "Transparent INR Multi-Team Plans",
    localPitch:
      "Built for fast-paced Mumbai enterprises, luxury developers, corporate B2B agencies, and healthcare networks demanding sub-0.2s lead routing and mobile-first execution.",
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    regionLabel: "Bengaluru, Karnataka",
    hubs: "Whitefield, Electronic City, Koramangala, Indiranagar & Hebbal",
    complianceHighlight: "K-RERA Ready, REST API Webhooks & ABDM Healthcare Sync",
    currencyNote: "SaaS & Multi-Branch Cloud Plans",
    localPitch:
      "API-first AI architecture preferred by Bengaluru SaaS teams, multi-specialty clinic chains, tech-forward builders, and B2B revenue organizations.",
  },
  {
    slug: "pune",
    name: "Pune",
    regionLabel: "Pune, PCMC & Chakan Belt",
    hubs: "Hinjewadi, Pimpri-Chinchwad, Chakan MIDC, Kharadi & Baner",
    complianceHighlight: "MIDC Job-Work ITC-04, MahaRERA & Tally Prime Sync",
    currencyNote: "Predictable Factory & Enterprise INR Plans",
    localPitch:
      "Widely adopted across Chakan and Pimpri-Chinchwad automotive ancillaries, Kharadi IT teams, and East/West Pune residential builders.",
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    regionLabel: "Hyderabad & Telangana",
    hubs: "HITEC City, Gachibowli, Financial District, Madhapur & Jeedimetla",
    complianceHighlight: "TS RERA Ready, Pharma Batch Traceability & GST E-Invoicing",
    currencyNote: "Multi-Unit Cloud & On-Premise Plans",
    localPitch:
      "Powering high-rise residential towers in West Hyderabad, pharma/industrial units, and modern healthcare networks across Telangana.",
  },
  {
    slug: "india",
    name: "India",
    regionLabel: "Pan-India (28+ States & All Major Cities)",
    hubs: "Delhi NCR, Mumbai, Bangalore, Pune, Hyderabad, Ahmedabad, Chennai & Chandigarh",
    complianceHighlight: "100% Indian GST, E-Way Bill, EPFO/ESIC, RERA & ABDM Compliant",
    currencyNote: "Affordable INR Pricing • Zero Hidden USD Markups",
    localPitch:
      "Built from the ground up for Indian business workflows — native WhatsApp Business API, Razorpay/UPI payment links, Tally Prime sync, and Indian cloud datacenters.",
  },
  {
    slug: "usa",
    name: "USA",
    regionLabel: "United States (North America)",
    hubs: "New York, Texas, California, Florida, Illinois & New Jersey",
    complianceHighlight: "Multi-Timezone Pipelines, SOC-Aligned Security & Stripe/REST API",
    currencyNote: "Flexible Enterprise & Multi-Office Licensing",
    localPitch:
      "Scalable AI operating suite with US timezone scheduling, Meta/Google Ads lead webhooks, cloud VoIP recording, multi-branch analytics, and dedicated engineering onboarding.",
  },
  {
    slug: "dubai",
    name: "Dubai",
    regionLabel: "Dubai & United Arab Emirates",
    hubs: "Business Bay, Downtown Dubai, Dubai Marina, Deira & Jebel Ali",
    complianceHighlight: "Multi-Currency (AED/USD/INR), UAE VAT & WhatsApp Global Cloud API",
    currencyNote: "International & NRI Brokerage / DMC Pricing",
    localPitch:
      "Ideal for Dubai real estate brokerages, NRI investment desks, international tour DMCs, and multi-currency trading companies running on WhatsApp and cloud telephony.",
  },
];

export const PRODUCT_SEO_CLUSTERS: ProductSeoCluster[] = [
  {
    productSlug: "real-estate-crm",
    urlPrefix: "best-real-estate-crm-in",
    keywordNoun: "Real Estate CRM",
    keywordTemplates: [
      "best real estate crm in {loc}",
      "real estate crm software in {loc}",
      "property crm software {loc}",
      "builder developer crm in {loc}",
      "channel partner broker crm {loc}",
      "99acres magicbricks crm {loc}",
      "real estate lead management software in {loc}",
      "whatsapp crm for real estate {loc}",
      "sell.do alternative in {loc}",
      "site visit tracking crm {loc}",
    ],
  },
  {
    productSlug: "manufacturing-erp",
    urlPrefix: "best-manufacturing-erp-in",
    keywordNoun: "Manufacturing ERP Software",
    keywordTemplates: [
      "best manufacturing erp in {loc}",
      "manufacturing erp software in {loc}",
      "bom inventory erp software {loc}",
      "job work erp software in {loc}",
      "shop floor wip software {loc}",
      "factory management software in {loc}",
      "gst e-invoice manufacturing erp {loc}",
      "small business erp software in {loc}",
    ],
  },
  {
    productSlug: "healthcare-crm",
    urlPrefix: "best-healthcare-crm-in",
    keywordNoun: "Healthcare & Clinic CRM",
    keywordTemplates: [
      "best healthcare crm in {loc}",
      "hospital management software in {loc}",
      "clinic opd software in {loc}",
      "patient engagement crm {loc}",
      "ehr software for clinics in {loc}",
      "whatsapp appointment software {loc}",
      "diagnostic lab crm software {loc}",
    ],
  },
  {
    productSlug: "optical-crm",
    urlPrefix: "best-optical-crm-in",
    keywordNoun: "Optical Store & Eye Care CRM",
    keywordTemplates: [
      "best optical crm in {loc}",
      "optical store software in {loc}",
      "optician pos billing software {loc}",
      "eye care clinic crm in {loc}",
      "lens lab tracking software {loc}",
      "eyewear retail erp {loc}",
    ],
  },
  {
    productSlug: "travel-crm",
    urlPrefix: "best-travel-crm-in",
    keywordNoun: "Travel Agency CRM Software",
    keywordTemplates: [
      "best travel crm in {loc}",
      "travel agency crm software in {loc}",
      "tour operator software in {loc}",
      "itinerary builder crm {loc}",
      "travel lead management software {loc}",
      "dmc travel software in {loc}",
    ],
  },
  {
    productSlug: "corporate-sales-crm",
    urlPrefix: "best-b2b-sales-crm-in",
    keywordNoun: "Corporate B2B Sales CRM",
    keywordTemplates: [
      "best b2b sales crm in {loc}",
      "best crm software in {loc}",
      "corporate sales pipeline crm {loc}",
      "indiamart lead management crm {loc}",
      "cloud telephony crm in {loc}",
      "field sales gps crm {loc}",
      "zoho crm alternative in {loc}",
    ],
  },
  {
    productSlug: "hrms-payroll",
    urlPrefix: "best-hrms-payroll-software-in",
    keywordNoun: "HRMS & Payroll Software",
    keywordTemplates: [
      "best hrms payroll software in {loc}",
      "hrms software in {loc}",
      "payroll software in {loc}",
      "biometric attendance software in {loc}",
      "pf esi compliance software {loc}",
      "employee management software in {loc}",
    ],
  },
];

export const GENERATED_LOCATION_SEO_PAGES: GeneratedLocationSeoPage[] =
  PRODUCT_SEO_CLUSTERS.flatMap((cluster) => {
    const product = PRODUCTS.find((p) => p.slug === cluster.productSlug);
    if (!product) {
      return [];
    }

    return SEO_LOCATIONS.map((loc) => {
      const slug = `${cluster.urlPrefix}-${loc.slug}`;
      const locLower = loc.name.toLowerCase();
      const expandedKeywords = cluster.keywordTemplates.map((tpl) =>
        tpl.replace(/\{loc\}/g, locLower)
      );
      const mergedKeywords = Array.from(
        new Set([
          ...expandedKeywords,
          ...(product.seoKeywords || []),
          `${product.name} ${loc.name}`,
          `Flowzen ${cluster.keywordNoun} ${loc.name}`,
        ])
      );

      return {
        slug,
        productSlug: product.slug,
        locationSlug: loc.slug,
        locationName: loc.name,
        product,
        h1Title: `Best ${cluster.keywordNoun} in ${loc.name} — ${product.name}`,
        seoTitle: `Best ${cluster.keywordNoun} in ${loc.name} | ${product.name} | Flowzen`,
        metaDescription: `Looking for the best ${cluster.keywordNoun.toLowerCase()} in ${loc.name}? Flowzen offers ${product.tagline.toLowerCase()} with ${loc.complianceHighlight}. Book a live demo.`,
        targetKeyword: expandedKeywords[0],
        keywords: mergedKeywords,
        localContextParagraph: `${product.name} is deployed across ${loc.regionLabel} (${loc.hubs}). ${loc.localPitch} Compliance highlight: ${loc.complianceHighlight} (${loc.currencyNote}).`,
        localHubs: loc.hubs,
        complianceHighlight: loc.complianceHighlight,
        localFaq: {
          q: `Does Flowzen provide onboarding & support for ${cluster.keywordNoun} in ${loc.name}?`,
          a: `Yes! Flowzen supports businesses across ${loc.hubs} with rapid data migration, ${loc.complianceHighlight}, WhatsApp Business API integration, and dedicated implementation engineers.`,
        },
      };
    });
  });

export function findLocationSeoPage(slug: string): GeneratedLocationSeoPage | undefined {
  return GENERATED_LOCATION_SEO_PAGES.find((page) => page.slug === slug);
}
