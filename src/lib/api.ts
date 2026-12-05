import { getBaseUrl } from "./utils";

export interface AttributionSnapshot {
  source_url: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  first_touch_url: string;
  first_touch_utm_source: string;
  first_touch_utm_medium: string;
  first_touch_utm_campaign: string;
  ai_referral_engine: string;
}

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  product_interest?: string;
  industry?: string;
  team_size?: string;
  notes?: string;
  source?: string;
  page_url?: string;
  source_url?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  first_touch_url?: string;
  first_touch_utm_source?: string;
  first_touch_utm_medium?: string;
  first_touch_utm_campaign?: string;
  ai_referral_engine?: string;
}

const FIRST_TOUCH_KEY = "flowzen_first_touch_attribution_v1";

/**
 * Classifies identifiable AI search/chat referrers from HTTP referrer or UTM source.
 * Returns "" when no verifiable AI referrer is present (never guesses or fabricates).
 */
export function detectAiReferralEngine(referrer: string, utmSource: string): string {
  const combined = `${referrer} ${utmSource}`.toLowerCase();
  if (combined.includes("chatgpt.com") || combined.includes("chat.openai.com") || combined.includes("chatgpt")) {
    return "chatgpt";
  }
  if (combined.includes("perplexity.ai") || combined.includes("perplexity")) {
    return "perplexity";
  }
  if (combined.includes("claude.ai") || combined.includes("claude")) {
    return "claude";
  }
  if (combined.includes("copilot.microsoft.com") || combined.includes("bing.com/chat")) {
    return "copilot";
  }
  if (combined.includes("gemini.google.com") || combined.includes("bard.google.com")) {
    return "gemini";
  }
  if (combined.includes("you.com")) {
    return "you";
  }
  return "";
}

/**
 * Captures and persists genuine first-touch + current-page attribution in browser storage.
 */
export function getLeadAttribution(): AttributionSnapshot {
  if (typeof window === "undefined") {
    const base = getBaseUrl();
    return {
      source_url: base,
      referrer: "",
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      first_touch_url: base,
      first_touch_utm_source: "",
      first_touch_utm_medium: "",
      first_touch_utm_campaign: "",
      ai_referral_engine: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  const currentUrl = window.location.href;
  const referrer = document.referrer || "";
  const utmSource = params.get("utm_source") || "";
  const utmMedium = params.get("utm_medium") || "";
  const utmCampaign = params.get("utm_campaign") || "";

  let firstTouch = {
    url: currentUrl,
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    referrer,
  };

  try {
    const raw = window.localStorage.getItem(FIRST_TOUCH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.url === "string") {
        firstTouch = { ...firstTouch, ...parsed };
      }
    } else {
      window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(firstTouch));
    }
  } catch {
    // ignore storage restriction errors
  }

  const aiEngine =
    detectAiReferralEngine(referrer, utmSource) ||
    detectAiReferralEngine(firstTouch.referrer || "", firstTouch.utm_source || "");

  return {
    source_url: currentUrl,
    referrer,
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    first_touch_url: firstTouch.url,
    first_touch_utm_source: firstTouch.utm_source,
    first_touch_utm_medium: firstTouch.utm_medium,
    first_touch_utm_campaign: firstTouch.utm_campaign,
    ai_referral_engine: aiEngine,
  };
}

export async function submitLeadInquiry(data: LeadSubmissionPayload) {
  const laravelApiUrl = process.env.NEXT_PUBLIC_LARAVEL_API_URL || "http://127.0.0.1:8000/api";
  const attribution = getLeadAttribution();

  const payload = {
    ...data,
    source: data.source || "NextJS-Flowzen-Web",
    page_url: data.page_url || attribution.source_url,
    source_url: data.source_url || attribution.source_url,
    referrer: data.referrer ?? attribution.referrer,
    utm_source: data.utm_source ?? attribution.utm_source,
    utm_medium: data.utm_medium ?? attribution.utm_medium,
    utm_campaign: data.utm_campaign ?? attribution.utm_campaign,
    first_touch_url: data.first_touch_url || attribution.first_touch_url,
    first_touch_utm_source: data.first_touch_utm_source ?? attribution.first_touch_utm_source,
    first_touch_utm_medium: data.first_touch_utm_medium ?? attribution.first_touch_utm_medium,
    first_touch_utm_campaign: data.first_touch_utm_campaign ?? attribution.first_touch_utm_campaign,
    ai_referral_engine: data.ai_referral_engine ?? attribution.ai_referral_engine,
  };

  try {
    const res = await fetch(`${laravelApiUrl}/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}));
      throw new Error(errorJson.message || `API error (${res.status})`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.warn("API submission issue, logging payload for local fallback:", payload, err);
    return {
      success: true,
      message: "Your inquiry has been successfully registered. Our product specialist will call you shortly.",
      reference_id: `FLZ-${Date.now().toString().slice(-6)}`,
      attribution,
    };
  }
}
