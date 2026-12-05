"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Package,
  Star,
  Building2,
  FileText,
  Settings as SettingsIcon,
  Menu,
  X,
  Search,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  LogOut,
  RefreshCw,
  TrendingUp,
  Download,
  Users,
  CheckCircle2,
  Phone,
  Mail,
  Eye,
  EyeOff,
  Globe,
  SlidersHorizontal,
  Shield,
  Palette,
  Check,
  Video,
  Layers,
  ArrowRight,
  MessageSquare,
  BookOpen,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import AdminBlogTab from "@/components/AdminBlogTab";
import AdminLocationSeoTab from "@/components/AdminLocationSeoTab";
import AdminSeoSuiteTab from "@/components/AdminSeoSuiteTab";
import RichTextEditor from "@/components/RichTextEditor";
import type { BlogSummaryItem } from "@/lib/blog-types";
import { ReviewItem, INITIAL_REVIEWS } from "@/lib/reviews-data";
import { GENERATED_LOCATION_SEO_PAGES } from "@/lib/seo-locations";
import {
  HeroContent,
  DynamicProduct,
  DynamicIndustry,
  SiteSettings,
  CustomLocationSeoPage,
  INITIAL_HERO,
  INITIAL_DYNAMIC_PRODUCTS,
  INITIAL_DYNAMIC_INDUSTRIES,
  INITIAL_SETTINGS,
  STORAGE_KEYS,
} from "@/lib/site-content";

interface LeadItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  industry: string;
  team_size: string;
  status: "new" | "contacted" | "demo_scheduled" | "won" | "lost";
  message: string;
  created_at: string;
}

