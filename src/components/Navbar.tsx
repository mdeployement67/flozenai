"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useBrand } from "@/components/BrandContext";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Home,
  Info,
  Package,
  Image as ImageIcon,
  MapPin,
  UserCheck2,
  FileText as FileTextIcon,
  Mail as MailIcon,
  Factory,
  Stethoscope,
  Glasses,
  Plane,
  Briefcase,
  Users,
  Smartphone,
  Kanban,
  MessageSquare,
  Zap,
  Bot,
  BarChart3,
  Sliders,
  Layers,
  Target,
  Clock,
  Eye,
  AlertCircle,
  TrendingUp,
  Crown,
  UserCheck,
  Headphones,
  Building,
  Car,
  HeartPulse,
  CreditCard,
  Building2,
  FileText,
  Gift,
  ShieldCheck,
  Scale,
  HelpCircle,
  Sparkles,
  Mail,
  Handshake,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { brandName, logoUrl } = useBrand();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<number>(0);
  const [hoveredIndustry, setHoveredIndustry] = useState<number>(0);
  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const featuresList = [
    {
      title: "Manufacturing ERP",
      desc: "Shop floor, BOM & WIP tracking",
      icon: <Factory className="w-4 h-4 text-cyan-600" />,
      href: "/products/manufacturing-erp",
      previewTitle: "Manufacturing ERP",
      previewDesc: "Real-time BOM explosion, job-work challans, and GST E-Way bill dispatch.",
      previewTag: "SMART FACTORY",
    },
    {
      title: "Pipeline & Deals",
      desc: "Every deal keeps moving",
      icon: <Kanban className="w-4 h-4 text-indigo-600" />,
      href: "/products/corporate-sales-crm",
      previewTitle: "Kanban Sales Pipeline",
      previewDesc: "Visual stage progression, win probability, and automated next-step alerts.",
      previewTag: "PIPELINE VELOCITY",
    },
    {
      title: "Omnichannel Inbox",
      desc: "WhatsApp, Calls, Emails together",
      icon: <MessageSquare className="w-4 h-4 text-emerald-600" />,
      href: "/products/corporate-sales-crm",
      previewTitle: "Shared Team Inbox",
      previewDesc: "Direct WhatsApp Business API, one-click telephony, and conversation histories.",
      previewTag: "COMMUNICATION",
    },
    {
      title: "Workflow Automation",
      desc: "Follow-ups that run themselves",
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      href: "/products/corporate-sales-crm",
      previewTitle: "Automated Triggers",
      previewDesc: "Auto-assign leads, schedule reminder alerts, and trigger milestone receipts.",
      previewTag: "ZERO FRICTION",
    },
    {
      title: "AI Lead Intelligence",
      desc: "Every call transcribed & scored",
      icon: <Bot className="w-4 h-4 text-purple-600" />,
      href: "/solutions/best-ai-crm-for-manufacturing",
      previewTitle: "Gemini AI Deal Scoring",
      previewDesc: "Detect buyer intent, summarize discussions, and flag stalled enterprise deals.",
      previewTag: "AI ENGINE",
    },
    {
      title: "Healthcare EHR & Clinics",
      desc: "OPD queues & patient recall",
      icon: <Stethoscope className="w-4 h-4 text-teal-600" />,
      href: "/products/healthcare-crm",
      previewTitle: "Clinical Workflow",
      previewDesc: "Digital prescriptions sent instantly to WhatsApp with zero patient waiting.",
      previewTag: "HEALTHCARE",
    },
    {
      title: "Optical Retail & Lab POS",
      desc: "Prescriptions, frame barcodes & labs",
      icon: <Glasses className="w-4 h-4 text-blue-600" />,
      href: "/products/optical-crm",
      previewTitle: "Optical Store Suite",
      previewDesc: "Sph/Cyl/Axis measurement cards, lab outward sheets, and barcode billing.",
      previewTag: "OPTICAL RETAIL",
    },
    {
      title: "Travel Itinerary Builder",
      desc: "Day-wise quotes & margin lock",
      icon: <Plane className="w-4 h-4 text-rose-500" />,
      href: "/products/travel-crm",
      previewTitle: "Tour Operating System",
      previewDesc: "Dynamic destination proposals with multi-supplier hotel & cab rate locks.",
      previewTag: "TRAVEL CRM",
    },
  ];

  const goalsList = [
    { title: "Stop Lead Leakage", desc: "No enquiry left uncalled", icon: <Target className="w-3.5 h-3.5 text-rose-500" /> },
    { title: "Improve Follow-ups", desc: "Every promise becomes a task", icon: <Clock className="w-3.5 h-3.5 text-blue-500" /> },
    { title: "Get Team Visibility", desc: "See who did what, today", icon: <Eye className="w-3.5 h-3.5 text-emerald-500" /> },
    { title: "Know What's Stuck", desc: "Stalled deals surface early", icon: <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> },
    { title: "Improve Sales Execution", desc: "Turn effort into revenue", icon: <TrendingUp className="w-3.5 h-3.5 text-purple-500" /> },
  ];

  const rolesList = [
    { title: "Founders & Business Owners", desc: "Revenue clarity at a glance", icon: <Crown className="w-3.5 h-3.5 text-amber-500" /> },
    { title: "Sales & Plant Heads", desc: "Run and coach the team", icon: <UserCheck className="w-3.5 h-3.5 text-cyan-600" /> },
    { title: "Sales Reps & Field Staff", desc: "Less admin, more selling", icon: <Headphones className="w-3.5 h-3.5 text-teal-600" /> },
  ];

  const industriesMatrix = [
    {
      category: "CORE SECTORS",
      items: [
        { title: "Manufacturing", desc: "BOM, WIP & GST e-way bills", icon: <Factory className="w-4 h-4 text-cyan-600" />, href: "/industries/manufacturing" },
        { title: "Healthcare & Clinics", desc: "Clinics, OPD & digital EHR", icon: <Stethoscope className="w-4 h-4 text-teal-600" />, href: "/industries/healthcare" },
        { title: "Eye Care & Optical", desc: "Prescription POS & lab tracking", icon: <Glasses className="w-4 h-4 text-blue-600" />, href: "/industries/optical" },
        { title: "Travel & Tourism", desc: "Day-wise tours & supplier margins", icon: <Plane className="w-4 h-4 text-rose-500" />, href: "/industries/travel" },
      ],
    },
    {
      category: "COMMERCE & SERVICES",
      items: [
        { title: "Real Estate & Developers", desc: "Broker networks & property inventories", icon: <Building className="w-4 h-4 text-indigo-600" />, href: "/products/real-estate-crm" },
        { title: "Automotives & Ancillaries", desc: "Dealer inquiries & dispatch tracking", icon: <Car className="w-4 h-4 text-amber-600" />, href: "/industries/manufacturing" },
        { title: "Corporate B2B Sales", desc: "Long-cycle high-ticket deals", icon: <Briefcase className="w-4 h-4 text-purple-600" />, href: "/industries/corporate-sales" },
        { title: "HRMS & Workforce", desc: "Biometric attendance & payroll", icon: <Users className="w-4 h-4 text-emerald-600" />, href: "/industries/hrms" },
      ],
    },
    {
      category: "SALES MOTIONS",
      items: [
        { title: "SMB & Growing Business", desc: "Affordable pre-configured setups", icon: <Building2 className="w-4 h-4 text-slate-700" />, href: "/pricing" },
        { title: "Field Sales & GPS", desc: "Teams on the move with geofencing", icon: <Smartphone className="w-4 h-4 text-cyan-600" />, href: "/products/corporate-sales-crm" },
        { title: "High-Volume Lead Ingestion", desc: "Meta, Google Ads & portal webhooks", icon: <Zap className="w-4 h-4 text-amber-500" />, href: "/products/corporate-sales-crm" },
        { title: "Enterprise On-Premise", desc: "Private server deployment & NDA", icon: <ShieldCheck className="w-4 h-4 text-teal-600" />, href: "/about" },
      ],
    },
  ];

  return (
    <header ref={navRef} className="fixed top-0 inset-x-0 z-50 pt-2.5 pb-1 sm:pt-3 sm:pb-1 px-3 sm:px-6 bg-transparent pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="neu-navbar-shell px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-4 shrink-0 pl-1">
            <Link href="/" className="flex items-center">
              {logoUrl === "/images/flowzen-logo.png" ? (
                <Image
                  src={logoUrl}
                  alt={`${brandName} CRM & ERP`}
                  width={220}
                  height={55}
                  className="h-10 sm:h-11 md:h-12 w-auto object-contain transition-transform duration-200 hover:scale-105"
                  priority
                />
              ) : (
                <img
                  src={logoUrl}
                  alt={`${brandName} CRM & ERP`}
                  className="h-10 sm:h-11 md:h-12 w-auto max-w-[200px] object-contain transition-transform duration-200 hover:scale-105"
                />
              )}
            </Link>
          </div>

          {/* Center: Desktop Navigation Bar with Inset Groove Container */}
          <nav className="hidden xl:flex items-center p-1.5 neu-navbar-groove gap-1.5 text-xs font-bold">
            
            {/* Home Tab */}
            <Link
              href="/"
              onClick={() => setActiveMenu(null)}
              className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                pathname === "/" && activeMenu === null
                  ? "neu-nav-pill-active font-extrabold"
                  : "neu-nav-pill-idle font-bold"
              }`}
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </Link>

            {/* About Tab */}
            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                pathname === "/about" && activeMenu === null
                  ? "neu-nav-pill-active font-extrabold"
                  : "neu-nav-pill-idle font-bold"
              }`}
            >
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>About</span>
            </Link>

            {/* 2. Products (Mega Menu) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "products" ? null : "products")}
                onMouseEnter={() => setActiveMenu("products")}
                className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeMenu === "products" || (pathname && (pathname.startsWith("/products") || pathname.startsWith("/industries")))
                    ? "neu-nav-pill-active font-extrabold"
                    : "neu-nav-pill-idle font-bold"
                }`}
              >
                <Package className="w-3.5 h-3.5 shrink-0" />
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "products" && (
                <div
                  onMouseLeave={() => setActiveMenu(null)}
                  className="fixed left-1/2 -translate-x-1/2 top-[78px] sm:top-[84px] mt-1 w-[96vw] max-w-6xl rounded-[2.5rem] bg-white/85 backdrop-blur-2xl border border-white/95 p-7 shadow-[0_20px_50px_rgba(15,23,42,0.12)] animate-in fade-in slide-in-from-top-1 duration-150 z-50"
                >
                  <div className="grid grid-cols-12 gap-6">
                    {/* Columns 1, 2, 3: Industry Matrix (9 cols) */}
                    <div className="col-span-9 grid grid-cols-3 gap-6 pr-4 border-r border-slate-200/60">
                      {industriesMatrix.map((col, idx) => (
                        <div key={idx} className="space-y-3">
                          <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                            {col.category}
                          </div>
                          <div className="space-y-1.5">
                            {col.items.map((item, itemIdx) => (
                              <Link
                                key={itemIdx}
                                href={item.href}
                                onMouseEnter={() => setHoveredIndustry(idx * 4 + itemIdx)}
                                onClick={() => setActiveMenu(null)}
                                className="flex items-start gap-3 p-2 rounded-2xl hover:neu-pressed transition-all group"
                              >
                                <div className="p-1.5 rounded-xl neu-pill shrink-0 mt-0.5">
                                  {item.icon}
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-slate-900 group-hover:text-[#0FD4C0] transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Column 4: Interactive Industry Preview Card (3 cols) */}
                    <div className="col-span-3 flex flex-col justify-between">
                      <div className="rounded-3xl neu-dark-card p-5 text-white shadow-xl border border-[#0CE8D2]/25 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400 mb-4">
                            <span>PREVIEW</span>
                            <span className="flex items-center gap-1 text-[#0CE8D2]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0CE8D2] animate-pulse"></span>
                              LIVE
                            </span>
                          </div>

                          {/* Grid Icon Showcase */}
                          <div className="grid grid-cols-4 gap-2.5 p-4 rounded-2xl neu-dark-pressed mb-4">
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Factory className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Stethoscope className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Glasses className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Plane className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Building className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Users className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Car className="w-4 h-4" />
                            </div>
                            <div className="p-2 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Briefcase className="w-4 h-4" />
                            </div>
                          </div>

                          <div className="text-center text-[11px] text-slate-400 font-medium">
                            12 specialized vertical templates ready out of the box.
                          </div>
                        </div>

                        <Link
                          href="/industries"
                          onClick={() => setActiveMenu(null)}
                          className="mt-4 pt-3 border-t border-white/10 text-xs font-bold text-[#0CE8D2] hover:underline flex items-center justify-between"
                        >
                          <span>See All Industry Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
                    <span>Same {brandName}, tailor-fitted to how your industry sells and manufactures.</span>
                    <Link
                      href="/industries"
                      onClick={() => setActiveMenu(null)}
                      className="font-bold text-slate-900 hover:text-[#0FD4C0] flex items-center gap-1 transition-colors"
                    >
                      <span>See all industries &rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 6. Pricing (Direct Link) */}
            <Link
              href="/pricing"
              onClick={() => setActiveMenu(null)}
              className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                pathname === "/pricing" && activeMenu === null
                  ? "neu-nav-pill-active font-extrabold"
                  : "neu-nav-pill-idle font-bold"
              }`}
            >
              <UserCheck2 className="w-3.5 h-3.5 shrink-0" />
              <span>Pricing</span>
            </Link>

            {/* 7. Blog (Direct Link) */}
            <Link
              href="/blog"
              onClick={() => setActiveMenu(null)}
              className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                pathname && pathname.startsWith("/blog") && activeMenu === null
                  ? "neu-nav-pill-active font-extrabold"
                  : "neu-nav-pill-idle font-bold"
              }`}
            >
              <FileTextIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Blog</span>
            </Link>

            {/* 8. Contact (Direct Link) */}
            <Link
              href="/contact"
              onClick={() => setActiveMenu(null)}
              className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                pathname === "/contact" && activeMenu === null
                  ? "neu-nav-pill-active font-extrabold"
                  : "neu-nav-pill-idle font-bold"
              }`}
            >
              <MailIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Contact</span>
            </Link>

            {/* 9. Company (Dropdown Mega Menu) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "company" ? null : "company")}
                onMouseEnter={() => setActiveMenu("company")}
                className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeMenu === "company"
                    ? "neu-nav-pill-active font-extrabold"
                    : "neu-nav-pill-idle font-bold"
                }`}
              >
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>Company</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeMenu === "company" && (
                <div
                  onMouseLeave={() => setActiveMenu(null)}
                  className="fixed left-1/2 -translate-x-1/2 top-[78px] sm:top-[84px] mt-1 w-[96vw] max-w-3xl rounded-[2.5rem] bg-white/85 backdrop-blur-2xl border border-white/95 p-7 shadow-[0_20px_50px_rgba(15,23,42,0.12)] animate-in fade-in slide-in-from-top-1 duration-150 z-50"
                >
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-7 space-y-2 pr-4 border-r border-slate-200/60">
                      <div className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-3">
                        COMPANY
                      </div>

                      <Link
                        href="/about"
                        onClick={() => setActiveMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:neu-pressed transition-all group"
                      >
                        <div className="p-2 rounded-xl neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#0FD4C0] transition-colors">
                            About {brandName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Why {brandName} exists &amp; our architectural principles.
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/contact"
                        onClick={() => setActiveMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:neu-pressed transition-all group"
                      >
                        <div className="p-2 rounded-xl neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#0FD4C0] transition-colors">
                            Contact Us
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Talk to a real domain engineer in Delhi NCR.
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/contact"
                        onClick={() => setActiveMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:neu-pressed transition-all group"
                      >
                        <div className="p-2 rounded-xl neu-pill text-[#0FD4C0] shrink-0 mt-0.5">
                          <Handshake className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#0FD4C0] transition-colors">
                            Become a Solution Partner
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Expand your consulting practice with {brandName}.
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between">
                      <div className="p-6 rounded-3xl neu-dark-card border border-[#0CE8D2]/25 text-white h-full flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400 block mb-2">
                            PREVIEW &bull; LIVE
                          </span>
                          <div className="grid grid-cols-3 gap-2 my-4">
                            <div className="p-3 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <div className="p-3 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Mail className="w-4 h-4" />
                            </div>
                            <div className="p-3 rounded-xl neu-dark-pill flex items-center justify-center text-[#0CE8D2]">
                              <Handshake className="w-4 h-4" />
                            </div>
                          </div>
                          <div className="text-center text-[10px] text-slate-400 font-medium">
                            Enterprise trust &bull; 99.98% uptime
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </nav>

          {/* Mobile Menu Hamburger */}
          <div className="xl:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden pointer-events-auto border border-slate-200/80 bg-white/95 backdrop-blur-xl px-5 pt-3 pb-8 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-150 rounded-2xl max-w-7xl mx-auto mt-2">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Platform &bull; All Products
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Industries
            </Link>
            <Link
              href="/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Features &bull; Lead API &amp; Telephony
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Pricing
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              About &bull; Switch to {brandName}
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 rounded-xl"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link
              href="/contact#demo-form"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-[#f95716] text-white font-black rounded-2xl shadow-md text-xs flex items-center justify-center gap-2"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
