"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getLeadAttribution } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NavigationProgress from "@/components/NavigationProgress";

export default function SiteLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    getLeadAttribution();
  }, [pathname]);

  // Hide public website Navbar & Footer on Admin Panel and Login routes
  const isAdminOrLogin =
    pathname?.startsWith("/admin") || pathname === "/login";

  if (isAdminOrLogin) {
    return <main className="flex-1 min-h-screen">{children}</main>;
  }

  // Pages whose full-bleed Hero starts at y=0 behind the floating fixed Navbar
  const hasFullBleedHero =
    pathname === "/" ||
    pathname?.startsWith("/products/") ||
    pathname?.startsWith("/industries/") ||
    pathname?.startsWith("/solutions/");

  return (
    <>
      <NavigationProgress />
      <Navbar />
      <main className={hasFullBleedHero ? "flex-1" : "flex-1 pt-20 sm:pt-24"}>
        {children}
      </main>
      <Footer />
    </>
  );
}
