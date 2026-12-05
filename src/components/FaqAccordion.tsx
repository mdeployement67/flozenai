"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqAccordionItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  faqs: FaqAccordionItem[];
  variant?: "neumorphic" | "light";
}

export default function FaqAccordion({
  faqs,
  variant = "neumorphic",
}: FaqAccordionProps) {
  // By default first FAQ (index 0) is open; opening another closes the previous one
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const cardClass =
          variant === "neumorphic"
            ? `rounded-2xl transition-all duration-300 ${
                isOpen
                  ? "neu-card ring-1 ring-[#0FD4C0]/45"
                  : "neu-card-sm hover:shadow-lg"
              }`
            : `rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? "bg-white border-[#0FD4C0] shadow-md"
                  : "bg-[#f4f4f1] border-slate-200 hover:border-slate-300"
              }`;

        return (
          <div key={faq.q} className={cardClass}>
            <button
              type="button"
              onClick={() => toggleIndex(idx)}
              aria-expanded={isOpen}
              className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-7 h-7 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    variant === "neumorphic"
                      ? isOpen
                        ? "bg-[#0FD4C0] text-slate-950 shadow-xs"
                        : "neu-pressed-sm text-[#078074]"
                      : isOpen
                      ? "bg-[#0FD4C0] text-slate-950"
                      : "bg-white border border-slate-200 text-slate-600"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug pt-0.5">
                  {faq.q}
                </span>
              </div>

              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 ${
                  variant === "neumorphic"
                    ? "neu-pressed-sm text-slate-700"
                    : "bg-white border border-slate-200 text-slate-700"
                } ${isOpen ? "rotate-180 text-[#078074]" : ""}`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <div className="pl-10 pt-3 border-t border-slate-300/50 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
