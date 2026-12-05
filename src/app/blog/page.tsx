import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogListingClient from "@/components/BlogListingClient";
import { getAllBlogSummaries } from "@/lib/blog-server";
import { readSiteContent } from "@/lib/content-store";
import { getShortBrandName } from "@/lib/brand";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return {
    title: `${brand} Blog & Industry Playbooks | AI CRM & ERP Guides`,
    description:
      "Explore 100+ engineering playbooks, industry automation guides, GST e-invoicing workflows, healthcare EHR playbooks, HRMS automation, and real estate lead routing strategies.",
    alternates: {
      canonical: "/blog",
    },
  };
}

export default async function BlogPage() {
  const [summaries, { settings }] = await Promise.all([
    getAllBlogSummaries(false),
    readSiteContent(),
  ]);
  const brand = getShortBrandName(settings);

  return (
    <div className="py-12 bg-[#e7e7e4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ name: "Blog & Insights", url: "/blog" }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-slate-900 neu-pill px-4 py-1.5 border border-[#0FD4C0]/40 inline-block">
            Engineering Playbooks &bull; Industry Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            {brand} Knowledge Hub
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Actionable strategies, technical architectures, and practical automation guides purpose-built for enterprise operations across India and global corridors.
          </p>
        </div>

        {/* Dynamic Paginated Client Blog List */}
        <BlogListingClient initialSummaries={summaries} />
      </div>
    </div>
  );
}
