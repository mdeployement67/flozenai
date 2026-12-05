import FaqAccordion, { type FaqAccordionItem } from "./FaqAccordion";

interface HomeFaqSectionProps {
  faqs: FaqAccordionItem[];
  badgeText?: string;
  title?: string;
  subtitle?: string;
}

export default function HomeFaqSection({
  faqs,
  badgeText = "Got Questions?",
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about Flowzen licensing, deployment, and security.",
}: HomeFaqSectionProps) {
  if (!faqs || faqs.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-[#e7e7e4] text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider neu-pill text-[#0FD4C0] border border-[#0FD4C0]/40 mb-2">
            {badgeText}
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {subtitle}
          </p>
        </div>

        <FaqAccordion faqs={faqs} variant="neumorphic" />
      </div>
    </section>
  );
}
