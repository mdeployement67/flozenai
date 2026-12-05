import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactConsultationSection from "@/components/ContactConsultationSection";
import HomeFaqSection from "@/components/HomeFaqSection";
import { readSiteContent } from "@/lib/content-store";
import { applyBrandDeep, getShortBrandName } from "@/lib/brand";

export const revalidate = 3600;

const RAW_CONTACT_FAQS = [
  {
    q: "How fast can Flowzen go live for my sales or operations team?",
    a: "Standard industry setups (Real Estate, Healthcare, Optical, Travel, Corporate CRM) go live within 48 hours including portal webhooks, WhatsApp Business API templates, and staff training.",
  },
  {
    q: "Can we migrate existing Excel sheets, Tally data, or legacy CRM leads?",
    a: "Yes. Our onboarding engineers safely clean, deduplicate, and import your historical Excel/CSV contacts, payment balances, and deal pipelines during deployment.",
  },
  {
    q: "Is on-site implementation support available?",
    a: "Yes, dedicated on-site engineering rollout is available across Delhi NCR, Mumbai, Gujarat, and Bangalore alongside priority remote sessions across India, USA, and Dubai.",
  },
  {
    q: "Do you sign strict NDA and data protection agreements?",
    a: "Yes. Every enterprise account includes role-based access controls, masked calling, automated daily backups, and signed confidentiality protection.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readSiteContent();
  const brand = getShortBrandName(settings);
  return {
    title: `Contact ${brand} | Schedule an Enterprise Demo`,
    description: `Get in touch with ${brand}'s enterprise solutions team. Request an interactive demonstration or inquire about customized ERP/CRM deployments.`,
    alternates: {
      canonical: "/contact",
    },
  };
}

export default async function ContactPage() {
  const { settings } = await readSiteContent();
  const contactFaqs = applyBrandDeep(RAW_CONTACT_FAQS, settings);
  return (
    <div className="py-12 bg-[#e7e7e4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Contact & Demo", url: "/contact" }]} />

        <div className="my-10 text-center max-w-3xl mx-auto">
          <span className="text-xs font-black uppercase tracking-wider text-slate-900 neu-pill px-4 py-1.5 border border-[#0FD4C0]/40 inline-block mb-3">
            Direct Access &bull; Solutions Engineering
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            Let&apos;s Discuss Your Growth Trajectory
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Have a question about implementation timelines, custom API integrations, or pricing? Our engineering team is here to assist.
          </p>
        </div>

        <ContactConsultationSection
          formTitle="Request a Consultation & Live Demo"
          formSubtitle="Fill in your company details below and our solution architect will contact you."
        />

        <HomeFaqSection
          faqs={contactFaqs}
          subtitle="Quick answers on onboarding timelines, data migration, and enterprise support."
        />
      </div>
    </div>
  );
}