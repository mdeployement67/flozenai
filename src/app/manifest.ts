import type { MetadataRoute } from "next";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);

  return {
    name: `${brand} Enterprise CRM & ERP Suite`,
    short_name: brand,
    description:
      settings.tagline ||
      `${brand} AI-powered CRM, ERP, WhatsApp API & HRMS Payroll software suite.`,
    start_url: "/",
    display: "standalone",
    background_color: "#e7e7e4",
    theme_color: "#0FD4C0",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