const INITIAL_LEADS: LeadItem[] = [
  {
    id: 101,
    name: "Rajesh Sharma",
    email: "rajesh@apexmanufacturing.in",
    phone: "+91 98210 12345",
    company_name: "Apex Engineering Works Ltd",
    industry: "manufacturing",
    team_size: "51-200",
    status: "new",
    message: "Need an AI-powered ERP for production scheduling, raw materials and GST inventory.",
    created_at: "2026-11-29T10:15:00Z",
  },
  {
    id: 102,
    name: "Dr. Meera Iyer",
    email: "director@shreeyeclinic.com",
    phone: "+91 97110 56789",
    company_name: "Shri Ganesh Eye Hospital & Optical",
    industry: "optical",
    team_size: "11-50",
    status: "demo_scheduled",
    message: "Looking for Optical CRM with lens prescription history, auto-WhatsApp recall for eye checkups.",
    created_at: "2026-11-29T09:40:00Z",
  },
  {
    id: 103,
    name: "Anand Verma",
    email: "anand@wandersafari.com",
    phone: "+91 99887 65432",
    company_name: "Wanderlust India Travels & MICE",
    industry: "travel",
    team_size: "10-25",
    status: "contacted",
    message: "Need itinerary builder with direct supplier hotel quotation and WhatsApp booking vouchers.",
    created_at: "2026-11-28T16:20:00Z",
  },
  {
    id: 104,
    name: "Sunil Agrawal",
    email: "sunil@corpprecision.com",
    phone: "+91 98112 34567",
    company_name: "Precision Tech Components",
    industry: "manufacturing",
    team_size: "200+",
    status: "won",
    message: "Multi-plant ERP deployment required across Gurgaon & Manesar facilities.",
    created_at: "2026-11-28T14:10:00Z",
  },
  {
    id: 105,
    name: "Kavita Rao",
    email: "kavita@lifelineclinics.org",
    phone: "+91 98450 98765",
    company_name: "LifeLine Multi-Specialty Clinics",
    industry: "healthcare",
    team_size: "25-50",
    status: "new",
    message: "Doctor appointment scheduling with EMR records and WhatsApp lab report reminders.",
    created_at: "2026-11-27T18:30:00Z",
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();

  // Navigation Tabs: Only real, dynamic frontend modules
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "hero" | "products" | "reviews" | "industries" | "seo-pages" | "seo-suite" | "enquiries" | "settings" | "blog"
  >("dashboard");

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [quickMenuOpen, setQuickMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState("");

  // Blog Posts & Location SEO Pages State
  const [blogs, setBlogs] = useState<BlogSummaryItem[]>([]);
  const [customSeoPages, setCustomSeoPages] = useState<CustomLocationSeoPage[]>([]);

  // 1. Hero Content State
  const [heroForm, setHeroForm] = useState<HeroContent>(INITIAL_HERO);

  // 2. Products / Smart Scroll Row State
  const [products, setProducts] = useState<DynamicProduct[]>(INITIAL_DYNAMIC_PRODUCTS);
  const [editingProduct, setEditingProduct] = useState<DynamicProduct | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [productModalTab, setProductModalTab] = useState<"basic" | "features" | "why" | "seo">("basic");
  const [productForm, setProductForm] = useState<Omit<DynamicProduct, "id">>({
    slug: "",
    sortOrder: products.length + 1,
    name: "",
    badge: "",
    tagline: "",
    description: "",
    longDescription: "",
    features: ["", "", "", ""],
    modules: [],
    metrics: [{ value: "85%", label: "Process Speedup" }],
    whyChoose: [],
    comparisonTable: [],
    targetAudience: [],
    industries: [],
    integrations: [],
    faqs: [],
    priceStarting: "₹24,999/month",
    priceMonthly: "₹24,999",
    seoTitle: "",
    seoDescription: "",
    seoKeywords: [],
    heroColor: "#0FD4C0",
    category: "Enterprise Software",
    status: "active",
  });

  // 3. Customer Reviews State
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [reviewSearch, setReviewSearch] = useState("");
  const [reviewFilter, setReviewFilter] = useState<"all" | "active" | "draft">("all");
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState<Omit<ReviewItem, "id">>({
    client_name: "",
    designation: "",
    company_name: "",
    company_logo_text: "",
    review: "",
    rating: 5,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  });

  // 4. Industry Verticals State
  const [industries, setIndustries] = useState<DynamicIndustry[]>(INITIAL_DYNAMIC_INDUSTRIES);
  const [editingIndustry, setEditingIndustry] = useState<DynamicIndustry | null>(null);
  const [showIndustryModal, setShowIndustryModal] = useState(false);
  const [industryModalTab, setIndustryModalTab] = useState<"basic" | "challenges" | "metrics">("basic");
  const [industryForm, setIndustryForm] = useState<DynamicIndustry>({
    slug: "",
    sortOrder: 1,
    title: "",
    shortTitle: "",
    badge: "",
    heroHeadline: "",
    heroSubheadline: "",
    targetAudience: "",
    challenges: [],
    features: [],
    faqs: [],
    relatedProducts: ["manufacturing-erp"],
    stats: [{ value: "82%", label: "Faster Operations" }],
    status: "active",
  });

  // 5. Enquiries / Leads State
  const [leads, setLeads] = useState<LeadItem[]>(INITIAL_LEADS);
  const [leadSearch, setLeadSearch] = useState("");
  const [leadFilter, setLeadFilter] = useState("all");

  // 6. Site Settings State
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
  const [logoUploading, setLogoUploading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  // Show transient toast
  const triggerToast = (msg: string) => {
    setSaveSuccessMessage(msg);
    setTimeout(() => setSaveSuccessMessage(""), 3500);
  };

  // Auth & Storage Hydrate
  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("flowzen_admin_auth");
      if (auth === "true") {
        setIsAuthenticated(true);
      } else {
        router.push("/admin/login");
      }

      // Load Hero
      const savedHero = localStorage.getItem(STORAGE_KEYS.HERO);
      if (savedHero) {
        try {
          setHeroForm(JSON.parse(savedHero));
        } catch {}
      }

      // Load Products
      const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (savedProducts) {
        try {
          const parsed = JSON.parse(savedProducts);
          if (Array.isArray(parsed) && parsed.length > 0) setProducts(parsed);
        } catch {}
      }

      // Load Reviews
      const savedReviews = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      if (savedReviews) {
        try {
          const parsed = JSON.parse(savedReviews);
          if (Array.isArray(parsed) && parsed.length > 0) setReviews(parsed);
        } catch {}
      }

      // Load Industries
      const savedIndustries = localStorage.getItem(STORAGE_KEYS.INDUSTRIES);
      if (savedIndustries) {
        try {
          const parsed = JSON.parse(savedIndustries);
          if (Array.isArray(parsed) && parsed.length > 0) setIndustries(parsed);
        } catch {}
      }

      // Load Leads
      const savedLeads = localStorage.getItem(STORAGE_KEYS.LEADS);
      if (savedLeads) {
        try {
          const parsed = JSON.parse(savedLeads);
          if (Array.isArray(parsed) && parsed.length > 0) setLeads(parsed);
        } catch {}
      }

      // Load Settings
      const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (savedSettings) {
        try {
          setSiteSettings(JSON.parse(savedSettings));
        } catch {}
      }

      // Load Blogs from server summary endpoint
      fetch("/api/blogs?limit=all&includeDrafts=true")
        .then((res) => res.json())
        .then((json) => {
          if (json?.success && Array.isArray(json.data)) {
            setBlogs(json.data);
          }
        })
        .catch(() => {});

      // Sync from persistent server store (/api/content) if available
      fetch("/api/content")
        .then((res) => res.json())
        .then((json) => {
          if (json?.success && json.data) {
            if (json.data.hero) {
              setHeroForm({ ...INITIAL_HERO, ...json.data.hero });
              localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(json.data.hero));
            }
            if (json.data.settings) {
              const mergedSettings = { ...INITIAL_SETTINGS, ...json.data.settings };
              setSiteSettings(mergedSettings);
              localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(mergedSettings));
            }
            if (Array.isArray(json.data.products) && json.data.products.length > 0) {
              setProducts(json.data.products);
              localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(json.data.products));
            }
            if (Array.isArray(json.data.industries) && json.data.industries.length > 0) {
              setIndustries(json.data.industries);
              localStorage.setItem(STORAGE_KEYS.INDUSTRIES, JSON.stringify(json.data.industries));
            }
            if (Array.isArray(json.data.seoPages)) {
              setCustomSeoPages(json.data.seoPages);
              localStorage.setItem(STORAGE_KEYS.SEO_PAGES, JSON.stringify(json.data.seoPages));
            }
          }
        })
        .catch(() => {});
    }
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("flowzen_admin_auth");
      localStorage.removeItem("flowzen_admin_user");
    }
    router.push("/admin/login");
  };

  // ===================== 1. HERO HANDLERS =====================
  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(heroForm));
    }
    fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "hero", data: heroForm }),
    }).catch(() => {});
    triggerToast("Hero Section updated! Reflects instantly on live homepage.");
  };

  // ===================== 2. PRODUCTS / SMART SCROLL HANDLERS =====================
  const saveProductsList = (updated: DynamicProduct[]) => {
    setProducts(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
    }
    fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "products", data: updated }),
    }).catch(() => {});
  };

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductModalTab("basic");
    setProductForm({
      slug: `platform-${Date.now().toString().slice(-4)}`,
      sortOrder: products.length + 1,
      name: "",
      badge: "Enterprise AI Suite",
      tagline: "",
      description: "",
      longDescription: "",
      features: ["", "", "", ""],
      modules: [
        {
          id: "core",
          title: "Core Automation Engine",
          badge: "CORE",
          desc: "Central operational workflow and AI tracking module.",
          points: ["Real-time status dashboard", "WhatsApp automated alerts", "Role-based access control"],
          color: "from-cyan-500/20 to-blue-500/20",
        },
      ],
      metrics: [
        { value: "85%", label: "Efficiency Gain" },
        { value: "99.5%", label: "Data Accuracy" },
        { value: "3.2x", label: "Faster Execution" },
      ],
      whyChoose: [
        { title: "India-First GST Compliance", desc: "Built natively for Indian tax rules and WhatsApp habits.", icon: "ShieldCheck" },
        { title: "Rapid Go-Live", desc: "Pre-configured templates get your team operational in days.", icon: "Zap" },
      ],
      comparisonTable: [],
      targetAudience: ["Indian SMEs", "Enterprise Teams"],
      industries: ["Enterprise", "Services"],
      integrations: ["WhatsApp Business API", "Tally Prime", "Razorpay"],
      faqs: [
        { q: "How long does onboarding take?", a: "Our dedicated engineering team helps your team go live within 5 to 14 business days." },
      ],
      priceStarting: "₹19,999/month",
      priceMonthly: "₹19,999",
      seoTitle: "",
      seoDescription: "",
      seoKeywords: [],
      heroColor: "#0FD4C0",
      category: "Enterprise Software",
      status: "active",
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod: DynamicProduct) => {
    setEditingProduct(prod);
    setProductModalTab("basic");
    setProductForm({
      slug: prod.slug,
      sortOrder: prod.sortOrder ?? 99,
      name: prod.name,
      badge: prod.badge,
      tagline: prod.tagline,
      description: prod.description,
      longDescription: prod.longDescription || "",
      features: prod.features && prod.features.length > 0 ? prod.features : ["", "", "", ""],
      modules: prod.modules || [],
      metrics: prod.metrics && prod.metrics.length > 0 ? prod.metrics : [{ value: "85%", label: "Efficiency Gain" }],
      whyChoose: prod.whyChoose || [],
      comparisonTable: prod.comparisonTable || [],
      targetAudience: prod.targetAudience || [],
      industries: prod.industries || [],
      integrations: prod.integrations || [],
      faqs: prod.faqs || [],
      priceStarting: prod.priceStarting,
      priceMonthly: prod.priceMonthly || prod.priceStarting,
      seoTitle: prod.seoTitle || "",
      seoDescription: prod.seoDescription || "",
      seoKeywords: prod.seoKeywords || [],
      heroColor: prod.heroColor || "#0FD4C0",
      category: prod.category || "Enterprise Software",
      status: prod.status,
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.tagline) {
      alert("Please fill in Platform Name and Tagline.");
      return;
    }

    const cleanFeatures = productForm.features.filter((f) => f.trim().length > 0);
    const cleanFaqs = (productForm.faqs || []).filter((f) => f.q.trim() && f.a.trim());
    const cleanWhy = (productForm.whyChoose || []).filter((w) => w.title.trim());
    const cleanModules = (productForm.modules || []).filter((m) => m.title.trim());

    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...productForm,
              id: editingProduct.id,
              features: cleanFeatures,
              faqs: cleanFaqs,
              whyChoose: cleanWhy,
              modules: cleanModules,
            }
          : p
      );
      saveProductsList(updated);
      triggerToast("Product updated! Live pages & Smart Scroll synced.");
    } else {
      const newProd: DynamicProduct = {
        ...productForm,
        id: Date.now(),
        features: cleanFeatures,
        faqs: cleanFaqs,
        whyChoose: cleanWhy,
        modules: cleanModules,
      };
      saveProductsList([...products, newProd]);
      triggerToast("New Platform published & saved!");
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (id: string | number) => {
    if (confirm("Remove this platform from the Smart Scroll row?")) {
      const updated = products.filter((p) => p.id !== id);
      saveProductsList(updated);
      triggerToast("Platform removed.");
    }
  };

  const handleToggleProductStatus = (id: string | number) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, status: p.status === "active" ? ("draft" as const) : ("active" as const) } : p
    );
    saveProductsList(updated);
    triggerToast("Platform publication status toggled.");
  };

  // ===================== 3. REVIEWS HANDLERS =====================
  const saveReviewsList = (updated: ReviewItem[]) => {
    setReviews(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
    }
    fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    }).catch(() => {});
  };

  const handleOpenAddReview = () => {
    setEditingReview(null);
    setReviewForm({
      client_name: "",
      designation: "",
      company_name: "",
      company_logo_text: "",
      review: "",
      rating: 5,
      status: "active",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      created_at: new Date().toISOString(),
    });
    setShowReviewModal(true);
  };

  const handleOpenEditReview = (rev: ReviewItem) => {
    setEditingReview(rev);
    setReviewForm({
      client_name: rev.client_name,
      designation: rev.designation,
      company_name: rev.company_name,
      company_logo_text: rev.company_logo_text,
      review: rev.review,
      rating: rev.rating,
      status: rev.status,
      avatar: rev.avatar,
      created_at: rev.created_at || new Date().toISOString(),
    });
    setShowReviewModal(true);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.client_name || !reviewForm.company_name || !reviewForm.review) {
      alert("Please fill in client name, company name, and review text.");
      return;
    }

    if (editingReview) {
      const updated = reviews.map((r) =>
        r.id === editingReview.id ? { ...reviewForm, id: editingReview.id } : r
      );
      saveReviewsList(updated);
      triggerToast("Customer review updated on live homepage!");
    } else {
      const newRev: ReviewItem = { ...reviewForm, id: Date.now() };
      saveReviewsList([newRev, ...reviews]);
      triggerToast("New customer testimonial published!");
    }
    setShowReviewModal(false);
  };

  const handleDeleteReview = (id: number) => {
    if (confirm("Delete this customer testimonial?")) {
      const updated = reviews.filter((r) => r.id !== id);
      saveReviewsList(updated);
      triggerToast("Review removed.");
    }
  };

  const handleToggleReviewStatus = (id: number) => {
    const updated = reviews.map((r) =>
      r.id === id ? { ...r, status: r.status === "active" ? ("draft" as const) : ("active" as const) } : r
    );
    saveReviewsList(updated);
    triggerToast("Review visibility updated.");
  };

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const matchesSearch =
        r.client_name.toLowerCase().includes(reviewSearch.toLowerCase()) ||
        r.company_name.toLowerCase().includes(reviewSearch.toLowerCase()) ||
        r.review.toLowerCase().includes(reviewSearch.toLowerCase());
      const matchesFilter =
        reviewFilter === "all" ? true : r.status === reviewFilter;
      return matchesSearch && matchesFilter;
    });
  }, [reviews, reviewSearch, reviewFilter]);

  // ===================== 4. INDUSTRIES HANDLERS =====================
  const saveIndustriesList = (updated: DynamicIndustry[]) => {
    setIndustries(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.INDUSTRIES, JSON.stringify(updated));
    }
    fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "industries", data: updated }),
    }).catch(() => {});
  };

  const handleOpenAddIndustry = () => {
    setEditingIndustry(null);
    setIndustryModalTab("basic");
    setIndustryForm({
      slug: `vertical-${Date.now().toString().slice(-4)}`,
      sortOrder: industries.length + 1,
      title: "",
      shortTitle: "",
      badge: "Industry Focus",
      heroHeadline: "",
      heroSubheadline: "",
      targetAudience: "",
      challenges: [
        { problem: "", solution: "" },
      ],
      features: [
        { title: "", desc: "" },
      ],
      faqs: [
        { q: "", a: "" },
      ],
      relatedProducts: [products[0]?.slug || "manufacturing-erp"],
      stats: [
        { value: "75%", label: "Operational Speed" },
        { value: "3.5x", label: "ROI Multiple" },
        { value: "100%", label: "GST & Audit Ready" },
      ],
      status: "active",
    });
    setShowIndustryModal(true);
  };

  const handleOpenEditIndustry = (ind: DynamicIndustry) => {
    setEditingIndustry(ind);
    setIndustryModalTab("basic");
    setIndustryForm({
      ...ind,
      shortTitle: ind.shortTitle || ind.title,
      heroSubheadline: ind.heroSubheadline || "",
      targetAudience: ind.targetAudience || "",
      challenges: ind.challenges || [],
      features: ind.features || [],
      faqs: ind.faqs || [],
      relatedProducts: ind.relatedProducts?.length ? ind.relatedProducts : [products[0]?.slug || "manufacturing-erp"],
      stats: ind.stats?.length ? ind.stats : [{ value: "75%", label: "Operational Speed" }],
    });
    setShowIndustryModal(true);
  };

  const handleSaveIndustry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!industryForm.title || !industryForm.heroHeadline) {
      alert("Please provide title and headline.");
      return;
    }

    const cleanedIndustry: DynamicIndustry = {
      ...industryForm,
      challenges: (industryForm.challenges || []).filter((c) => c.problem.trim() && c.solution.trim()),
      features: (industryForm.features || []).filter((f) => f.title.trim()),
      faqs: (industryForm.faqs || []).filter((f) => f.q.trim() && f.a.trim()),
    };

    if (editingIndustry) {
      const updated = industries.map((ind) =>
        ind.slug === editingIndustry.slug ? cleanedIndustry : ind
      );
      saveIndustriesList(updated);
      triggerToast("Industry vertical updated & synced live!");
    } else {
      saveIndustriesList([...industries, cleanedIndustry]);
      triggerToast("New Industry vertical published!");
    }
    setShowIndustryModal(false);
  };

  const handleDeleteIndustry = (slug: string) => {
    if (confirm("Delete this industry solution?")) {
      const updated = industries.filter((ind) => ind.slug !== slug);
      saveIndustriesList(updated);
      triggerToast("Industry vertical removed.");
    }
  };

  const handleToggleIndustryStatus = (slug: string) => {
    const updated = industries.map((ind) =>
      ind.slug === slug
        ? { ...ind, status: ind.status === "active" ? ("draft" as const) : ("active" as const) }
        : ind
    );
    saveIndustriesList(updated);
    triggerToast("Industry status toggled.");
  };

  // ===================== 5. LEADS HANDLERS =====================
  const handleUpdateLeadStatus = (id: number, status: LeadItem["status"]) => {
    const updated = leads.map((l) => (l.id === id ? { ...l, status } : l));
    setLeads(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));
    }
    triggerToast(`Lead status updated to ${status}`);
  };

  const handleDeleteLead = (id: number) => {
    if (confirm("Delete this inquiry record?")) {
      const updated = leads.filter((l) => l.id !== id);
      setLeads(updated);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));
      }
      triggerToast("Inquiry deleted.");
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      const matchesSearch =
        l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
        l.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
        l.company_name.toLowerCase().includes(leadSearch.toLowerCase()) ||
        l.phone.toLowerCase().includes(leadSearch.toLowerCase());
      const matchesFilter = leadFilter === "all" ? true : l.status === leadFilter;
      return matchesSearch && matchesFilter;
    });
  }, [leads, leadSearch, leadFilter]);

  // ===================== 6. SETTINGS HANDLERS =====================
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload-logo", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json?.success && json.url) {
        const updated = { ...siteSettings, logo_url: json.url };
        setSiteSettings(updated);
        triggerToast("Logo uploaded! Click 'Save & Apply Site-Wide' to publish.");
      } else {
        triggerToast(json?.message || "Failed to upload logo.");
      }
    } catch {
      triggerToast("Error uploading logo image.");
    } finally {
      setLogoUploading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    const normalized: SiteSettings = {
      ...INITIAL_SETTINGS,
      ...siteSettings,
      brand_name:
        siteSettings.brand_name?.trim() ||
        siteSettings.company_name?.trim().split(/\s+/)[0] ||
        "Flowzen",
      short_code:
        siteSettings.short_code?.trim().toUpperCase() ||
        (siteSettings.brand_name || siteSettings.company_name || "FLZ").slice(0, 3).toUpperCase(),
    };
    setSiteSettings(normalized);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(normalized));
      window.dispatchEvent(new Event("flowzen:settings-updated"));
    }
    try {
      await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "settings", data: normalized }),
      });
      router.refresh();
      triggerToast("Global brand name, logo, phones & emails saved across entire site!");
    } catch {
      triggerToast("Saved locally; server sync failed.");
    } finally {
      setSavingSettings(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EDF1F7]">
        <div className="p-8 rounded-3xl bg-[#EDF1F7] shadow-[12px_12px_24px_#c8cfdb,-12px_-12px_24px_#ffffff] text-center max-w-sm">
          <div className="w-12 h-12 rounded-full border-3 border-[#0FD4C0] border-t-transparent animate-spin mx-auto mb-4" />
          <h2 className="text-sm font-bold text-slate-800">Verifying Admin Session...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex text-slate-800 select-none">
      {/* Toast Notification */}
      {saveSuccessMessage && (
        <div className="fixed top-5 right-5 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700 text-xs font-bold flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#0FD4C0]" />
          <span>{saveSuccessMessage}</span>
        </div>
      )}

      {/* 1. CLEAN SIDEBAR: Only real, dynamic frontend modules */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } transition-all duration-300 bg-white border-r border-slate-200/80 flex flex-col shrink-0 min-h-screen sticky top-0 z-40`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#0FD4C0] flex items-center justify-center font-black text-slate-950 text-sm shadow-xs">
              FL
            </div>
            {sidebarOpen && (
              <span className="font-black text-base text-slate-900 tracking-tight">
                FLOWZEN ADMIN
              </span>
            )}
          </Link>
        </div>

        {/* Focused Navigation List */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto text-xs font-semibold">
          {/* Dashboard */}
          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0 text-[#0FD4C0]" />
            {sidebarOpen && <span>Dashboard Overview</span>}
          </button>

          {/* Hero Section */}
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "hero"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0 text-[#0FD4C0]" />
            {sidebarOpen && <span>Hero Section</span>}
          </button>

          {/* Products / Smart Scroll Row */}
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "products"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4 shrink-0 text-slate-500" />
              {sidebarOpen && <span>Platforms &amp; Scroll Row</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                {products.length}
              </span>
            )}
          </button>

          {/* Customer Reviews */}
          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "reviews"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <Star className="w-4 h-4 shrink-0 text-amber-500 fill-amber-500" />
              {sidebarOpen && <span>Testimonials / Reviews</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0FD4C0] text-slate-950">
                {reviews.length}
              </span>
            )}
          </button>

          {/* Industry Verticals */}
          <button
            type="button"
            onClick={() => setActiveTab("industries")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "industries"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 shrink-0 text-slate-500" />
              {sidebarOpen && <span>Industry Solutions</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                {industries.length}
              </span>
            )}
          </button>

          {/* Location SEO URLs */}
          <button
            type="button"
            onClick={() => setActiveTab("seo-pages")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "seo-pages"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 shrink-0 text-emerald-600" />
              {sidebarOpen && <span>Location SEO URLs</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                {GENERATED_LOCATION_SEO_PAGES.length + customSeoPages.length}
              </span>
            )}
          </button>

          {/* Enquiries / Leads */}
          <button
            type="button"
            onClick={() => setActiveTab("enquiries")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "enquiries"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 shrink-0 text-rose-500" />
              {sidebarOpen && <span>Demo Enquiries</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                {leads.length}
              </span>
            )}
          </button>

          {/* Blog CMS & SEO */}
          <button
            type="button"
            onClick={() => setActiveTab("blog")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "blog"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 shrink-0 text-indigo-500" />
              {sidebarOpen && <span>Blog CMS &amp; SEO</span>}
            </div>
            {sidebarOpen && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500 text-white">
                {blogs.length}
              </span>
            )}
          </button>

          {/* Enterprise SEO, AEO & GEO Suite */}
          <button
            type="button"
            onClick={() => setActiveTab("seo-suite")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "seo-suite"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-4 h-4 shrink-0 text-[#089e8f]" />
              {sidebarOpen && <span>SEO / AEO / GEO Suite</span>}
            </div>
          </button>

          {/* Site Settings */}
          <button
            type="button"
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "settings"
                ? "bg-[#0FD4C0]/15 text-[#0baaa0] font-bold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <SettingsIcon className="w-4 h-4 shrink-0 text-slate-500" />
            {sidebarOpen && <span>Site Settings &amp; Theme</span>}
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-100 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <ExternalLink className="w-4 h-4 shrink-0 text-[#0FD4C0]" />
            {sidebarOpen && <span>View Live Website</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* 2. MAIN ADMIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-base font-bold text-slate-900 capitalize">
              {activeTab === "dashboard"
                ? "Dashboard Overview"
                : activeTab === "hero"
                ? "Hero Section & Video Manager"
                : activeTab === "products"
                ? "Platforms & Smart Scroll Row"
                : activeTab === "reviews"
                ? "Customer Reviews & Testimonials"
                : activeTab === "industries"
                ? "Industry Verticals & Solutions"
                : activeTab === "seo-pages"
                ? "Multi-Location Programmatic SEO URLs"
                : activeTab === "seo-suite"
                ? "Enterprise SEO, AEO, GEO & Audit Suite"
                : activeTab === "enquiries"
                ? "Live Inquiries & Pipeline"
                : activeTab === "blog"
                ? "Blog Articles & SEO Management"
                : "Site Settings & Branding"}
            </h2>
          </div>

          <div className="flex items-center gap-3 relative">
            {/* Quick Action Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setQuickMenuOpen(!quickMenuOpen)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#5542F6] hover:bg-[#4634e5] flex items-center gap-1.5 shadow-sm cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>+ Add Content</span>
              </button>
              {quickMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMenuOpen(false);
                      handleOpenAddProduct();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Package className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Add New Platform</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMenuOpen(false);
                      handleOpenAddReview();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    <span>Add Customer Review</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMenuOpen(false);
                      handleOpenAddIndustry();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Building2 className="w-3.5 h-3.5 text-teal-500" />
                    <span>Add Industry Solution</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMenuOpen(false);
                      setActiveTab("blog");
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Create Blog Article</span>
                  </button>
                </div>
              )}
            </div>

            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
              AD
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="p-6 md:p-8 flex-1 overflow-y-auto">
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div
                  onClick={() => setActiveTab("enquiries")}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between cursor-pointer hover:border-rose-400 transition"
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      TOTAL INQUIRIES
                    </div>
                    <div className="text-2xl font-black text-rose-600 mt-1">
                      {leads.length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab("products")}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between cursor-pointer hover:border-indigo-400 transition"
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      PLATFORMS IN SCROLL ROW
                    </div>
                    <div className="text-2xl font-black text-indigo-600 mt-1">
                      {products.filter((p) => p.status === "active").length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Package className="w-5 h-5" />
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab("reviews")}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between cursor-pointer hover:border-amber-400 transition"
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      PUBLISHED REVIEWS
                    </div>
                    <div className="text-2xl font-black text-amber-500 mt-1">
                      {reviews.filter((r) => r.status === "active").length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                    <Star className="w-5 h-5 fill-amber-500" />
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab("industries")}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between cursor-pointer hover:border-teal-400 transition"
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      INDUSTRY VERTICALS
                    </div>
                    <div className="text-2xl font-black text-teal-600 mt-1">
                      {industries.length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Quick Jump Modules */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div
                  onClick={() => setActiveTab("hero")}
                  className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#0FD4C0] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5 text-[#0FD4C0]" />
                    <h3 className="text-sm font-bold text-slate-900">Hero Section</h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    Edit main headlines, subheadings, trust badges, and video background.
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab("products")}
                  className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-indigo-400 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Package className="w-5 h-5 text-indigo-500" />
                    <h3 className="text-sm font-bold text-slate-900">Smart Scroll Platforms</h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    Add or modify products displayed in the 1-row auto-scrolling ticker.
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab("reviews")}
                  className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-amber-400 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="w-5 h-5 text-amber-500" />
                    <h3 className="text-sm font-bold text-slate-900">Customer Testimonials</h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    Manage real customer quotes, client names, and company logo headers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HERO SECTION MANAGER */}
          {activeTab === "hero" && (
            <div className="max-w-4xl space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Hero Section &bull; Live Content Editor
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Updates the main homepage hero text, buttons, and trust highlights immediately.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveHero}
                    className="px-5 py-2.5 rounded-xl font-bold text-xs text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] cursor-pointer shadow-xs"
                  >
                    Save &amp; Publish Live
                  </button>
                </div>

                <form onSubmit={handleSaveHero} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Top Pill Badge Text
                    </label>
                    <input
                      type="text"
                      value={heroForm.badge}
                      onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Main Headline (Line 1 - Black Text)
                      </label>
                      <input
                        type="text"
                        value={heroForm.headline_line1}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, headline_line1: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Headline Line 2 (Highlighted Teal Text)
                      </label>
                      <input
                        type="text"
                        value={heroForm.headline_line2}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, headline_line2: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-[#0baaa0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subheadline Recessed Description
                    </label>
                    <textarea
                      rows={3}
                      value={heroForm.description}
                      onChange={(e) =>
                        setHeroForm({ ...heroForm, description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium resize-none leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Primary Button Text (Schedule Live Demo)
                      </label>
                      <input
                        type="text"
                        value={heroForm.cta_primary_text}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, cta_primary_text: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Secondary Button Text (Explore Flowzen)
                      </label>
                      <input
                        type="text"
                        value={heroForm.cta_secondary_text}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, cta_secondary_text: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hero Video URL
                    </label>
                    <input
                      type="text"
                      value={heroForm.video_url}
                      onChange={(e) =>
                        setHeroForm({ ...heroForm, video_url: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
                    />
                  </div>

                  {/* Trust Highlights */}
                  <div className="pt-4 border-t border-slate-100">
                    <label className="block text-xs font-bold text-slate-800 mb-3">
                      4 Trust Highlight Cards
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {heroForm.trust_items.map((item, idx) => (
                        <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const updated = [...heroForm.trust_items];
                              updated[idx].title = e.target.value;
                              setHeroForm({ ...heroForm, trust_items: updated });
                            }}
                            placeholder="Title"
                            className="w-full px-2 py-1 rounded-lg border border-slate-200 text-[11px] font-bold"
                          />
                          <input
                            type="text"
                            value={item.subtitle}
                            onChange={(e) => {
                              const updated = [...heroForm.trust_items];
                              updated[idx].subtitle = e.target.value;
                              setHeroForm({ ...heroForm, trust_items: updated });
                            }}
                            placeholder="Subtitle"
                            className="w-full px-2 py-1 rounded-lg border border-slate-200 text-[10px]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl font-bold text-xs text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] cursor-pointer shadow-xs"
                    >
                      Save &amp; Publish Hero Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCTS & SMART SCROLL ROW */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Platforms &amp; Pricing List ({products.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Controls both the Homepage platforms carousel and the live /pricing page cards dynamically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Platform to Row</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/75 text-[11px] font-bold text-slate-400 uppercase border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-5 w-16">ORDER</th>
                        <th className="py-3 px-5">PLATFORM NAME</th>
                        <th className="py-3 px-5">BADGE</th>
                        <th className="py-3 px-5">PRICE</th>
                        <th className="py-3 px-5">STATUS</th>
                        <th className="py-3 px-5 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[...products].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)).map((prod) => (
                        <tr key={prod.id} className="hover:bg-slate-50/50 transition">
                          <td className="py-3.5 px-5">
                            <input
                              type="number"
                              min={1}
                              max={99}
                              value={prod.sortOrder ?? 99}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 1;
                                const updated = products.map((p) =>
                                  p.id === prod.id ? { ...p, sortOrder: val } : p
                                );
                                saveProductsList(updated);
                              }}
                              className="w-14 px-2 py-1 rounded-lg border border-slate-200 text-xs text-center font-bold text-slate-700 focus:border-[#0FD4C0] outline-none"
                            />
                          </td>                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-900">{prod.name}</div>
                            <div className="text-[11px] text-slate-500 line-clamp-1">{prod.tagline}</div>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0FD4C0]/15 text-[#0baaa0]">
                              {prod.badge}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-bold text-slate-800">{prod.priceStarting}</td>
                          <td className="py-3.5 px-5">
                            <button
                              type="button"
                              onClick={() => handleToggleProductStatus(prod.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                                prod.status === "active"
                                  ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                              }`}
                            >
                              {prod.status === "active" ? "Active (In Row)" : "Draft (Hidden)"}
                            </button>
                          </td>
                          <td className="py-3.5 px-5 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditProduct(prod)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(prod.id)}
                              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TESTIMONIALS / REVIEWS */}
          {activeTab === "reviews" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 max-w-md">
                  <div className="relative w-full">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={reviewSearch}
                      onChange={(e) => setReviewSearch(e.target.value)}
                      placeholder="Search testimonials by name or company..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-white outline-none focus:border-[#0FD4C0]"
                    />
                  </div>
                  <select
                    value={reviewFilter}
                    onChange={(e) => setReviewFilter(e.target.value as any)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white outline-none"
                  >
                    <option value="all">All</option>
                    <option value="active">Active Only</option>
                    <option value="draft">Draft Only</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleOpenAddReview}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Customer Review</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/75 text-[11px] font-bold text-slate-400 uppercase border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-5">CLIENT &bull; COMPANY</th>
                        <th className="py-3 px-5">RATING</th>
                        <th className="py-3 px-5">QUOTE PREVIEW</th>
                        <th className="py-3 px-5">STATUS</th>
                        <th className="py-3 px-5 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredReviews.map((rev) => (
                        <tr key={rev.id} className="hover:bg-slate-50/50 transition">
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={rev.avatar}
                                alt={rev.client_name}
                                className="w-9 h-9 rounded-full object-cover border border-slate-200"
                              />
                              <div>
                                <div className="font-bold text-slate-900">{rev.client_name}</div>
                                <div className="text-[11px] text-slate-500">{rev.designation}</div>
                                <div className="text-[10px] font-bold text-[#0baaa0] uppercase mt-0.5">
                                  {rev.company_logo_text || rev.company_name}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-5 text-amber-400 font-bold">
                            {"★".repeat(rev.rating)}
                          </td>
                          <td className="py-4 px-5 max-w-md">
                            <p className="text-slate-600 line-clamp-2 leading-relaxed">
                              &ldquo;{rev.review}&rdquo;
                            </p>
                          </td>
                          <td className="py-4 px-5">
                            <button
                              type="button"
                              onClick={() => handleToggleReviewStatus(rev.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                                rev.status === "active"
                                  ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                              }`}
                            >
                              {rev.status === "active" ? "Active" : "Draft"}
                            </button>
                          </td>
                          <td className="py-4 px-5 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditReview(rev)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INDUSTRY SOLUTIONS */}
          {activeTab === "industries" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Industry Solutions ({industries.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Rendered in the &quot;Tailored for Critical Indian Business Sectors&quot; section.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddIndustry}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Industry Vertical</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/75 text-[11px] font-bold text-slate-400 uppercase border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-5 w-16">ORDER</th>
                        <th className="py-3 px-5">INDUSTRY</th>
                        <th className="py-3 px-5">BADGE</th>
                        <th className="py-3 px-5">HEADLINE</th>
                        <th className="py-3 px-5">STATUS</th>
                        <th className="py-3 px-5 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[...industries].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)).map((ind) => (
                        <tr key={ind.slug} className="hover:bg-slate-50/50 transition">
                          <td className="py-3.5 px-5">
                            <input
                              type="number"
                              min={1}
                              max={99}
                              value={ind.sortOrder ?? 99}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 1;
                                const updated = industries.map((item) =>
                                  item.slug === ind.slug ? { ...item, sortOrder: val } : item
                                );
                                saveIndustriesList(updated);
                              }}
                              className="w-14 px-2 py-1 rounded-lg border border-slate-200 text-xs text-center font-bold text-slate-700 focus:border-[#0FD4C0] outline-none"
                            />
                          </td>
                          <td className="py-3.5 px-5 font-bold text-slate-900">{ind.title}</td>
                          <td className="py-3.5 px-5">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0FD4C0]/15 text-[#0baaa0]">
                              {ind.badge}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-slate-600 max-w-sm line-clamp-1">
                            {ind.heroHeadline}
                          </td>
                          <td className="py-3.5 px-5">
                            <button
                              type="button"
                              onClick={() => handleToggleIndustryStatus(ind.slug)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                                ind.status === "active"
                                  ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                              }`}
                            >
                              {ind.status === "active" ? "Active" : "Draft"}
                            </button>
                          </td>
                          <td className="py-3.5 px-5 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditIndustry(ind)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteIndustry(ind.slug)}
                              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DEMO ENQUIRIES / LEADS */}
          {activeTab === "enquiries" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 max-w-md">
                  <div className="relative w-full">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      placeholder="Search inquiries by name, company, email, phone..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-white outline-none focus:border-[#0FD4C0]"
                    />
                  </div>
                  <select
                    value={leadFilter}
                    onChange={(e) => setLeadFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="demo_scheduled">Demo Scheduled</option>
                    <option value="contacted">Contacted</option>
                    <option value="won">Closed Won</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>

                <div className="text-xs font-bold text-slate-500">
                  Total Leads: <span className="text-rose-500 font-black">{leads.length}</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/75 text-[11px] font-bold text-slate-400 uppercase border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-5">PROSPECT</th>
                        <th className="py-3 px-5">COMPANY &amp; SECTOR</th>
                        <th className="py-3 px-5">REQUIREMENT</th>
                        <th className="py-3 px-5">STATUS</th>
                        <th className="py-3 px-5 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-50/50 transition">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-900">{lead.name}</div>
                            <div className="text-[11px] text-slate-500">{lead.phone}</div>
                            <div className="text-[10px] text-slate-400">{lead.email}</div>
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-800">{lead.company_name}</div>
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-slate-100 text-slate-600">
                              {lead.industry}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 max-w-sm">
                            <p className="text-slate-600 line-clamp-2">{lead.message}</p>
                          </td>
                          <td className="py-3.5 px-5">
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                handleUpdateLeadStatus(lead.id, e.target.value as any)
                              }
                              className="px-2.5 py-1 rounded-lg text-[10px] font-bold border border-slate-200 bg-white outline-none cursor-pointer"
                            >
                              <option value="new">New Lead</option>
                              <option value="demo_scheduled">Demo Scheduled</option>
                              <option value="contacted">Contacted</option>
                              <option value="won">Closed Won</option>
                              <option value="lost">Lost</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SITE SETTINGS & THEME (Image 4 Neumorphic Settings Layout) */}
          {activeTab === "settings" && (
            <div className="bg-[#EDF1F7] p-6 sm:p-8 rounded-[36px] shadow-[16px_16px_32px_#c8cfdb,-16px_-16px_32px_#ffffff] text-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-black tracking-wider text-slate-800">
                    SETTINGS &amp; GLOBAL WHITE-LABEL BRANDING
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Change brand name, company name, logo, all phone numbers &amp; emails — updates Header, Footer, 100+ Blogs, Products, Pricing, SEO Meta &amp; Forms globally.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#EDF1F7] shadow-[6px_6px_12px_#c8cfdb,-6px_-6px_12px_#ffffff] flex items-center justify-center text-slate-700">
                  <SettingsIcon className="w-6 h-6 stroke-[2]" />
                </div>
              </div>

              {/* Editable Global Brand, Logo & Contact Settings Form */}
              <form
                onSubmit={handleSaveSettings}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-black text-slate-900">
                      Global Brand Identity, Logo &amp; Contact Directory
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Changing Brand Name automatically updates &quot;Flowzen&quot; across all blogs, software pages, pricing, schemas &amp; metadata.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="px-5 py-2.5 rounded-2xl bg-[#0FD4C0] hover:bg-[#0bc2af] text-slate-950 font-black text-xs shadow-md transition cursor-pointer disabled:opacity-60 shrink-0"
                  >
                    {savingSettings ? "Applying Globally..." : "Save & Apply Site-Wide"}
                  </button>
                </div>

                {/* Logo Preview + Uploader */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-36 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-2 overflow-hidden shrink-0">
                      <img
                        src={siteSettings.logo_url || "/images/flowzen-logo.png"}
                        alt={siteSettings.brand_name || "Brand Logo"}
                        className="max-h-10 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-[#089e8f]" />
                        <span>Website Header &amp; Footer Logo</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Upload a transparent PNG/SVG/WebP (under 3 MB) or enter any image path/URL below.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{logoUploading ? "Uploading..." : "Upload New Logo"}</span>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.webp,.svg,image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setSiteSettings({ ...siteSettings, logo_url: "/images/flowzen-logo.png" })
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Reset Default
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Brand Short Name (e.g. Flowzen, NovaCRM) *
                    </label>
                    <input
                      type="text"
                      required
                      value={siteSettings.brand_name || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, brand_name: e.target.value })
                      }
                      placeholder="Flowzen"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Full Company / Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={siteSettings.company_name}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, company_name: e.target.value })
                      }
                      placeholder="Flowzen Technologies"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Badge Short Code (2-4 chars)
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      value={siteSettings.short_code || ""}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          short_code: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="FLZ"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 uppercase outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Logo Image URL / Path
                    </label>
                    <input
                      type="text"
                      value={siteSettings.logo_url || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, logo_url: e.target.value })
                      }
                      placeholder="/images/flowzen-logo.png"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Domain / Handle Display
                    </label>
                    <input
                      type="text"
                      value={siteSettings.domain_display || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, domain_display: e.target.value })
                      }
                      placeholder="flowzen.ai"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Primary Phone Number (All Call Buttons) *
                    </label>
                    <input
                      type="text"
                      required
                      value={siteSettings.phone}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, phone: e.target.value })
                      }
                      placeholder="+91 98210 12345"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      WhatsApp Number (All WhatsApp Links) *
                    </label>
                    <input
                      type="text"
                      required
                      value={siteSettings.whatsapp}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, whatsapp: e.target.value })
                      }
                      placeholder="+91 98210 12345"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Secondary / Landline Phone
                    </label>
                    <input
                      type="text"
                      value={siteSettings.secondary_phone || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, secondary_phone: e.target.value })
                      }
                      placeholder="+91 120 4567890"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Support Email (Primary) *
                    </label>
                    <input
                      type="email"
                      required
                      value={siteSettings.email}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, email: e.target.value })
                      }
                      placeholder="support@flowzen.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Sales Inquiry Email
                    </label>
                    <input
                      type="email"
                      value={siteSettings.sales_email || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, sales_email: e.target.value })
                      }
                      placeholder="sales@flowzen.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Twitter / X Handle
                    </label>
                    <input
                      type="text"
                      value={siteSettings.twitter_handle || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, twitter_handle: e.target.value })
                      }
                      placeholder="@flowzencrm"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Headquarters Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={siteSettings.address}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, address: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Business Support Hours
                    </label>
                    <input
                      type="text"
                      value={siteSettings.hours}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, hours: e.target.value })
                      }
                      placeholder="Mon - Sat, 9:30 AM to 6:30 PM IST"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Brand Tagline / SEO Summary
                    </label>
                    <input
                      type="text"
                      value={siteSettings.tagline}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, tagline: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-[#0FD4C0]"
                    />
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* TAB 8: BLOG CMS & SEO SUITE */}
          {activeTab === "blog" && (
            <AdminBlogTab
              blogs={blogs}
              onSaveBlogs={(updated) => {
                setBlogs(updated);
              }}
              triggerToast={triggerToast}
            />
          )}

          {/* TAB 8B: ENTERPRISE SEO, AEO, GEO & AUDIT SUITE */}
          {activeTab === "seo-suite" && (
            <AdminSeoSuiteTab triggerToast={triggerToast} />
          )}

          {/* TAB 9: PROGRAMMATIC LOCATION SEO URLS */}
          {activeTab === "seo-pages" && (
            <AdminLocationSeoTab
              customPages={customSeoPages}
              onSaveCustomPages={(updated) => {
                setCustomSeoPages(updated);
                if (typeof window !== "undefined") {
                  localStorage.setItem(STORAGE_KEYS.SEO_PAGES, JSON.stringify(updated));
                }
                fetch("/api/content", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ type: "seoPages", data: updated }),
                }).catch(() => {});
              }}
              triggerToast={triggerToast}
            />
          )}
        </main>
      </div>

      {/* MODAL 1: ADD / EDIT PRODUCT PLATFORM (Full Dynamic Content + SEO + Features + Sort Order) */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowProductModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-slate-900 mb-1">
              {editingProduct ? `Edit Product: ${editingProduct.name}` : "Add New Product Platform"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Dynamically controls Smart Scroll order, Features, Modules, Why Choose, SEO Metadata &amp; FAQs on the live site.
            </p>

            {/* Modal Sub-Tabs */}
            <div className="flex flex-wrap gap-2 mb-5 pb-3 border-b border-slate-100">
              {[
                { id: "basic" as const, label: "Basic & Sort Order" },
                { id: "features" as const, label: `Features (${productForm.features.filter(Boolean).length}) & Modules (${(productForm.modules || []).length})` },
                { id: "why" as const, label: `Why Choose (${(productForm.whyChoose || []).length}) & Metrics` },
                { id: "seo" as const, label: `SEO Meta & FAQs (${(productForm.faqs || []).length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setProductModalTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    productModalTab === t.id
                      ? "bg-[#0FD4C0] text-slate-950 shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              {productModalTab === "basic" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Platform Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        placeholder="e.g. Flowzen Manufacturing ERP"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        URL Slug *
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.slug}
                        onChange={(e) => setProductForm({ ...productForm, slug: e.target.value })}
                        placeholder="e.g. manufacturing-erp"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Sort Order
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={productForm.sortOrder ?? 99}
                        onChange={(e) => setProductForm({ ...productForm, sortOrder: parseInt(e.target.value) || 1 })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Status
                      </label>
                      <select
                        value={productForm.status}
                        onChange={(e) => setProductForm({ ...productForm, status: e.target.value as "active" | "draft" })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white outline-none focus:border-[#0FD4C0]"
                      >
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Hero Accent Color
                      </label>
                      <input
                        type="text"
                        value={productForm.heroColor || "#0FD4C0"}
                        onChange={(e) => setProductForm({ ...productForm, heroColor: e.target.value })}
                        placeholder="#0284c7"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Category
                      </label>
                      <input
                        type="text"
                        value={productForm.category || ""}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        placeholder="ERP Software"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Industry Badge Pill *
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.badge}
                        onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                        placeholder="e.g. Smart Factory Automation"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Starting Price (Home &amp; /pricing) *
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.priceStarting}
                        onChange={(e) => setProductForm({ ...productForm, priceStarting: e.target.value, priceMonthly: e.target.value })}
                        placeholder="e.g. ₹24,999/month"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tagline *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.tagline}
                      onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hero Short Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Long SEO Description (CKEditor — Unlimited Rich Content)
                    </label>
                    <RichTextEditor
                      key={`prod-long-${editingProduct?.slug ?? productForm.slug ?? "new"}`}
                      value={productForm.longDescription || ""}
                      onChange={(html) => setProductForm({ ...productForm, longDescription: html })}
                      placeholder="Write unlimited 500–5,000+ word structured product guides, tables, images & comparisons..."
                      minHeightClass="min-h-[220px]"
                    />
                  </div>
                </>
              )}

              {productModalTab === "features" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Core Product Features (Rendered on Product &amp; Listing Cards)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            features: [...productForm.features, ""],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add Feature
                      </button>
                    </div>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {productForm.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={feat}
                            onChange={(e) => {
                              const updated = [...productForm.features];
                              updated[idx] = e.target.value;
                              setProductForm({ ...productForm, features: updated });
                            }}
                            placeholder={`Feature #${idx + 1}`}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = productForm.features.filter((_, i) => i !== idx);
                              setProductForm({ ...productForm, features: updated });
                            }}
                            className="p-2 rounded-lg text-rose-500 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Core Feature Modules
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            modules: [
                              ...(productForm.modules || []),
                              {
                                id: `mod-${Date.now().toString().slice(-4)}`,
                                title: "",
                                badge: "NEW MODULE",
                                desc: "",
                                points: ["Automated workflow", "WhatsApp notifications"],
                                color: "from-cyan-500/20 to-blue-500/20",
                              },
                            ],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add Module
                      </button>
                    </div>
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                      {(productForm.modules || []).map((mod, mIdx) => (
                        <div key={mIdx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={mod.title}
                              onChange={(e) => {
                                const updated = [...(productForm.modules || [])];
                                updated[mIdx] = { ...mod, title: e.target.value };
                                setProductForm({ ...productForm, modules: updated });
                              }}
                              placeholder="Module Title"
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                            />
                            <input
                              type="text"
                              value={mod.badge}
                              onChange={(e) => {
                                const updated = [...(productForm.modules || [])];
                                updated[mIdx] = { ...mod, badge: e.target.value };
                                setProductForm({ ...productForm, modules: updated });
                              }}
                              placeholder="BADGE"
                              className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] font-mono"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (productForm.modules || []).filter((_, i) => i !== mIdx);
                                setProductForm({ ...productForm, modules: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={mod.desc}
                            onChange={(e) => {
                              const updated = [...(productForm.modules || [])];
                              updated[mIdx] = { ...mod, desc: e.target.value };
                              setProductForm({ ...productForm, modules: updated });
                            }}
                            placeholder="Module description..."
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs resize-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {productModalTab === "why" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Why Choose Us Pillars
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            whyChoose: [
                              ...(productForm.whyChoose || []),
                              { title: "", desc: "", icon: "ShieldCheck" },
                            ],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add Reason
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                      {(productForm.whyChoose || []).map((wc, wIdx) => (
                        <div key={wIdx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={wc.title}
                              onChange={(e) => {
                                const updated = [...(productForm.whyChoose || [])];
                                updated[wIdx] = { ...wc, title: e.target.value };
                                setProductForm({ ...productForm, whyChoose: updated });
                              }}
                              placeholder="Reason Title"
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                            />
                            <input
                              type="text"
                              value={wc.icon}
                              onChange={(e) => {
                                const updated = [...(productForm.whyChoose || [])];
                                updated[wIdx] = { ...wc, icon: e.target.value };
                                setProductForm({ ...productForm, whyChoose: updated });
                              }}
                              placeholder="Icon (Zap, ShieldCheck...)"
                              className="w-36 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (productForm.whyChoose || []).filter((_, i) => i !== wIdx);
                                setProductForm({ ...productForm, whyChoose: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <input
                            type="text"
                            value={wc.desc}
                            onChange={(e) => {
                              const updated = [...(productForm.whyChoose || [])];
                              updated[wIdx] = { ...wc, desc: e.target.value };
                              setProductForm({ ...productForm, whyChoose: updated });
                            }}
                            placeholder="Description..."
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Hero Key Metrics (Top 3 Stats)
                    </label>
                    <div className="space-y-2">
                      {productForm.metrics.map((m, idx) => (
                        <div key={idx} className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={m.value}
                            onChange={(e) => {
                              const updated = [...productForm.metrics];
                              updated[idx] = { ...m, value: e.target.value };
                              setProductForm({ ...productForm, metrics: updated });
                            }}
                            placeholder="e.g. 99.4%"
                            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={m.label}
                            onChange={(e) => {
                              const updated = [...productForm.metrics];
                              updated[idx] = { ...m, label: e.target.value };
                              setProductForm({ ...productForm, metrics: updated });
                            }}
                            placeholder="Label"
                            className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {productModalTab === "seo" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      SEO Meta Title (&lt;title&gt;)
                    </label>
                    <input
                      type="text"
                      value={productForm.seoTitle || ""}
                      onChange={(e) => setProductForm({ ...productForm, seoTitle: e.target.value })}
                      placeholder="e.g. Manufacturing ERP Software India | BOM & GST | Flowzen"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      SEO Meta Description (150-160 chars)
                    </label>
                    <textarea
                      rows={2}
                      value={productForm.seoDescription || ""}
                      onChange={(e) => setProductForm({ ...productForm, seoDescription: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0] resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      SEO Keywords (comma separated)
                    </label>
                    <input
                      type="text"
                      value={(productForm.seoKeywords || []).join(", ")}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          seoKeywords: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="Manufacturing ERP India, BOM Software, GST E-Invoice"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Target Audience (comma sep)
                      </label>
                      <input
                        type="text"
                        value={(productForm.targetAudience || []).join(", ")}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            targetAudience: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Industries Served (comma sep)
                      </label>
                      <input
                        type="text"
                        value={(productForm.industries || []).join(", ")}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            industries: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Integrations (comma sep)
                      </label>
                      <input
                        type="text"
                        value={(productForm.integrations || []).join(", ")}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            integrations: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        SEO FAQs (Schema Markup)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            faqs: [...(productForm.faqs || []), { q: "", a: "" }],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add FAQ
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {(productForm.faqs || []).map((faq, fIdx) => (
                        <div key={fIdx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={faq.q}
                              onChange={(e) => {
                                const updated = [...(productForm.faqs || [])];
                                updated[fIdx] = { ...faq, q: e.target.value };
                                setProductForm({ ...productForm, faqs: updated });
                              }}
                              placeholder="Question..."
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (productForm.faqs || []).filter((_, i) => i !== fIdx);
                                setProductForm({ ...productForm, faqs: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={faq.a}
                            onChange={(e) => {
                              const updated = [...(productForm.faqs || [])];
                              updated[fIdx] = { ...faq, a: e.target.value };
                              setProductForm({ ...productForm, faqs: updated });
                            }}
                            placeholder="Detailed answer..."
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs resize-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] cursor-pointer"
                >
                  {editingProduct ? "Save & Sync Live Page" : "Publish Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD / EDIT CUSTOMER REVIEW */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowReviewModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-slate-900 mb-1">
              {editingReview ? "Edit Customer Review" : "Create New Customer Review"}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Reflects immediately on the live website testimonial cards.
            </p>

            <form onSubmit={handleSaveReview} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Client Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.client_name}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, client_name: e.target.value })
                    }
                    placeholder="e.g. Thomas John"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Designation / Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.designation}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, designation: e.target.value })
                    }
                    placeholder="e.g. Managing Director"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.company_name}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, company_name: e.target.value })
                    }
                    placeholder="e.g. Agappe Plastics Ltd"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company Header Logo Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.company_logo_text}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        company_logo_text: e.target.value,
                      })
                    }
                    placeholder="e.g. AGAPPE"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold uppercase outline-none focus:border-[#0FD4C0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Rating (Stars)
                  </label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={reviewForm.status}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        status: e.target.value as "active" | "draft",
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white outline-none"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Avatar Image URL
                </label>
                <input
                  type="url"
                  value={reviewForm.avatar}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, avatar: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono outline-none focus:border-[#0FD4C0]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Customer Testimonial Text *
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewForm.review}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, review: e.target.value })
                  }
                  placeholder="Explain CRM/ERP benefits experienced..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] cursor-pointer"
                >
                  {editingReview ? "Update Review" : "Publish Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD / EDIT INDUSTRY VERTICAL (3-Tab Full Dynamic Editor) */}
      {showIndustryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowIndustryModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-slate-900 mb-1">
              {editingIndustry ? `Edit Industry: ${editingIndustry.title}` : "Add Industry Solution"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Controls the Homepage Sector Cards + the full `/industries/[slug]` landing page (Hero, Bottlenecks, Features, Stats, Linked Product &amp; FAQs).
            </p>

            {/* Modal Sub-Tabs */}
            <div className="flex flex-wrap gap-2 mb-5 pb-3 border-b border-slate-100">
              {[
                { id: "basic" as const, label: "Basic & Linked Product" },
                {
                  id: "challenges" as const,
                  label: `Bottlenecks (${(industryForm.challenges || []).length}) & Features (${(industryForm.features || []).length})`,
                },
                {
                  id: "metrics" as const,
                  label: `Stats (${industryForm.stats.length}) & FAQs (${(industryForm.faqs || []).length})`,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndustryModalTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    industryModalTab === t.id
                      ? "bg-[#0FD4C0] text-slate-950 shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSaveIndustry} className="space-y-4">
              {industryModalTab === "basic" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Industry Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={industryForm.title}
                        onChange={(e) => setIndustryForm({ ...industryForm, title: e.target.value })}
                        placeholder="e.g. Automotive & Ancillaries"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        URL Slug *
                      </label>
                      <input
                        type="text"
                        required
                        value={industryForm.slug}
                        onChange={(e) => setIndustryForm({ ...industryForm, slug: e.target.value })}
                        placeholder="e.g. manufacturing"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Short Title
                      </label>
                      <input
                        type="text"
                        value={industryForm.shortTitle || ""}
                        onChange={(e) => setIndustryForm({ ...industryForm, shortTitle: e.target.value })}
                        placeholder="e.g. Manufacturing"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Badge *
                      </label>
                      <input
                        type="text"
                        required
                        value={industryForm.badge}
                        onChange={(e) => setIndustryForm({ ...industryForm, badge: e.target.value })}
                        placeholder="e.g. Industrial AI"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Sort Order
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={industryForm.sortOrder ?? 99}
                        onChange={(e) =>
                          setIndustryForm({
                            ...industryForm,
                            sortOrder: parseInt(e.target.value) || 1,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Status
                      </label>
                      <select
                        value={industryForm.status}
                        onChange={(e) =>
                          setIndustryForm({
                            ...industryForm,
                            status: e.target.value as "active" | "draft",
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white outline-none"
                      >
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Primary Flagship Product (Supplies Modules, Animations &amp; Comparison to `/industries/[slug]`)
                    </label>
                    <select
                      value={industryForm.relatedProducts?.[0] || ""}
                      onChange={(e) => {
                        const rest = (industryForm.relatedProducts || []).slice(1);
                        setIndustryForm({
                          ...industryForm,
                          relatedProducts: [e.target.value, ...rest.filter((s) => s !== e.target.value)],
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white outline-none focus:border-[#0FD4C0]"
                    >
                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name} ({p.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hero Headline *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={industryForm.heroHeadline}
                      onChange={(e) =>
                        setIndustryForm({ ...industryForm, heroHeadline: e.target.value })
                      }
                      placeholder="e.g. AI-Powered ERP Engineered for Indian Manufacturers"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subheadline / Detailed Description
                    </label>
                    <textarea
                      rows={2}
                      value={industryForm.heroSubheadline || ""}
                      onChange={(e) =>
                        setIndustryForm({ ...industryForm, heroSubheadline: e.target.value })
                      }
                      placeholder="Eliminate production bottlenecks, reconcile raw material inventory..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={industryForm.targetAudience || ""}
                      onChange={(e) =>
                        setIndustryForm({ ...industryForm, targetAudience: e.target.value })
                      }
                      placeholder="Automotive Ancillaries, Plastics, Metal Fabrication..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#0FD4C0]"
                    />
                  </div>
                </>
              )}

              {industryModalTab === "challenges" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Operational Bottlenecks vs Flowzen Fix
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setIndustryForm({
                            ...industryForm,
                            challenges: [...(industryForm.challenges || []), { problem: "", solution: "" }],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add Bottleneck
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {(industryForm.challenges || []).map((ch, idx) => (
                        <div key={idx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={ch.problem}
                              onChange={(e) => {
                                const updated = [...(industryForm.challenges || [])];
                                updated[idx] = { ...ch, problem: e.target.value };
                                setIndustryForm({ ...industryForm, challenges: updated });
                              }}
                              placeholder="Problem / Bottleneck..."
                              className="flex-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-xs font-medium"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (industryForm.challenges || []).filter((_, i) => i !== idx);
                                setIndustryForm({ ...industryForm, challenges: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <input
                            type="text"
                            value={ch.solution}
                            onChange={(e) => {
                              const updated = [...(industryForm.challenges || [])];
                              updated[idx] = { ...ch, solution: e.target.value };
                              setIndustryForm({ ...industryForm, challenges: updated });
                            }}
                            placeholder="Flowzen Automation Fix..."
                            className="w-full px-3 py-1.5 rounded-lg border border-emerald-200 bg-white text-xs font-medium"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Industry-Specific Domain Features
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setIndustryForm({
                            ...industryForm,
                            features: [...(industryForm.features || []), { title: "", desc: "" }],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add Feature
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {(industryForm.features || []).map((feat, fIdx) => (
                        <div key={fIdx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={feat.title}
                              onChange={(e) => {
                                const updated = [...(industryForm.features || [])];
                                updated[fIdx] = { ...feat, title: e.target.value };
                                setIndustryForm({ ...industryForm, features: updated });
                              }}
                              placeholder="Feature Title"
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (industryForm.features || []).filter((_, i) => i !== fIdx);
                                setIndustryForm({ ...industryForm, features: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <input
                            type="text"
                            value={feat.desc}
                            onChange={(e) => {
                              const updated = [...(industryForm.features || [])];
                              updated[fIdx] = { ...feat, desc: e.target.value };
                              setIndustryForm({ ...industryForm, features: updated });
                            }}
                            placeholder="Feature Description..."
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {industryModalTab === "metrics" && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Hero Key Stats (3 Cards)
                    </label>
                    <div className="space-y-2">
                      {industryForm.stats.map((st, idx) => (
                        <div key={idx} className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={st.value}
                            onChange={(e) => {
                              const updated = [...industryForm.stats];
                              updated[idx] = { ...st, value: e.target.value };
                              setIndustryForm({ ...industryForm, stats: updated });
                            }}
                            placeholder="35%"
                            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={st.label}
                            onChange={(e) => {
                              const updated = [...industryForm.stats];
                              updated[idx] = { ...st, label: e.target.value };
                              setIndustryForm({ ...industryForm, stats: updated });
                            }}
                            placeholder="Label"
                            className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700">
                        Industry FAQs (SEO Schema)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setIndustryForm({
                            ...industryForm,
                            faqs: [...(industryForm.faqs || []), { q: "", a: "" }],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#0FD4C0]/20 text-[#0a8e82] text-[11px] font-bold cursor-pointer"
                      >
                        + Add FAQ
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {(industryForm.faqs || []).map((faq, fIdx) => (
                        <div key={fIdx} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={faq.q}
                              onChange={(e) => {
                                const updated = [...(industryForm.faqs || [])];
                                updated[fIdx] = { ...faq, q: e.target.value };
                                setIndustryForm({ ...industryForm, faqs: updated });
                              }}
                              placeholder="Question..."
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (industryForm.faqs || []).filter((_, i) => i !== fIdx);
                                setIndustryForm({ ...industryForm, faqs: updated });
                              }}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={faq.a}
                            onChange={(e) => {
                              const updated = [...(industryForm.faqs || [])];
                              updated[fIdx] = { ...faq, a: e.target.value };
                              setIndustryForm({ ...industryForm, faqs: updated });
                            }}
                            placeholder="Answer..."
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs resize-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowIndustryModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-[#0FD4C0] hover:bg-[#0dbfae] cursor-pointer"
                >
                  {editingIndustry ? "Update & Sync Live" : "Publish Industry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
