import { INITIAL_SETTINGS, type SiteSettings } from "./site-content";

const SKIP_DEEP_KEYS = new Set([
  "slug",
  "href",
  "url",
  "canonical_url",
  "featured_image",
  "image_url",
  "video_url",
  "logo_url",
  "avatar",
  "icon",
  "color",
  "heroColor",
  "brand_color",
  "status",
  "schema_type",
  "published_at",
  "updated_at",
  "productSlug",
  "locationSlug",
  "relatedProducts",
  "id",
]);

const HTML_FIELD_KEYS = new Set(["content", "conclusion", "customContentHtml"]);

export function resolveBrandSettings(partial?: Partial<SiteSettings> | null): SiteSettings {
  return {
    ...INITIAL_SETTINGS,
    ...(partial || {}),
    brand_name:
      partial?.brand_name?.trim() ||
      (partial?.company_name?.trim()
        ? partial.company_name.trim().split(/\s+/)[0]
        : INITIAL_SETTINGS.brand_name) ||
      "Flowzen",
    company_name: partial?.company_name?.trim() || INITIAL_SETTINGS.company_name,
    short_code:
      partial?.short_code?.trim() ||
      (partial?.brand_name?.trim()
        ? partial.brand_name.trim().slice(0, 3).toUpperCase()
        : INITIAL_SETTINGS.short_code) ||
      "FLZ",
    logo_url: partial?.logo_url?.trim() || INITIAL_SETTINGS.logo_url || "/images/flowzen-logo.png",
    phone: partial?.phone?.trim() || INITIAL_SETTINGS.phone,
    secondary_phone:
      partial?.secondary_phone !== undefined
        ? partial.secondary_phone
        : INITIAL_SETTINGS.secondary_phone,
    whatsapp: partial?.whatsapp?.trim() || partial?.phone?.trim() || INITIAL_SETTINGS.whatsapp,
    email: partial?.email?.trim() || INITIAL_SETTINGS.email,
    sales_email: partial?.sales_email?.trim() || partial?.email?.trim() || INITIAL_SETTINGS.sales_email,
    address: partial?.address?.trim() || INITIAL_SETTINGS.address,
    hours: partial?.hours?.trim() || INITIAL_SETTINGS.hours,
    twitter_handle: partial?.twitter_handle?.trim() || INITIAL_SETTINGS.twitter_handle,
    domain_display: partial?.domain_display?.trim() || INITIAL_SETTINGS.domain_display,
  };
}

export function getShortBrandName(settings?: Partial<SiteSettings> | null): string {
  return resolveBrandSettings(settings).brand_name || "Flowzen";
}

