"use client";

import Link from "next/link";
import { useBrand } from "@/components/BrandContext";
import {
  PhoneCall,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Radio,
} from "lucide-react";

export default function OmnichannelAndVoiceShowcase() {
  const { brandName } = useBrand();
  return (
    <section className="py-24 bg-[#e7e7e4] border-b border-slate-300/60 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#0FD4C0]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill border border-[#0FD4C0]/40 text-xs font-bold text-slate-900 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0FD4C0]" />
            <span>High-Velocity Lead Engine &amp; Telephony</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Direct Lead Capture,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0FD4C0] via-teal-600 to-cyan-700">
              Cloud Telephony
            </span>{" "}
            &amp; 24/7 AI WhatsApp
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4">
            Zero lead leakage. Capture inquiries from Meta Ads, Google Ads, and IndiaMART in 0.2s, call prospects with 1-click cloud recording, and qualify buyers automatically on WhatsApp.
          </p>
        </div>

        {/* 1. OMNICHANNEL DIRECT LEAD INGESTION API HUB */}
        <div id="lead-api" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-pill border border-emerald-400/40 text-xs font-bold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>0.2s Direct Ingestion</span>
              <span className="text-emerald-400">|</span>
              <span>Zero Lead Leakage</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
              Instant Direct Lead Ingestion from Meta, Google &amp; B2B Marketplaces
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Stop manually exporting CSVs. {brandName} connects natively via real-time webhooks and direct APIs to capture prospect inquiries in less than 0.2 seconds and auto-assigns them to your sales executives.
            </p>

            {/* Direct Connectors Pill Grid */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Pre-Built Native API Connectors:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-blue-600 font-bold">f</span> Meta (FB/Insta Ads)
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-red-500 font-bold">G</span> Google Ads
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-emerald-600 font-bold">IM</span> IndiaMART Leads
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-amber-500 font-bold">JD</span> JustDial Calls
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-teal-600 font-bold">TI</span> TradeIndia
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-cyan-600 font-bold">⚡</span> Custom Webhooks
                </div>
              </div>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3 text-sm text-slate-700 font-medium">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <span><strong>Instant Round-Robin Lead Assignment:</strong> Distributes leads equally across your active sales team in milliseconds.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <span><strong>Automatic Duplicate Prevention:</strong> Matches phone and email to eliminate duplicate entries and dirty databases.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0FD4C0] shrink-0 mt-0.5" />
                <span><strong>Automated Instant WhatsApp Greeting:</strong> Sends welcome message &amp; brochure within 2 seconds of lead submission.</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/features#lead-api"
                className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900 group"
              >
                <span>Explore All Direct Lead APIs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Graphic Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden neu-card p-2.5 bg-white">
              <img
                src="/images/flowzen-omnichannel-hub.jpg"
                alt="Flowzen Omnichannel Direct Lead Ingestion Hub"
                className="w-full h-auto rounded-2xl object-cover hover:scale-[1.01] transition-transform duration-300"
              />
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-800">{brandName} Real-time Ingestion Engine</span>
                <span className="text-teal-700 font-semibold font-mono">Latency: &lt; 200ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. BUILT-IN CLOUD TELEPHONY & AI VOICE CALLING */}
        <div id="cloud-telephony" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Graphic Showcase */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden neu-card p-2.5 bg-white">
              <img
                src="/images/flowzen-cloud-telephony.jpg"
                alt="Flowzen Built-in Cloud Telephony and AI Voice Calling Assistant"
                className="w-full h-auto rounded-2xl object-cover hover:scale-[1.01] transition-transform duration-300"
              />
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-800">1-Click Telephony &amp; Audio Recording</span>
                <span className="text-emerald-700 font-semibold font-mono">● Recording Active</span>
              </div>
            </div>
          </div>

          {/* Telephony Details */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-pill border border-blue-400/40 text-xs font-bold text-blue-800">
              <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
              <span>Built-in Cloud Telephony</span>
              <span className="text-blue-300">|</span>
              <span>100% Call Recording</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
              1-Click Voice Calls With Real-Time Speech-to-Text &amp; Sentiment
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Sales reps call prospects directly from their lead profile without touching a physical phone. Every conversation is automatically recorded, transcribed in English and Hindi, and scored for buyer sentiment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="p-4 rounded-2xl neu-card-sm">
                <div className="text-base font-bold text-slate-900 mb-1">1-Click Click-to-Call</div>
                <p className="text-xs text-slate-600">Dial directly inside CRM card. Eliminates misdialing and saves 30+ seconds per call.</p>
              </div>
              <div className="p-4 rounded-2xl neu-card-sm">
                <div className="text-base font-bold text-slate-900 mb-1">100% Cloud Recording</div>
                <p className="text-xs text-slate-600">Secure encrypted audio playback linked directly to the client timeline.</p>
              </div>
              <div className="p-4 rounded-2xl neu-card-sm">
                <div className="text-base font-bold text-slate-900 mb-1">Virtual IVR Receptionist</div>
                <p className="text-xs text-slate-600">Multi-department interactive call routing (Press 1 for Sales, 2 for Support).</p>
              </div>
              <div className="p-4 rounded-2xl neu-card-sm">
                <div className="text-base font-bold text-slate-900 mb-1">Speech-to-Text &amp; Intent</div>
                <p className="text-xs text-slate-600">AI extracts meeting remarks and scores buyer intent (e.g. High Intent 94%).</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl neu-pressed text-xs text-blue-900 font-semibold flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Native support for leading Indian telephony: Exotel, Knowlarity, MCube, Tata Tele &amp; Twilio.</span>
            </div>

            <div>
              <Link
                href="/features#cloud-telephony"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900 group"
              >
                <span>Learn More About Voice Intelligence</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3. 24/7 AI WHATSAPP BOT & OMNICHANNEL CHATBOT */}
        <div id="whatsapp-bot" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-pill border border-emerald-400/40 text-xs font-bold text-emerald-800">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Official WhatsApp Cloud API</span>
              <span className="text-emerald-300">|</span>
              <span>24/7 Conversational Bot</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
              24/7 AI WhatsApp Sales Bot That Qualifies Leads &amp; Shares Catalogs
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              India runs on WhatsApp. {brandName} delivers an autonomous AI conversational agent that answers buyer inquiries in 0.5s, delivers dynamic PDF catalogs, qualifies budgets, and books live demos directly into your calendar.
            </p>

            <div className="space-y-3.5 text-sm text-slate-700 font-medium">
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</div>
                <div>
                  <strong className="text-slate-900">Interactive Rich Catalogs:</strong>
                  <p className="text-xs text-slate-600 mt-0.5">Clickable button menus, product price lists, and brochures delivered inside WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</div>
                <div>
                  <strong className="text-slate-900">Automated 3-Stage Nurture Drips:</strong>
                  <p className="text-xs text-slate-600 mt-0.5">Follows up on Day 1, Day 3, and Day 7 with tailored case studies and price quotes.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</div>
                <div>
                  <strong className="text-slate-900">Seamless Live Agent Handover:</strong>
                  <p className="text-xs text-slate-600 mt-0.5">When high-value negotiation starts, AI immediately notifies your senior sales manager.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/features#whatsapp-bot"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 group"
              >
                <span>See WhatsApp Bot Capabilities &amp; Roadmap</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Graphic Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden neu-card p-2.5 bg-white">
              <img
                src="/images/flowzen-whatsapp-bot.jpg"
                alt="Flowzen AI WhatsApp Bot and Omnichannel Chatbot"
                className="w-full h-auto rounded-2xl object-cover hover:scale-[1.01] transition-transform duration-300"
              />
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-800">{brandName} WhatsApp Bot &bull; Active 24/7</span>
                <span className="text-emerald-700 font-semibold font-mono">Avg Reply: 0.4s</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
