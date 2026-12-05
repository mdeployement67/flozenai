"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { INITIAL_SETTINGS, STORAGE_KEYS, type SiteSettings } from "@/lib/site-content";
import {
  resolveBrandSettings,
  getShortBrandName,
  formatTelHref,
  formatWhatsAppHref,
  applyBrandToText,
  applyBrandToHtml,
} from "@/lib/brand";

interface BrandContextValue {
  settings: SiteSettings;
  brandName: string;
  companyName: string;
  shortCode: string;
  logoUrl: string;
  telHref: string;
  whatsappHref: string;
  t: (text: string) => string;
  tHtml: (html: string) => string;
}

const DEFAULT_RESOLVED = resolveBrandSettings(INITIAL_SETTINGS);

const BrandContext = createContext<BrandContextValue>({
  settings: DEFAULT_RESOLVED,
  brandName: DEFAULT_RESOLVED.brand_name || "Flowzen",
  companyName: DEFAULT_RESOLVED.company_name,
  shortCode: DEFAULT_RESOLVED.short_code || "FLZ",
  logoUrl: DEFAULT_RESOLVED.logo_url || "/images/flowzen-logo.png",
  telHref: formatTelHref(DEFAULT_RESOLVED.phone),
  whatsappHref: formatWhatsAppHref(DEFAULT_RESOLVED.whatsapp),
  t: (text: string) => text,
  tHtml: (html: string) => html,
});

export function BrandProvider({
  initialSettings,
  children,
}: {
  initialSettings?: Partial<SiteSettings>;
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<SiteSettings>(() =>
    resolveBrandSettings(initialSettings)
  );

  useEffect(() => {
    setSettings(resolveBrandSettings(initialSettings));
  }, [initialSettings]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncFromLocal = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SiteSettings>;
          setSettings(resolveBrandSettings(parsed));
        }
      } catch {
        // ignore parse errors
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.SETTINGS) {
        syncFromLocal();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("flowzen:settings-updated", syncFromLocal);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("flowzen:settings-updated", syncFromLocal);
    };
  }, []);

  const value = useMemo<BrandContextValue>(() => {
    const resolved = resolveBrandSettings(settings);
    return {
      settings: resolved,
      brandName: getShortBrandName(resolved),
      companyName: resolved.company_name,
      shortCode: resolved.short_code || "FLZ",
      logoUrl: resolved.logo_url || "/images/flowzen-logo.png",
      telHref: formatTelHref(resolved.phone),
      whatsappHref: formatWhatsAppHref(resolved.whatsapp || resolved.phone),
      t: (text: string) => applyBrandToText(text, resolved),
      tHtml: (html: string) => applyBrandToHtml(html, resolved),
    };
  }, [settings]);

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand(): BrandContextValue {
  return useContext(BrandContext);
}