export function normalizePhoneDigits(phone: string): string {
  const digits = (phone || "").replace(/[^0-9]/g, "");
  if (!digits) return "919821012345";
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function formatTelHref(phone: string): string {
  const cleaned = (phone || "").replace(/[^0-9+]/g, "");
  if (!cleaned) return "tel:+919821012345";
  return `tel:${cleaned.startsWith("+") ? cleaned : `+${normalizePhoneDigits(cleaned)}`}`;
}

export function formatWhatsAppHref(phone: string): string {
  return `https://wa.me/${normalizePhoneDigits(phone)}`;
}

function replacePlainSegment(segment: string, resolved: SiteSettings): string {
  const brand = resolved.brand_name || "Flowzen";
  const company = resolved.company_name || brand;
  const phone = resolved.phone || INITIAL_SETTINGS.phone;
  const secondaryPhone = resolved.secondary_phone || phone;
  const email = resolved.email || INITIAL_SETTINGS.email;
  const salesEmail = resolved.sales_email || email;
  const address = resolved.address || INITIAL_SETTINGS.address;
  const hours = resolved.hours || INITIAL_SETTINGS.hours;
  const twitter = resolved.twitter_handle || "@flowzencrm";
  const domain = resolved.domain_display || "flowzen.ai";

  let out = segment;

  if (company !== INITIAL_SETTINGS.company_name) {
    out = out.replace(/Flowzen Technologies Private Limited/gi, company);
    out = out.replace(/Flowzen Technologies/gi, company);
  }

  if (brand !== "Flowzen") {
    out = out.replace(/Flow[Zz]en/g, brand);
    out = out.replace(/FLOWZEN/g, brand.toUpperCase());
  }

  if (phone !== INITIAL_SETTINGS.phone) {
    out = out.replace(/\+91[\s-]?98210[\s-]?12345/g, phone);
    out = out.replace(/\+91-9876543210/g, phone);
  }

  if (secondaryPhone && secondaryPhone !== INITIAL_SETTINGS.secondary_phone) {
    out = out.replace(/\+91[\s-]?120[\s-]?4567890/g, secondaryPhone);
  }

  if (email !== INITIAL_SETTINGS.email) {
    out = out.replace(/support@flowzen\.in/gi, email);
    out = out.replace(/hello@flowzen\.in/gi, email);
  }

  if (salesEmail && salesEmail !== INITIAL_SETTINGS.sales_email) {
    out = out.replace(/sales@flowzen\.in/gi, salesEmail);
  }

  if (address !== INITIAL_SETTINGS.address) {
    out = out.replace(
      /Ecotech Industrial Area, Greater Noida, Delhi NCR, Uttar Pradesh - 201306, India\.?/gi,
      address
    );
    out = out.replace(/Ecotech Industrial Area, Greater Noida, Delhi NCR, UP - 201306/gi, address);
  }

  if (hours !== INITIAL_SETTINGS.hours) {
    out = out.replace(/Mon - Sat, 9:30 AM to 6:30 PM IST/gi, hours);
  }

  if (twitter !== INITIAL_SETTINGS.twitter_handle) {
    out = out.replace(/@flowzencrm/gi, twitter);
  }

  if (domain !== INITIAL_SETTINGS.domain_display) {
    out = out.replace(/flowzen\.ai/gi, domain);
    out = out.replace(/flowzencrm/gi, brand.toLowerCase().replace(/[^a-z0-9]/g, ""));
  }

  return out;
}

const URL_OR_ASSET_RE =
  /(https?:\/\/[^\s"'<>]+|\/(?:images|videos|_next|products|industries|solutions|blog|features|pricing|about|contact|admin)\/[^\s"'<>)]*)/g;

export function applyBrandToText(
  text: string,
  settings?: Partial<SiteSettings> | null
): string {
  if (!text || typeof text !== "string") return text;
  const resolved = resolveBrandSettings(settings);

  // Split around URLs and internal paths so asset filenames/routes never mutate
  const parts = text.split(URL_OR_ASSET_RE);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : replacePlainSegment(part, resolved)))
    .join("");
}

export function applyBrandToHtml(
  html: string,
  settings?: Partial<SiteSettings> | null
): string {
  if (!html || typeof html !== "string") return html;
  const resolved = resolveBrandSettings(settings);

  // Only transform text nodes outside HTML tag attributes (<...>)
  const tokens = html.split(/(<[^>]+>)/g);
  return tokens
    .map((tok, idx) => (idx % 2 === 1 ? tok : applyBrandToText(tok, resolved)))
    .join("");
}

export function applyBrandDeep<T>(
  value: T,
  settings?: Partial<SiteSettings> | null,
  keyName?: string
): T {
  const resolved = resolveBrandSettings(settings);

  if (value === null || value === undefined) return value;

  if (typeof value === "string") {
    if (keyName && SKIP_DEEP_KEYS.has(keyName)) {
      return value;
    }
    if (keyName && HTML_FIELD_KEYS.has(keyName)) {
      return applyBrandToHtml(value, resolved) as unknown as T;
    }
    return applyBrandToText(value, resolved) as unknown as T;
  }

  if (Array.isArray(value)) {
    if (keyName && SKIP_DEEP_KEYS.has(keyName)) {
      return value;
    }
    return value.map((item) => applyBrandDeep(item, resolved)) as unknown as T;
  }

  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SKIP_DEEP_KEYS.has(k)) {
        out[k] = v;
      } else {
        out[k] = applyBrandDeep(v, resolved, k);
      }
    }
    return out as T;
  }

  return value;
}
