export interface ProductItem {
  slug: string;
  sortOrder: number;              // Admin panel sort order (1 = top)
  name: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;        // Extended SEO-rich description (500+ words)
  features: string[];
  modules: {                      // Detailed feature modules with icons
    id: string;
    title: string;
    badge: string;
    desc: string;
    points: string[];
    color: string;
  }[];
  metrics: { value: string; label: string }[];
  whyChoose: {                    // "Why Choose Flowzen" section
    title: string;
    desc: string;
    icon: string;                 // lucide icon name
  }[];
  comparisonTable: {              // Competitor comparison
    feature: string;
    flowzen: boolean;
    competitor: boolean;
    competitorLabel: string;
  }[];
  targetAudience: string[];       // Who is this for?
  industries: string[];           // Industries served
  integrations: string[];         // 3rd party integrations
  faqs: { q: string; a: string }[];
  category: string;
  priceStarting: string;
  priceMonthly: string;
  seoTitle: string;               // Custom <title> tag
  seoDescription: string;         // Meta description (160 chars)
  seoKeywords: string[];          // Meta keywords
  heroColor: string;              // Accent color for hero gradient
  status: "active" | "draft";
}

export interface IndustryItem {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline: string;
  challenges: { problem: string; solution: string }[];
  features: { title: string; desc: string }[];
  stats: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  targetAudience: string;
  relatedProducts: string[];
}

export interface AiLandingPage {
  slug: string;
  targetKeyword: string;
  title: string;
  metaDescription: string;
  category: string;
  industry: string;
  summary: string;
  keyBenefits: string[];
  coreCapabilities: { heading: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "manufacturing-erp",
    sortOrder: 1,
    status: "active",
    name: "Flowzen Manufacturing ERP",
    badge: "Smart Factory Automation",
    tagline: "End-to-End Production Planning, Inventory Control & Machine Automation",
    description: "Engineered specifically for mid-market and enterprise manufacturers in India. Automate Bill of Materials (BOM), real-time work-in-progress (WIP) tracking, job-work billing, and GST e-invoicing in one unified interface.",
    longDescription: "Flowzen Manufacturing ERP is India's most comprehensive production management software designed specifically for discrete manufacturers, process industries, and job-work units operating across Delhi NCR, Pune, Ahmedabad, Ludhiana, and Coimbatore. Unlike generic ERP systems that require expensive customizations, Flowzen arrives pre-configured for Indian manufacturing challenges: multi-stage BOM explosion, raw material reorder triggers, subcontractor challan tracking, quality inspection workflows, and direct GST e-Invoice generation from the dispatch desk.\n\nManufacturers using Flowzen report a 38% reduction in WIP inventory holding costs, a 99.4% on-time dispatch rate, and an average of 4.2x faster BOM processing compared to their previous systems. The platform unifies your purchase team, production planners, quality inspectors, and dispatch supervisors onto a single real-time dashboard — eliminating the communication delays that cause production stoppages and customer complaints.\n\nFlowzen supports Make-to-Order (MTO), Make-to-Stock (MTS), and Job-Work business models simultaneously. Its shop floor module tracks each work order through every machine center, records operator-wise productivity, and flags delays before they cascade into missed delivery deadlines. The vendor portal allows suppliers to self-upload delivery confirmations, reducing procurement cycle times by 60%.",
    features: [
      "Multi-Level Bill of Materials (BOM) & Routing",
      "Shop Floor Work Order & Batch Tracking",
      "Automated Raw Material Reorder & Vendor Portals",
      "Quality Inspection (QC/QA) Checkpoints",
      "GST E-Way Bill & E-Invoice Integration",
      "Preventive Machine Maintenance Scheduling",
      "Job-Work Challan Inward/Outward Reconciliation",
      "Finished Goods Dispatch & Logistics Coordination",
    ],
    modules: [
      { id: "bom", title: "BOM & Production Planning", badge: "SMART FACTORY CORE", desc: "Define multi-level bills of material with routing sequences, machine center assignments, and labor hour standards. Flowzen automatically explodes BOM requirements when production orders are raised.", points: ["Multi-level BOM with sub-assembly nesting", "Machine center capacity planning", "Labor hour costing & standard vs actual variance", "Batch & serial number traceability"], color: "from-cyan-500/20 to-blue-500/20" },
      { id: "shopfloor", title: "Shop Floor Execution", badge: "REAL-TIME WIP", desc: "Track every work order from raw material issue to finished goods. Supervisors get live dashboards showing which operators are working on what, and where delays are occurring.", points: ["Operator-wise production logging", "Machine utilization & downtime tracking", "Quality checkpoint inspections", "Rework & rejection management"], color: "from-teal-500/20 to-emerald-500/20" },
      { id: "inventory", title: "Inventory & Procurement", badge: "ZERO STOCKOUT", desc: "Automated reorder point triggers, three-way GRN matching, and vendor performance scoring eliminate stockouts and overstocking simultaneously.", points: ["Auto reorder point & safety stock", "Three-way PO-GRN-Invoice matching", "Vendor performance scoring", "Multi-warehouse stock transfers"], color: "from-indigo-500/20 to-purple-500/20" },
      { id: "dispatch", title: "Dispatch & GST Compliance", badge: "GST READY", desc: "Generate GST-compliant e-Invoices and E-Way Bills directly from the dispatch console. Customer delivery confirmations automated via WhatsApp with LR tracking links.", points: ["1-click GST e-Invoice generation", "E-Way Bill auto-filing", "LR number tracking with transporter", "Customer dispatch WhatsApp alerts"], color: "from-amber-500/20 to-orange-500/20" },
    ],
    metrics: [
      { value: "38%", label: "WIP Inventory Reduction" },
      { value: "99.4%", label: "On-Time Dispatch Rate" },
      { value: "4.2x", label: "Faster BOM Processing" },
    ],
    whyChoose: [
      { title: "India-First Compliance", desc: "Pre-wired for GST E-Invoice, E-Way Bill, and MCA audit trails. No third-party plugin required.", icon: "ShieldCheck" },
      { title: "Shop Floor to CFO Dashboard", desc: "Every machine center, operator, and work order feeds real-time data to your executive analytics.", icon: "BarChart3" },
      { title: "On-Premise or Cloud", desc: "Deploy on your own servers for complete data control, or use Flowzen's private cloud with 99.9% uptime SLA.", icon: "Server" },
      { title: "Barcode & RFID Integration", desc: "Connect USB/RS232 barcode scanners, RFID readers, and industrial weighing scales without custom middleware.", icon: "Scan" },
      { title: "2-Week Go-Live Guarantee", desc: "Our certified ERP engineers handle data migration, staff training, and go-live support in just 2 weeks.", icon: "Zap" },
      { title: "Tally Sync", desc: "Two-way accounting sync with Tally Prime ensures zero double-entry between ERP and accounts team.", icon: "RefreshCw" },
    ],
    comparisonTable: [
      { feature: "Multi-Level BOM", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
      { feature: "GST E-Invoice Direct Filing", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
      { feature: "Job-Work Challan Tracking", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
      { feature: "India-Specific Pricing", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
      { feature: "2-Week Implementation", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
      { feature: "WhatsApp Dispatch Alerts", flowzen: true, competitor: false, competitorLabel: "SAP B1" },
    ],
    targetAudience: ["Discrete Manufacturers", "Process Industries", "Automotive Ancillaries", "Pharmaceutical Units", "Textile Mills", "Metal Fabricators"],
    industries: ["Manufacturing", "Automotive", "Pharmaceuticals", "Textile", "Electronics", "Chemical"],
    integrations: ["Tally Prime", "GSTN Portal", "IndiaMART", "TradeIndia", "Zoho Books"],
    faqs: [
      { q: "Does Flowzen Manufacturing ERP support multi-stage job-work operations?", a: "Yes. Flowzen tracks inward/outward challans, subcontractor processing times, wastage reconciliation, and automatic contractor billing." },
      { q: "Can this ERP integrate with industrial barcode scanners and weighing scales?", a: "Yes, our on-premise connector easily integrates with RS232, USB scales, RFID scanners, and industrial barcode devices." },
      { q: "Is it compliant with Indian GST laws and audit trails?", a: "Flowzen is 100% compliant with Indian tax laws, generating real-time e-Invoices with QR codes, E-Way bills, and MCA audit trails." },
      { q: "How long does implementation take?", a: "With our standardized migration templates and dedicated engineering assistance, most factories go live within 2 to 3 weeks." },
      { q: "Can Flowzen handle both MTO and MTS production models?", a: "Yes, Flowzen supports Make-to-Order, Make-to-Stock, and Job-Work simultaneously within the same environment." },
      { q: "Does it sync with Tally accounting software?", a: "Yes, Flowzen provides two-way sync for customer ledgers, invoices, and payment receipts with Tally Prime." },
    ],
    category: "ERP Software",
    priceStarting: "₹24,999/month",
    priceMonthly: "₹24,999",
    seoTitle: "Manufacturing ERP Software India | BOM, WIP & GST E-Invoice | Flowzen",
    seoDescription: "India's leading manufacturing ERP for BOM management, shop floor tracking, GST e-invoicing & job-work. Trusted by 450+ factories. Book a free demo.",
    seoKeywords: ["Manufacturing ERP India", "BOM Software", "Shop Floor Management", "GST E-Invoice ERP", "Job Work ERP", "Factory Management Software", "ERP for manufacturers India"],
    heroColor: "#0284c7",
  },
  {
    slug: "healthcare-crm",
    sortOrder: 2,
    status: "active",
    name: "Flowzen Healthcare CRM",
    badge: "Clinical Workflow & Tele-Consult",
    tagline: "Patient Engagement, EHR Management & Automated Appointment Reminders",
    description: "A complete clinic, hospital, and diagnostic center management suite. Enhance patient retention with automated WhatsApp follow-ups, centralized OPD/IPD scheduling, and HIPAA/ABDM-ready digital health records.",
    longDescription: "Flowzen Healthcare CRM transforms how Indian clinics, hospitals, and diagnostic centers manage patient relationships and clinical workflows. Built with an understanding of the specific challenges faced by Indian healthcare providers — from multi-doctor OPD scheduling chaos to paper prescription losses and high patient no-show rates — Flowzen brings enterprise-grade clinical technology at a price point accessible to single-specialist clinics and multi-branch hospital chains alike.\n\nThe platform's patient engagement module reduces appointment no-shows by 62% through intelligent multi-touchpoint reminders: an automated WhatsApp message 24 hours before the appointment, an SMS 2 hours prior, and a voice call reminder 30 minutes before for critical follow-up appointments. Patients can confirm, reschedule, or cancel directly from their WhatsApp chat, with the system automatically reallocating cancelled slots to the waiting list.\n\nFlowzen's digital EHR module stores complete patient histories — chief complaints, examination findings, diagnoses, prescriptions, lab orders, and discharge summaries — in a searchable, cloud-synchronized format accessible across all clinic branches. Doctors access patient records in under 3 seconds and generate ICD-10-coded prescriptions using customizable templates, with drug interaction alerts preventing prescription errors.",
    features: [
      "Patient Appointment Scheduling with Multi-Doctor Calendars",
      "WhatsApp & SMS Automated Reminders to Reduce No-Shows",
      "Electronic Health Records (EHR) & Prescription Generator",
      "Diagnostic Lab Test Ordering & Digital Report Delivery",
      "Integrated Billing, TPA Insurance & OPD Token Display",
      "Patient Lifetime History & Medication Alerts",
      "Tele-Consultation Video Link Integration",
      "ABDM & AYUSHMAN BHARAT Compliance",
    ],
    modules: [
      { id: "opd", title: "OPD & Appointment Management", badge: "ZERO WAIT", desc: "Smart multi-doctor calendars with slot booking, walk-in token generation, and live queue display screens for waiting areas.", points: ["Multi-doctor slot booking calendar", "Walk-in token queue with TV display", "Patient self-booking portal", "Appointment confirmation WhatsApp bots"], color: "from-teal-500/20 to-emerald-500/20" },
      { id: "ehr", title: "Electronic Health Records", badge: "ABDM COMPLIANT", desc: "Complete digital patient records with ICD-10 diagnosis coding, drug libraries, prescription templates, and lifetime history tracking.", points: ["ICD-10 diagnosis coding", "Drug interaction alerts", "Digital prescription with QR", "Multi-branch record sync"], color: "from-blue-500/20 to-cyan-500/20" },
      { id: "lab", title: "Lab & Diagnostics", badge: "AUTO REPORTS", desc: "Lab test ordering, result entry, and automated delivery of digitally signed reports to patients via WhatsApp.", points: ["Lab test catalog management", "Analyzer equipment integration (HL7)", "Automated report delivery", "Report QR verification"], color: "from-purple-500/20 to-pink-500/20" },
      { id: "billing", title: "Billing & Insurance", badge: "CASHLESS READY", desc: "Fast OPD billing, TPA insurance claim processing, and package deal management for corporates and insurance panels.", points: ["One-click OPD invoicing", "TPA insurance claim tracking", "Corporate health package management", "GST medical billing compliant"], color: "from-amber-500/20 to-orange-500/20" },
    ],
    metrics: [
      { value: "62%", label: "Reduction in Patient No-Shows" },
      { value: "100%", label: "ABDM Digital Ready" },
      { value: "1.8 hrs", label: "Daily Admin Time Saved" },
    ],
    whyChoose: [
      { title: "ABDM & HIPAA Compliant", desc: "Fully aligned with India's Ayushman Bharat Digital Mission standards for patient data privacy.", icon: "ShieldCheck" },
      { title: "60% Fewer No-Shows", desc: "Multi-channel automated reminders via WhatsApp, SMS, and voice calls slash missed appointments.", icon: "CalendarCheck" },
      { title: "Drug Interaction Alerts", desc: "Real-time prescription safety checks against patient's current medication list prevent harmful combinations.", icon: "AlertTriangle" },
      { title: "Lab Equipment Integration", desc: "Direct HL7/ASTM protocol sync with Erba, Mindray, and Siemens analyzers for instant result upload.", icon: "Cpu" },
      { title: "Multi-Branch Sync", desc: "Patient records, appointment history, and reports are instantly accessible across all clinic locations.", icon: "Network" },
      { title: "Tele-Consultation Ready", desc: "Auto-generated video consultation links sent to patients for remote specialist appointments.", icon: "Video" },
    ],
    comparisonTable: [
      { feature: "ABDM Compliance", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
      { feature: "WhatsApp Appointment Reminders", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
      { feature: "Lab Equipment API Integration", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
      { feature: "Drug Interaction Alerts", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
      { feature: "India Pricing", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
      { feature: "Multi-Branch Single Dashboard", flowzen: true, competitor: false, competitorLabel: "Generic HIS" },
    ],
    targetAudience: ["Polyclinics", "Multi-Specialty Hospitals", "Diagnostic Centers", "Dental Clinics", "IVF Centers", "Ayurveda Clinics"],
    industries: ["Healthcare", "Hospitals", "Diagnostics", "Dental", "Ophthalmology", "Physiotherapy"],
    integrations: ["ABDM / ABHA", "WhatsApp Business API", "Razorpay", "Erba Analyzers", "Mindray Equipment"],
    faqs: [
      { q: "Can patients receive reports and prescriptions directly on WhatsApp?", a: "Yes, Flowzen sends verified WhatsApp messages with secure PDF report links as soon as doctors finalize prescriptions or lab tests." },
      { q: "Is patient health data encrypted and secure?", a: "All medical records are protected with AES-256 encryption at rest and in transit, complying with ISO 27001 and ABDM standards." },
      { q: "Does it support tele-consultation video calls?", a: "Yes, scheduled video consultation links are automatically sent to patients via WhatsApp and SMS with payment confirmation." },
      { q: "Can multiple doctors share the same system?", a: "Yes, each doctor has their own calendar, prescription template, and patient queue while sharing the central patient database." },
      { q: "Is it suitable for small single-doctor clinics?", a: "Yes, Flowzen is modular and scales from a single-physician clinic to a 200-bed multi-specialty hospital." },
      { q: "How does the OPD token display system work?", a: "A TV-connected token display screen shows current token number, estimated wait time, and doctor availability, reducing reception staff load." },
    ],
    category: "Healthcare Software",
    priceStarting: "₹14,999/month",
    priceMonthly: "₹14,999",
    seoTitle: "Healthcare CRM & Hospital Management Software India | Flowzen",
    seoDescription: "Complete OPD management, EHR, lab integration & patient WhatsApp reminders. ABDM compliant. Reduce no-shows by 62%. Book a free demo today.",
    seoKeywords: ["Healthcare CRM India", "Hospital Management Software", "OPD Management System", "Patient Engagement Software", "EHR Software India", "Clinic Management System", "ABDM compliant software"],
    heroColor: "#0d9488",
  },
  {
    slug: "optical-crm",
    sortOrder: 3,
    status: "active",
    name: "Flowzen Eye & Optical CRM",
    badge: "Optical Retail & Clinic ERP",
    tagline: "Optometry Prescriptions, Frame Inventory Barcoding & Lens Lab Tracking",
    description: "Designed specifically for retail opticians, optical chains, and ophthalmology clinics. Track power prescriptions (SPH, CYL, AXIS), lens lab fitting jobs, frame barcodes, and recall customers for annual eye checkups.",
    longDescription: "Flowzen Eye & Optical CRM is the only software in India purpose-built for the unique workflows of optical retail stores, eyewear chains, and ophthalmology clinics. While generic retail POS systems fail to handle the complexity of optical prescriptions, lens lab coordination, and customer recall, Flowzen natively understands SPH/CYL/AXIS power cards, lens fitting job routing, and the annual reminder cycle that drives repeat business.\n\nOptical store owners using Flowzen report a 45% increase in repeat prescription walk-ins driven by automated WhatsApp anniversary reminders, zero lens lab job errors due to digitized job sheets, and 15-second average POS checkout times enabled by barcode frame scanning.\n\nThe platform manages your entire optical business ecosystem: from capturing a customer's eye examination power and linking it to frame selection and lens order, through tracking the lens fitting job at the external lab, to notifying the customer when spectacles are ready for pickup. Multi-store chains benefit from centralized inventory visibility, inter-branch stock transfers, and consolidated brand-wise sales analytics.",
    features: [
      "Specialized Optical RX Prescription Cards (Distance & Near)",
      "Lens Lab Job Sheet Tracking (Fitting, Coating, Edging)",
      "Barcode & QR Label Printing for Frames & Sunglasses",
      "Annual Power Re-Check WhatsApp Reminders",
      "Multi-Store Inventory Transfer & Stock Audits",
      "Fast POS Billing with Contact Lens Expiry Alerts",
      "Frame Brand & Model Catalog Management",
      "Ophthalmologist Consultation Module",
    ],
    modules: [
      { id: "prescription", title: "Optical Prescription Management", badge: "ZERO ERROR RX", desc: "Store complete eye power prescriptions with SPH, CYL, AXIS, ADD, PD, and NV values in standardized digital cards linked to customer profiles.", points: ["SPH/CYL/AXIS/ADD/PD digital cards", "Distance & near vision tracking", "Doctor-wise prescription history", "Prescription PDF via WhatsApp"], color: "from-blue-500/20 to-indigo-500/20" },
      { id: "lab", title: "Lens Lab Job Tracking", badge: "LAB COORDINATION", desc: "Create digitized lens job orders specifying lens brand, index, coating, and tinting requirements. Track job status from ordering to delivery.", points: ["Lens brand & index catalog", "Coating & tinting specs", "Job status: Ordered → Fitting → Ready", "Customer ready-to-collect WhatsApp alert"], color: "from-teal-500/20 to-cyan-500/20" },
      { id: "inventory", title: "Frame & Contact Lens Inventory", badge: "BARCODE BILLING", desc: "Barcode-tagged frame inventory with brand, model, color, and power range. Fast POS billing via barcode scan with contact lens expiry tracking.", points: ["Frame barcode/QR label printing", "Brand-model-color-power matrix", "Contact lens expiry date alerts", "Inter-branch stock transfers"], color: "from-amber-500/20 to-orange-500/20" },
      { id: "recall", title: "Customer Recall & Retention", badge: "REPEAT WALK-INS", desc: "Automated WhatsApp messages on prescription anniversaries reminding customers about annual eye checkups and offering upgrade discounts.", points: ["Annual power check reminder campaign", "Birthday & anniversary greetings", "Discount offer WhatsApp broadcasts", "Repeat customer loyalty tracking"], color: "from-rose-500/20 to-pink-500/20" },
    ],
    metrics: [
      { value: "45%", label: "Repeat Prescription Walk-ins" },
      { value: "0% Error", label: "In Lens Lab Job Handover" },
      { value: "15 Sec", label: "Average POS Checkout Time" },
    ],
    whyChoose: [
      { title: "Only Optical-Native Software", desc: "Built specifically for optical stores — not adapted from generic retail POS. Handles RX cards, lab jobs, and frame barcodes natively.", icon: "Eye" },
      { title: "Annual Recall Automation", desc: "Automated WhatsApp campaigns remind customers about annual eye tests and new frame collections on their prescription anniversary.", icon: "Bell" },
      { title: "Zero Lab Errors", desc: "Digitized job sheets eliminate verbal miscommunication between store and external lens labs, reducing costly remakes.", icon: "CheckCircle2" },
      { title: "15-Second Billing", desc: "Barcode frame scanning fills all billing fields automatically, enabling fast checkout queues even during peak hours.", icon: "Zap" },
      { title: "Multi-Store Chain", desc: "Central dashboard for all branches with inter-store stock transfers and consolidated brand-wise sales reports.", icon: "Network" },
      { title: "Contact Lens Management", desc: "Track contact lens power, brand, and expiry dates with automated replacement reminder messages to customers.", icon: "RefreshCw" },
    ],
    comparisonTable: [
      { feature: "Optical Prescription Cards", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
      { feature: "Lens Lab Job Tracking", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
      { feature: "Annual Recall WhatsApp", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
      { feature: "Frame Barcode Billing", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
      { feature: "Contact Lens Expiry Alerts", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
      { feature: "India Pricing", flowzen: true, competitor: false, competitorLabel: "Generic POS" },
    ],
    targetAudience: ["Optical Retail Stores", "Eyewear Chains", "Ophthalmology Clinics", "Optometry Centers", "Eye Hospitals"],
    industries: ["Optical Retail", "Healthcare", "Eyewear", "Ophthalmology"],
    integrations: ["WhatsApp Business API", "Razorpay", "Paytm", "GST Portal", "Tally Prime"],
    faqs: [
      { q: "Can I manage multiple optical store branches from a single dashboard?", a: "Yes, Flowzen supports unlimited branches with centralized inventory, inter-branch stock transfers, and store-wise sales reporting." },
      { q: "Does it track lens fitting work sent to external labs?", a: "Yes, job cards generate outward tracking numbers and notify your staff when the finished spectacles are ready for customer delivery." },
      { q: "How does the annual recall reminder work?", a: "Flowzen automatically sends WhatsApp messages on the anniversary of a customer's last prescription with a personalized offer to book an eye checkup appointment." },
      { q: "Does it support progressive and blue-cut lens categorization?", a: "Yes, the catalog lets you define lens manufacturers, indexes (1.56, 1.61, 1.67), coatings, and power matrices effortlessly." },
      { q: "Can I send SMS/WhatsApp when spectacles are ready for pickup?", a: "Yes, marking a job as 'Ready for Pickup' sends an automated WhatsApp message to the customer with invoice details." },
      { q: "Is there a loyalty or points system for repeat customers?", a: "Yes, Flowzen tracks customer purchase history and allows you to configure loyalty points redeemable on future purchases." },
    ],
    category: "Retail CRM & ERP",
    priceStarting: "₹9,999/month",
    priceMonthly: "₹9,999",
    seoTitle: "Optical Store Software & Eye Care CRM India | Prescription & Lab Tracking | Flowzen",
    seoDescription: "Complete optical store POS with prescription cards, lens lab job tracking, barcode billing & annual recall WhatsApp. Trusted by 850+ optical stores. Book demo.",
    seoKeywords: ["Optical Store Software India", "Eye Care CRM", "Optician Software", "Optical POS", "Lens Lab Tracking Software", "Prescription Management Software", "Eyewear Retail Software"],
    heroColor: "#2563eb",
  },
  {
    slug: "travel-crm",
    sortOrder: 4,
    status: "active",
    name: "Flowzen Travel & Tour CRM",
    badge: "Travel Agency Operating System",
    tagline: "Dynamic Tour Itinerary Builder, Multi-Vendor Costing & Lead Conversion",
    description: "Transform your travel agency into a high-converting sales engine. Generate beautiful PDF day-wise itineraries, calculate multi-supplier hotel/flight profit margins, and manage visa documentation effortlessly.",
    longDescription: "Flowzen Travel & Tour CRM is the complete operating system for Indian travel agencies, tour operators, and destination management companies. It eliminates the chaotic juggling of WhatsApp quotes, Excel itineraries, and manual supplier invoice tracking that plagues most agencies, replacing everything with a streamlined digital workflow from lead inquiry to post-travel feedback.\n\nTravel consultants using Flowzen generate branded, photo-rich day-wise itinerary PDFs in under 3 minutes — compared to the 45+ minutes spent manually building proposals in Microsoft Word. The drag-and-drop itinerary builder includes pre-loaded destination templates for 120+ domestic and international destinations, complete with hotel options, activity suggestions, and customizable inclusion/exclusion clauses.\n\nThe platform's supplier rate matrix locks in net costs from hotels, DMCs, cab operators, and airlines before quoting customers, ensuring margin protection even when market rates fluctuate. Automatic milestone payment reminders with UPI/credit card links keep booking payments on schedule, while the visa documentation module tracks required documents with customer upload portals and embassy deadline alerts.",
    features: [
      "Drag-and-Drop Day-wise Visual Tour Itinerary Builder",
      "Supplier Rate Matrix for Flights, Hotels, Cabs & Activities",
      "Instant Multi-Currency Quotation PDFs with Branded Themes",
      "Visa Document Tracker & Expiry Notifications",
      "Lead Integration from Meta Ads, Google Ads & Travel Portals",
      "Automated Payment Milestones & Payment Gateway Invoices",
      "Group Tour Seat Allocation & FIT Package Management",
      "Post-Travel Feedback & Review Collection",
    ],
    modules: [
      { id: "itinerary", title: "Visual Itinerary Builder", badge: "3-MINUTE PROPOSALS", desc: "Build stunning, branded day-wise itinerary PDFs with hotel photos, activity descriptions, and cost summaries using a drag-and-drop interface.", points: ["120+ pre-loaded destination templates", "Hotel & activity photo libraries", "Day-wise drag-and-drop builder", "Branded PDF download & WhatsApp share"], color: "from-amber-500/20 to-orange-500/20" },
      { id: "costing", title: "Supplier Costing & Margin Guard", badge: "ZERO PROFIT LEAKAGE", desc: "Lock in net rates from DMC suppliers, hotels, airlines, and cab vendors before quoting. Dynamic margin calculators prevent below-cost selling.", points: ["Supplier net rate matrix", "Multi-currency cost calculations", "Margin threshold alerts", "Supplier invoice reconciliation"], color: "from-teal-500/20 to-cyan-500/20" },
      { id: "leads", title: "Lead Management & Pipeline", badge: "INSTANT CAPTURE", desc: "Automated lead ingestion from Meta Lead Ads, Google Forms, and travel portal APIs with smart assignment to destination specialist consultants.", points: ["Meta & Google Lead Ads webhook", "Destination-based auto-assignment", "Follow-up task automation", "Quote-to-booking conversion tracking"], color: "from-blue-500/20 to-indigo-500/20" },
      { id: "visa", title: "Visa & Document Management", badge: "EMBASSY READY", desc: "Complete visa documentation checklists with customer document upload links, embassy submission tracking, and automatic expiry alerts.", points: ["Country-specific visa checklists", "Customer document upload portal", "Embassy deadline tracking", "Visa status WhatsApp updates"], color: "from-rose-500/20 to-pink-500/20" },
    ],
    metrics: [
      { value: "3.5x", label: "Faster Itinerary Generation" },
      { value: "28%", label: "Increase in Quote-to-Bookings" },
      { value: "₹0 Leakage", label: "Supplier Cost Reconciliation" },
    ],
    whyChoose: [
      { title: "3-Minute Proposals", desc: "Build complete branded itinerary PDFs with photos and costs in under 3 minutes, beating competitor response times.", icon: "Zap" },
      { title: "Margin Protection", desc: "Supplier rate locking and margin calculators ensure every booking stays profitable regardless of price negotiations.", icon: "TrendingUp" },
      { title: "120+ Destination Templates", desc: "Pre-loaded itinerary templates for domestic and international destinations eliminate repetitive content creation.", icon: "MapPin" },
      { title: "Instant Lead Capture", desc: "Meta and Google Ad leads are captured instantly and routed to the right consultant based on destination expertise.", icon: "Target" },
      { title: "Visa Document Hub", desc: "Country-specific visa checklists with customer upload portals reduce back-and-forth document collection chaos.", icon: "FileText" },
      { title: "Payment Milestone Tracking", desc: "Automated payment link reminders for advance, interim, and final amounts keep cash flows on schedule.", icon: "CreditCard" },
    ],
    comparisonTable: [
      { feature: "Visual Itinerary Builder", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
      { feature: "Supplier Margin Guard", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
      { feature: "Meta/Google Lead Auto-Capture", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
      { feature: "Visa Document Tracking", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
      { feature: "WhatsApp Itinerary Sharing", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
      { feature: "Payment Milestone Automation", flowzen: true, competitor: false, competitorLabel: "Excel/Word" },
    ],
    targetAudience: ["Travel Agencies", "Tour Operators", "DMCs", "Corporate Travel Desks", "Holiday Planners"],
    industries: ["Travel & Tourism", "Hospitality", "Corporate Travel", "Adventure Tourism"],
    integrations: ["Meta Lead Ads", "Google Ads", "Razorpay", "PayU", "WhatsApp Business API"],
    faqs: [
      { q: "Can my sales executives generate customized itineraries in under 3 minutes?", a: "Yes, with Flowzen's pre-saved destination templates and hotel inventories, quotes are compiled and shared over WhatsApp within minutes." },
      { q: "Does it connect with Meta Leads and Google Ads?", a: "Yes, leads are ingested instantaneously with auto-assignment to executives based on destination specialization." },
      { q: "Can we create custom destination itineraries for Europe, Dubai, and Domestic trips?", a: "Yes, Flowzen includes pre-loaded itinerary templates for over 120 domestic and international destinations." },
      { q: "Does it support group tour seat blocking and FIT bookings?", a: "Yes, manage fixed departure seat allocations as well as customized individual traveler (FIT) packages." },
      { q: "Can multiple travel consultants collaborate on the same client file?", a: "Yes, team members can leave internal notes, attach vendor vouchers, and see the full communication history for every traveler." },
      { q: "Does it support installment payment tracking for holiday bookings?", a: "Yes, Flowzen tracks initial deposits, intermediate payment due dates, and final balance clearances with automated WhatsApp reminder links." },
    ],
    category: "Travel Software",
    priceStarting: "₹12,499/month",
    priceMonthly: "₹12,499",
    seoTitle: "Travel Agency CRM & Tour Itinerary Builder India | Flowzen",
    seoDescription: "Build stunning itineraries in 3 minutes, capture Meta/Google leads instantly & protect margins with supplier rate locking. Book a free demo for your travel agency.",
    seoKeywords: ["Travel Agency CRM India", "Tour Operator Software", "Itinerary Builder Software", "Travel Lead Management", "Tourism CRM", "Holiday Package Software", "DMC Software India"],
    heroColor: "#f43f5e",
  },
  {
    slug: "corporate-sales-crm",
    sortOrder: 5,
    status: "active",
    name: "Flowzen Corporate B2B CRM",
    badge: "Enterprise Pipeline & Deal Velocity",
    tagline: "Omnichannel Lead Ingestion, Kanban Pipeline & AI Deal Forecasting",
    description: "The definitive sales execution platform for B2B teams, real estate brokerages, industrial equipment sellers, and SaaS companies. Monitor team activity, schedule follow-ups, and accelerate enterprise deal velocity.",
    longDescription: "Flowzen Corporate B2B CRM is the sales execution engine that transforms how Indian B2B companies win enterprise deals. Designed for high-value, long-cycle sales environments where follow-up discipline, relationship management, and deal visibility determine whether revenue targets are met, Flowzen provides sales managers and founders with real-time clarity across every opportunity in their pipeline.\n\nThe platform's Kanban pipeline visualizes deals across customizable stages — from initial inquiry through qualification, proposal, negotiation, legal, and financial closure. Each deal card shows deal value, probability, expected close date, last activity, and assigned executive, giving sales managers an instant picture of pipeline health without requiring manual status update meetings.\n\nFlowzen's cloud telephony integration enables sales reps to dial customers with one click, with calls automatically recorded and transcribed. AI-generated call summaries highlight key commitments, objections raised, and agreed next steps, feeding directly into the CRM without requiring manual note-taking.",
    features: [
      "Customizable Multi-Stage Kanban Sales Pipelines",
      "Telephony Integration with One-Click Dial & Call Recordings",
      "Automated Lead Scoring Based on Activity & Intent",
      "Quotation & Contract Signature Management",
      "Executive Performance Leaderboards & Target Tracking",
      "WhatsApp Business API Multi-Agent Shared Inbox",
      "GPS Field Sales Check-ins & Route Optimization",
      "AI Deal Probability Scoring & Revenue Forecasting",
    ],
    modules: [
      { id: "pipeline", title: "Kanban Sales Pipeline", badge: "DEAL VELOCITY", desc: "Drag-and-drop visual pipeline with weighted opportunity stages, expected close dates, and AI deal probability scoring for accurate revenue forecasting.", points: ["Customizable pipeline stages", "AI deal probability scoring", "Revenue forecast dashboard", "Deal stall alert notifications"], color: "from-indigo-500/20 to-purple-500/20" },
      { id: "telephony", title: "Cloud Telephony & Call Intelligence", badge: "AI CALL NOTES", desc: "One-click dialing with automatic call recording, AI-powered transcription, and intelligent call summary generation feeding directly into CRM notes.", points: ["1-click cloud telephony dialing", "Auto call recording & transcription", "AI-generated call summaries", "Number masking for data protection"], color: "from-cyan-500/20 to-teal-500/20" },
      { id: "leads", title: "Lead Management & Scoring", badge: "ZERO LEAKAGE", desc: "Omnichannel lead ingestion from website forms, Meta ads, Google ads, IndiaMART, LinkedIn, and APIs with automatic duplicate detection and smart routing.", points: ["Webhook ingestion from 20+ sources", "Duplicate lead prevention", "AI intent-based lead scoring", "Round-robin & skill-based routing"], color: "from-emerald-500/20 to-green-500/20" },
      { id: "whatsapp", title: "WhatsApp Business Inbox", badge: "SHARED INBOX", desc: "Multi-agent WhatsApp Business API shared inbox with conversation assignment, template message approvals, and automated follow-up sequences.", points: ["Multi-agent conversation routing", "Template message library", "Automated follow-up sequences", "Media document sharing"], color: "from-amber-500/20 to-orange-500/20" },
    ],
    metrics: [
      { value: "52%", label: "Higher Follow-up Discipline" },
      { value: "31%", label: "Faster Enterprise Sales Cycle" },
      { value: "100%", label: "Lead Attribution Transparency" },
    ],
    whyChoose: [
      { title: "AI Deal Intelligence", desc: "Machine learning models analyze deal activity patterns and flag at-risk opportunities before they go cold.", icon: "Bot" },
      { title: "Call Recording & Transcription", desc: "Every customer call is automatically recorded, transcribed, and summarized — eliminating selective note-taking.", icon: "Phone" },
      { title: "No Lead Left Behind", desc: "Automated follow-up sequences and escalation alerts ensure every lead receives timely outreach regardless of rep availability.", icon: "Target" },
      { title: "Data Ownership Protection", desc: "Number masking, role-based access, and export restrictions prevent customer data from walking out when reps resign.", icon: "Lock" },
      { title: "Real Revenue Forecasting", desc: "Weighted pipeline values and close date tracking give founders accurate quarterly revenue projections.", icon: "TrendingUp" },
      { title: "Mobile-First Field Sales", desc: "GPS check-ins, voice memo logging, and real-time pipeline updates from any smartphone browser.", icon: "Smartphone" },
    ],
    comparisonTable: [
      { feature: "AI Deal Probability Scoring", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
      { feature: "Inbuilt Cloud Telephony", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
      { feature: "India WhatsApp API Inbox", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
      { feature: "IndiaMART Lead Integration", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
      { feature: "India-Specific Pricing", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
      { feature: "On-Premise Option", flowzen: true, competitor: false, competitorLabel: "Zoho CRM" },
    ],
    targetAudience: ["B2B Sales Teams", "Real Estate Brokerages", "Industrial Equipment Sellers", "SaaS Companies", "Financial Advisory Firms"],
    industries: ["Corporate B2B", "Real Estate", "Manufacturing Sales", "Financial Services", "Technology"],
    integrations: ["Meta Lead Ads", "Google Ads", "IndiaMART", "JustDial", "Razorpay", "WhatsApp Business API", "Tally"],
    faqs: [
      { q: "Can sales managers track field visits and meeting outcomes?", a: "Yes, the mobile-optimized interface allows field sales reps to check in via GPS, record audio summaries, and log immediate action items." },
      { q: "Does it prevent duplicate lead entries across team members?", a: "Flowzen strictly checks duplicate phone numbers and emails, ensuring transparent attribution and preventing conflicts." },
      { q: "Can we restrict executives from exporting or seeing other sales reps' leads?", a: "Yes, Flowzen has comprehensive Role-Based Access Control (RBAC). Sales reps only access their assigned leads." },
      { q: "How does Flowzen capture leads from our website and LinkedIn?", a: "We provide instant REST APIs and webhooks that connect seamlessly with Web forms, WordPress, Unbounce, and LinkedIn ads." },
      { q: "Does the AI scoring work for manufacturing and B2B industrial deals?", a: "Yes, the AI is trained on B2B sales patterns and adapts to your specific pipeline stages and deal values." },
      { q: "Can the system alert managers when a high-value deal has had no activity for 7 days?", a: "Yes, deal stall alerts notify managers via email and WhatsApp when high-probability deals have gone silent." },
    ],
    category: "Sales CRM",
    priceStarting: "₹16,999/month",
    priceMonthly: "₹16,999",
    seoTitle: "B2B Sales CRM India | Pipeline Management, Lead Scoring & AI Forecasting | Flowzen",
    seoDescription: "India's leading B2B CRM with Kanban pipeline, AI deal scoring, cloud telephony, WhatsApp inbox & IndiaMART integration. Book a free demo for your sales team.",
    seoKeywords: ["B2B CRM India", "Sales Pipeline Software", "CRM for B2B teams", "Lead Management Software India", "Corporate Sales CRM", "Enterprise CRM India", "Zoho CRM Alternative India"],
    heroColor: "#7c3aed",
  },
  {
    slug: "hrms-payroll",
    sortOrder: 6,
    status: "active",
    name: "Flowzen HRMS & Payroll",
    badge: "Workforce & Compliance Engine",
    tagline: "Biometric Attendance, One-Click Salary Disbursal & Statutory Compliances",
    description: "Streamline your entire employee lifecycle from onboarding to exit. Fully automated statutory PF, ESI, TDS, Professional Tax calculation, geofenced mobile attendance, and employee self-service portal.",
    longDescription: "Flowzen HRMS & Payroll is India's most compliance-focused HR platform, designed to eliminate the manual burden of attendance tracking, payroll processing, and statutory filing for Indian businesses ranging from small manufacturing units to multi-location retail chains and IT companies.\n\nHR managers using Flowzen process monthly payroll in under 30 minutes — compared to the 2+ days typically spent reconciling attendance sheets, calculating deductions, and preparing bank transfer files. The platform's biometric device integration syncs real-time punch data from all major fingerprint and face recognition devices (Essl, Matrix, Hikvision, ZKTeco), while the geofenced mobile app allows field employees to clock in only when physically present at designated locations.\n\nFlowzen automatically calculates every statutory deduction: PF (Provident Fund), ESI (Employee State Insurance), Professional Tax, and TDS (Form 16 generation), with direct export of ECR files ready for upload to EPFO and ESIC government portals. Performance appraisal modules allow managers to set KRA/KPI targets, record quarterly reviews, and generate increment letters linked directly to payroll changes.",
    features: [
      "Biometric Device API Sync & Geofenced Mobile Attendance",
      "Automatic Leave Management & Shift Rostering",
      "One-Click Payroll Processing with Bank Transfer Sheets",
      "Automated PF, ESI, PT & Form 16 TDS Deductions",
      "Employee Self-Service (ESS) Mobile Portal for Payslips",
      "Performance Appraisal (KRA/KPI) & Expense Claims",
      "Recruitment Pipeline & Onboarding Workflows",
      "Gratuity, Bonus & Full & Final Settlement Automation",
    ],
    modules: [
      { id: "attendance", title: "Attendance & Time Management", badge: "BIOMETRIC SYNC", desc: "Real-time sync with all major biometric devices plus GPS-geofenced mobile attendance for field teams. Multi-shift and overtime management included.", points: ["Essl/ZKTeco/Hikvision biometric sync", "Geofenced mobile clock-in/out", "Multi-shift & overtime calculation", "Late arrival & early exit reports"], color: "from-cyan-500/20 to-blue-500/20" },
      { id: "payroll", title: "Payroll Processing Engine", badge: "30-MINUTE PAYROLL", desc: "One-click salary processing with custom CTC breakups, allowances, deductions, and bank transfer sheet generation for all major Indian banks.", points: ["Custom CTC structure builder", "Variable pay & incentive calculation", "Bank transfer NEFT/RTGS sheets", "Payslip WhatsApp/email delivery"], color: "from-teal-500/20 to-emerald-500/20" },
      { id: "statutory", title: "Statutory Compliance", badge: "ZERO PENALTY", desc: "Automated PF, ESI, Professional Tax, and TDS calculations with ready-to-upload ECR files for EPFO and ESIC portals.", points: ["PF & ESI auto-calculation", "ECR file generation for EPFO", "Professional Tax state-wise rates", "Form 16 & TDS computation"], color: "from-indigo-500/20 to-purple-500/20" },
      { id: "ess", title: "Employee Self-Service Portal", badge: "MOBILE FIRST", desc: "Employees independently access payslips, apply for leaves, submit expense claims, and view their attendance records from any smartphone.", points: ["Digital payslip download", "Leave application & approval flow", "Expense claim submission", "Attendance calendar view"], color: "from-amber-500/20 to-orange-500/20" },
    ],
    metrics: [
      { value: "95%", label: "Reduction in Payroll Errors" },
      { value: "100%", label: "Statutory PF/ESI Compliance" },
      { value: "2 Days", label: "Saved in Monthly Payroll Cycles" },
    ],
    whyChoose: [
      { title: "30-Minute Payroll", desc: "Process payroll for 500+ employees in under 30 minutes with one-click salary computation and bank file export.", icon: "Zap" },
      { title: "Zero Statutory Penalties", desc: "Auto-calculated PF, ESI, and TDS ensure 100% compliance with current Indian labor laws, eliminating government penalties.", icon: "ShieldCheck" },
      { title: "Biometric Device Integration", desc: "Direct API sync with all major biometric devices — no manual attendance import required.", icon: "Fingerprint" },
      { title: "Employee Self-Service", desc: "Reduce HR inbox overload by 70% with an employee portal for payslips, leave requests, and expense submissions.", icon: "Users" },
      { title: "F&F Settlement Automation", desc: "Full and final settlement calculations including gratuity, leave encashment, and notice pay generated in one click.", icon: "FileText" },
      { title: "Multi-Location Support", desc: "Manage payroll, attendance, and compliance for employees across all branches from a single HR dashboard.", icon: "Network" },
    ],
    comparisonTable: [
      { feature: "Biometric Device Sync", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
      { feature: "Geofenced Mobile Attendance", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
      { feature: "ECR File Generation", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
      { feature: "India-Specific Pricing", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
      { feature: "Manufacturing Payroll Support", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
      { feature: "On-Premise Option", flowzen: true, competitor: false, competitorLabel: "GreytHR" },
    ],
    targetAudience: ["Manufacturing Companies", "Retail Chains", "IT Companies", "Healthcare Facilities", "Educational Institutions"],
    industries: ["Manufacturing", "Retail", "Healthcare", "IT & Technology", "Education", "Construction"],
    integrations: ["EPFO Portal", "ESIC Portal", "HDFC Corporate Banking", "ICICI Net Banking", "WhatsApp Business API"],
    faqs: [
      { q: "Is Flowzen HRMS compliant with Indian labor laws?", a: "Yes, Flowzen automatically incorporates updated state-wise minimum wages, gratuity calculations, PF contribution caps, and TDS slab rules." },
      { q: "Can employees download their payslips directly from their phones?", a: "Yes, employees receive password-protected digital payslips via WhatsApp, email, and the self-service web app." },
      { q: "Can Flowzen handle contract laborers and daily wage payroll alongside salaried staff?", a: "Yes, Flowzen supports hourly, piece-rate, daily wage, and monthly fixed salary structures." },
      { q: "Does it generate bank transfer sheets for direct salary credits?", a: "Yes, Flowzen exports formatted Excel/CSV files compatible with HDFC, ICICI, SBI, and Axis corporate banking portals." },
      { q: "How does the geofenced attendance work for field employees?", a: "Field employees must be within a defined GPS radius of their work location to successfully clock in via the mobile app, preventing buddy punching." },
      { q: "Can we automate gratuity and Full & Final settlements?", a: "Yes, Flowzen calculates statutory gratuity, notice period pay, leave encashment, and all F&F components automatically on employee exit." },
    ],
    category: "HR & Payroll Software",
    priceStarting: "₹8,999/month",
    priceMonthly: "₹8,999",
    seoTitle: "HRMS & Payroll Software India | Biometric Attendance, PF/ESI Compliance | Flowzen",
    seoDescription: "Complete HRMS with biometric attendance, automated PF/ESI/TDS, 30-minute payroll processing & employee self-service portal. Trusted by 1200+ companies. Book demo.",
    seoKeywords: ["HRMS Software India", "Payroll Software India", "Biometric Attendance Software", "PF ESI Software", "HR Management Software India", "Employee Management System", "GreytHR Alternative"],
    heroColor: "#e11d48",
  },
  {
    slug: "real-estate-crm",
    sortOrder: 7,
    status: "active",
    name: "Flowzen Real Estate CRM",
    badge: "Property Leads, Telephony & Site Visits",
    tagline: "Omnichannel Lead Ingestion from Meta, Google & 99acres with Built-in Cloud Telephony",
    description: "Purpose-built for real estate builders, developers, and high-velocity channel partner broker networks. Ingest buyer inquiries in 0.2s from Meta Ads, 99acres, MagicBricks, and Google Ads, track site visits with GPS check-ins, record buyer calls automatically, and nurture leads with 24/7 AI WhatsApp bots.",
    longDescription: "Flowzen Real Estate CRM is the most comprehensive property sales management platform built specifically for Indian real estate developers, builders, and broker networks. Unlike generic CRM systems that require extensive customization for real estate workflows, Flowzen arrives pre-configured with property inventory matrices, channel partner portals, site visit scheduling, and direct integrations with every major lead source in the Indian real estate market.\n\nReal estate sales teams using Flowzen capture buyer inquiries from Meta Ads, Google Ads, 99acres, MagicBricks, Housing.com, NoBroker, and JustDial in under 0.2 seconds — compared to the 2-4 hour delays common with CSV-based lead imports. Each captured lead is instantly scored based on budget, location preference, and project interest, then automatically assigned to the appropriate channel partner or in-house sales advisor.\n\nThe platform's inventory module maintains real-time unit availability across all projects, towers, and unit types. Sales advisors check availability, generate branded cost sheets with dynamic pricing, and secure tentative bookings directly from their mobile devices during site visits. The channel partner (CP) portal gives brokers self-service access to inventory availability, marketing collateral, and commission statements — eliminating the constant phone calls that consume developer sales managers' time.",
    features: [
      "0.2s Real-Time Lead Ingestion from Meta, Google, 99acres & MagicBricks",
      "Built-in 1-Click Cloud Telephony with Call Recording & Number Masking",
      "24/7 AI WhatsApp Sales Bot for Instant Property Brochures & Floor Plans",
      "Site Visit Scheduling with Geotagged Field Agent Verification",
      "Dynamic Property Inventory & Unit Availability Matrix",
      "Broker & Channel Partner (CP) Commission Tracking Portal",
      "Cost Sheet & Demand Letter Generation with Digital Signatures",
      "Post-Booking Customer Journey & Payment Milestone Tracking",
    ],
    modules: [
      { id: "leads", title: "Lead Ingestion & Scoring", badge: "0.2s CAPTURE", desc: "Sub-second lead capture from 20+ sources with AI-powered intent scoring and automatic assignment to advisors based on project, budget, and location.", points: ["Meta, Google, 99acres, MagicBricks webhooks", "AI buyer intent scoring", "Budget & location-based routing", "Duplicate lead prevention"], color: "from-blue-500/20 to-indigo-500/20" },
      { id: "inventory", title: "Property Inventory Matrix", badge: "REAL-TIME AVAILABILITY", desc: "Visual unit availability matrix across all projects, towers, and floors. Sales advisors check and tentatively block units from their phones during site visits.", points: ["Multi-project & tower management", "Real-time unit availability", "Mobile unit blocking during visits", "Dynamic cost sheet generation"], color: "from-teal-500/20 to-emerald-500/20" },
      { id: "telephony", title: "Cloud Telephony & AI Bot", badge: "ZERO MISSED CALLS", desc: "Built-in cloud telephony with 1-click dialing, call recording, number masking, and a 24/7 AI WhatsApp bot that qualifies leads and shares brochures automatically.", points: ["1-click cloud telephony", "Automatic call recording & transcription", "Number masking for privacy", "24/7 AI WhatsApp qualification bot"], color: "from-cyan-500/20 to-blue-500/20" },
      { id: "channel_partners", title: "Channel Partner Portal", badge: "BROKER SELF-SERVICE", desc: "Dedicated portal for channel partners to browse inventory, download marketing collateral, register client leads, and track commission statements independently.", points: ["CP self-service inventory view", "Client lead registration", "Commission tracking dashboard", "Marketing material download hub"], color: "from-amber-500/20 to-orange-500/20" },
    ],
    metrics: [
      { value: "0.2s", label: "Instant Lead Capture Speed" },
      { value: "3.4x", label: "Higher Site Visit Conversion" },
      { value: "100%", label: "Call Recording Transparency" },
    ],
    whyChoose: [
      { title: "0.2s Lead Capture", desc: "Direct webhooks from every major portal capture buyer inquiries in milliseconds, before competitors even know the lead exists.", icon: "Zap" },
      { title: "AI WhatsApp Bot", desc: "24/7 AI bot qualifies buyers, shares floor plans and payment schedules, and books site visits automatically.", icon: "Bot" },
      { title: "Call Recording & Transcription", desc: "Every buyer-advisor conversation is recorded, transcribed, and summarized — creating a complete negotiation audit trail.", icon: "Phone" },
      { title: "CP Portal", desc: "Broker self-service portal eliminates 70% of daily phone calls from channel partners checking inventory and commission status.", icon: "Users" },
      { title: "Mobile Site Visit Tools", desc: "GPS check-in, real-time unit blocking, and digital cost sheet generation directly from advisors' phones during site visits.", icon: "MapPin" },
      { title: "Payment Milestone Tracking", desc: "Automated payment demand letters and milestone reminders keep buyer payment schedules on track post-booking.", icon: "CreditCard" },
    ],
    comparisonTable: [
      { feature: "Portal Lead Webhooks", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
      { feature: "Inbuilt Cloud Telephony", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
      { feature: "24/7 AI WhatsApp Bot", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
      { feature: "CP Commission Portal", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
      { feature: "India-Specific Pricing", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
      { feature: "On-Premise Deployment", flowzen: true, competitor: false, competitorLabel: "Sell.Do" },
    ],
    targetAudience: ["Real Estate Developers", "Property Builders", "Channel Partner Brokers", "Real Estate Agencies", "Commercial Real Estate Firms"],
    industries: ["Real Estate", "Residential Development", "Commercial Property", "Co-working Spaces", "Plotted Development"],
    integrations: ["99acres", "MagicBricks", "Housing.com", "Meta Lead Ads", "Google Ads", "NoBroker", "WhatsApp Business API"],
    faqs: [
      { q: "Does Flowzen Real Estate CRM connect directly with Meta Ads and 99acres?", a: "Yes, our native webhooks capture buyer inquiries instantly with zero CSV exports and automatically assign them to property advisors based on project and budget." },
      { q: "Can sales agents call clients directly and record discussions?", a: "Yes, built-in cloud telephony allows 1-click calling with automatic call recording, audio transcription, and CRM note generation." },
      { q: "How does the AI WhatsApp bot help in property sales?", a: "The bot automatically qualifies buyers, shares digital project brochures and payment plans, and books confirmed weekend site visits." },
      { q: "Does it support multi-project developers with separate inventories?", a: "Yes, Flowzen manages unlimited projects with separate tower, floor, and unit configurations, pricing matrices, and sales team assignments." },
      { q: "How does the channel partner portal work?", a: "Brokers get a login to browse real-time unit availability, register client leads, download marketing collateral, and view their commission statements without calling the developer's office." },
      { q: "Can we track payments after booking is confirmed?", a: "Yes, the post-booking module tracks demand letters, construction milestone payments, and possession schedules with automated payment link reminders." },
    ],
    category: "Real Estate Software",
    priceStarting: "₹18,999/month",
    priceMonthly: "₹18,999",
    seoTitle: "Real Estate CRM India | Property Lead Management & Developer CRM | Flowzen",
    seoDescription: "India's #1 real estate CRM with 0.2s lead capture from 99acres & Meta Ads, cloud telephony, AI WhatsApp bot & CP portal. Book a free demo for your project.",
    seoKeywords: ["Real Estate CRM India", "Property Management Software", "Builder CRM", "Real Estate Lead Management", "99acres Integration CRM", "Sell.Do Alternative", "Real Estate Developer Software"],
    heroColor: "#4f46e5",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing & Production",
    shortTitle: "Manufacturing",
    badge: "Industrial AI",
    heroHeadline: "AI-Powered ERP Engineered for Indian Manufacturers",
    heroSubheadline:
      "Eliminate production bottlenecks, reconcile raw material inventory, and gain real-time visibility from shop floor to GST dispatch.",
    challenges: [
      {
        problem: "Inaccurate Raw Material Planning & Stockout Surprises",
        solution: "Automated BOM multi-level explosion with minimum safety stock triggers.",
      },
      {
        problem: "Wastage in Subcontractor & Job-Work Operations",
        solution: "Challan-based inward/outward reconciliation with scrap percentage caps.",
      },
      {
        problem: "Delayed Invoicing & E-Way Bill Hassles at Dispatch",
        solution: "Instant 1-click GST portal integration for E-Invoice and E-Way bills.",
      },
    ],
    features: [
      { title: "Smart BOM Configurator", desc: "Define multi-level components, labor hours, and sub-assembly trees." },
      { title: "Machine Utilization Tracker", desc: "Monitor idle times, breakdown history, and maintenance schedules." },
      { title: "Batch & Serial Traceability", desc: "Track raw material origins right down to finished goods serial numbers." },
      { title: "Vendor Rating Engine", desc: "Score suppliers based on delivery timeliness, pricing, and rejection rates." },
    ],
    stats: [
      { value: "35%", label: "Inventory Cost Savings" },
      { value: "99.2%", label: "Dispatch Precision" },
      { value: "450+", label: "Factories Powered" },
    ],
    faqs: [
      {
        q: "Can Flowzen handle customized fabrication and batch processing simultaneously?",
        a: "Yes, Flowzen supports Make-to-Order (MTO), Make-to-Stock (MTS), and Job-Work business models in the same environment.",
      },
      {
        q: "How long does ERP implementation take for an average plant?",
        a: "With our standardized migration templates and dedicated engineering assistance, most factories go live within 2 to 3 weeks.",
      },
    ],
    targetAudience: "Automotive Ancillaries, Plastics, Metal Fabrication, Chemicals, Textiles, Packaging",
    relatedProducts: ["manufacturing-erp", "corporate-sales-crm", "hrms-payroll"],
  },
  {
    slug: "healthcare",
    title: "Healthcare, Clinics & Hospitals",
    shortTitle: "Healthcare",
    badge: "Clinical Automation",
    heroHeadline: "Modern EHR, OPD Billing & Patient Retention CRM",
    heroSubheadline:
      "Deliver compassionate, zero-delay patient care with automated appointment reminders, digital prescriptions, and ABDM-compliant clinical workflows.",
    challenges: [
      {
        problem: "High Patient No-Show Rates on Scheduled Appointments",
        solution: "Automated 24h & 2h WhatsApp confirmations with one-tap reschedule.",
      },
      {
        problem: "Lost Patient Medical History & Paper Prescriptions",
        solution: "Cloud-based digital EHR accessible in seconds across all clinic branches.",
      },
      {
        problem: "Complex Multi-Doctor OPD & Lab Billing Queue",
        solution: "Integrated token display, doctor revenue sharing, and fast cashless billing.",
      },
    ],
    features: [
      { title: "Smart OPD Scheduling", desc: "Doctor slot booking with queue management and walk-in token coordination." },
      { title: "Digital Prescription Pad", desc: "Pre-loaded ICD-10 drug libraries with dosage calculators and print templates." },
      { title: "Lab & Diagnostic Portal", desc: "Automated test report generation and immediate delivery over secure WhatsApp." },
      { title: "Patient Recall Campaigns", desc: "Remind chronic patients for quarterly blood tests and health checkup camps." },
    ],
    stats: [
      { value: "65%", label: "Fewer Missed Consults" },
      { value: "100%", label: "Paperless Medical Records" },
      { value: "2M+", label: "Patients Managed" },
    ],
    faqs: [
      {
        q: "Is patient prescription data completely confidential?",
        a: "Yes, data is end-to-end encrypted with granular role-based permissions, ensuring only authorized doctors view patient history.",
      },
      {
        q: "Can this system integrate with hospital lab equipment?",
        a: "Yes, our HL7/ASTM connectors interface with biochemistry and hematology analyzers for auto-syncing test results.",
      },
    ],
    targetAudience: "Polyclinics, Diagnostic Centers, Specialty Hospitals, Dental Clinics, IVF Centers",
    relatedProducts: ["healthcare-crm", "hrms-payroll"],
  },
  {
    slug: "optical",
    title: "Eye Care & Optical Retail",
    shortTitle: "Optical Stores",
    badge: "Optical POS & Lab",
    heroHeadline: "Complete POS, Lab Tracking & Prescription CRM for Opticians",
    heroSubheadline:
      "Power your optical store or chain with precision lens power cards, barcode frame tagging, lab job routing, and automated customer recall.",
    challenges: [
      {
        problem: "Miscommunication Between Store and Lens Fitting Labs",
        solution: "Digitized job work order with clear lens index, coating, and frame specifications.",
      },
      {
        problem: "Customers Forgetting Annual Eye Checkup & Lens Replacement",
        solution: "Automated WhatsApp greetings on prescription anniversary offering upgrade discounts.",
      },
      {
        problem: "Shrinkage & Untracked Frame Inventory Across Counters",
        solution: "Unique barcode and QR scanning at billing to eliminate manual pricing mistakes.",
      },
    ],
    features: [
      { title: "Eye Prescription Card", desc: "Store SPH, CYL, Axis, Add, and PD measurements in clean standardized formats." },
      { title: "Lens Lab Workflow", desc: "Track spectacle assembly status: Ordered, Fitting in Progress, Quality Passed, Ready for Delivery." },
      { title: "Frame Barcoding", desc: "Print branded jewelry-tag barcodes with model number, brand, and MRP." },
      { title: "Multi-Store Chain Sync", desc: "Real-time stock visibility across all retail counters and central warehouse." },
    ],
    stats: [
      { value: "48%", label: "Repeat Walk-in Growth" },
      { value: "100%", label: "Frame Stock Accuracy" },
      { value: "850+", label: "Optical Stores Active" },
    ],
    faqs: [
      {
        q: "Does Flowzen support progressive and blue-cut lens categorization?",
        a: "Yes, the catalog lets you define lens manufacturers, indexes (1.56, 1.61, 1.67), coatings, and power matrices effortlessly.",
      },
      {
        q: "Can I send SMS/WhatsApp when spectacles are ready for pickup?",
        a: "Yes, marking a job as 'Ready for Pickup' sends an automated WhatsApp message to the customer with invoice details.",
      },
    ],
    targetAudience: "Optical Retailers, Eyewear Boutiques, Optometry Centers, Eye Hospitals",
    relatedProducts: ["optical-crm", "corporate-sales-crm"],
  },
  {
    slug: "travel",
    title: "Travel Agencies & Tour Operators",
    shortTitle: "Travel & Tours",
    badge: "Tourism CRM",
    heroHeadline: "Convert Inquiries into Dream Vacations 3x Faster",
    heroSubheadline:
      "Build stunning day-wise itineraries, track supplier flight/hotel costs, manage visa documents, and close leads before competitors respond.",
    challenges: [
      {
        problem: "Spending 45+ Minutes Building Itinerary Quotes Manually in Word",
        solution: "Build branded, interactive day-wise PDF proposals in under 3 minutes.",
      },
      {
        problem: "Losing Track of Leads Ingested from Social Media Ads",
        solution: "Instant Meta/Google ad webhook integration with auto-assignment to destination specialists.",
      },
      {
        problem: "Profit Leakage on Fluctuating Hotel & Cab Supplier Rates",
        solution: "Automated margin calculators with locked net rates and milestone payment triggers.",
      },
    ],
    features: [
      { title: "Visual Tour Builder", desc: "Pre-built photo libraries, day-wise activity itineraries, and inclusions/exclusions." },
      { title: "Multi-Supplier Costing", desc: "Calculate exact margins across DMC suppliers, transport vendors, and airlines." },
      { title: "Visa Documentation Hub", desc: "Checklist manager with customer document upload links and embassy submission status." },
      { title: "Automated Payment Links", desc: "Send UPI and credit card milestone links with automatic confirmation vouchers." },
    ],
    stats: [
      { value: "3.2x", label: "Quotation Turnaround Speed" },
      { value: "32%", label: "Higher Lead Conversion" },
      { value: "₹1.4B+", label: "Tour Bookings Processed" },
    ],
    faqs: [
      {
        q: "Can we create custom destination itineraries for Europe, Dubai, and Domestic trips?",
        a: "Yes, Flowzen includes pre-loaded itinerary templates for over 120 domestic and international destinations.",
      },
      {
        q: "Does it support group tour seat blocking and FIT bookings?",
        a: "Yes, manage fixed departure seat allocations as well as customized individual traveler (FIT) packages.",
      },
    ],
    targetAudience: "DMCs, Outbound Tour Operators, Corporate Travel Desks, Holiday Planners",
    relatedProducts: ["travel-crm", "corporate-sales-crm"],
  },
  {
    slug: "corporate-sales",
    title: "Corporate B2B & High-Value Sales",
    shortTitle: "Corporate Sales",
    badge: "Enterprise Pipeline",
    heroHeadline: "Close High-Ticket Enterprise Deals with Disciplined Pipeline AI",
    heroSubheadline:
      "Equip your sales team with lead scoring, call logging, automated follow-up reminders, and real-time deal probability analytics.",
    challenges: [
      {
        problem: "Sales Reps Forgetting Critical Customer Follow-Ups",
        solution: "Daily scheduled reminders with WhatsApp one-click action and escalation alerts.",
      },
      {
        problem: "Zero Visibility into Real Pipeline Value and Revenue Forecasts",
        solution: "Weighted opportunity stages with expected close dates and win probabilities.",
      },
      {
        problem: "Client Data Walking Out the Door When Sales Reps Resign",
        solution: "Centralized customer ownership with masked contact numbers and audit-logged histories.",
      },
    ],
    features: [
      { title: "Kanban Deal Pipeline", desc: "Drag-and-drop opportunity cards through qualification, proposal, negotiation, and closing." },
      { title: "WhatsApp & Call Integration", desc: "Log calls, record interactions, and send pre-approved template replies in one click." },
      { title: "Performance Scorecards", desc: "Track conversions, call durations, meeting counts, and commission targets per rep." },
      { title: "Proposal & Quotation Engine", desc: "Generate professional enterprise quotes with digital approvals." },
    ],
    stats: [
      { value: "54%", label: "Better Follow-up Retention" },
      { value: "2.8x", label: "Deal Velocity" },
      { value: "100%", label: "Data Ownership" },
    ],
    faqs: [
      {
        q: "Can we restrict executives from exporting or seeing other sales reps' leads?",
        a: "Yes, Flowzen has comprehensive Role-Based Access Control (RBAC). Sales reps only access their assigned leads.",
      },
      {
        q: "How does Flowzen capture leads from our website and LinkedIn?",
        a: "We provide instant REST APIs and webhooks that connect seamlessly with Web forms, WordPress, Unbounce, and LinkedIn ads.",
      },
    ],
    targetAudience: "B2B Service Firms, Real Estate Developers, Financial Advisory, Tech Agencies",
    relatedProducts: ["corporate-sales-crm", "hrms-payroll"],
  },
  {
    slug: "hrms",
    title: "Workforce Management & HRMS",
    shortTitle: "HRMS & Payroll",
    badge: "People & Payroll",
    heroHeadline: "Complete Payroll, Biometric Attendance & Employee Lifecycle",
    heroSubheadline:
      "Ditch error-prone spreadsheets. Automate multi-shift attendance, leave approvals, statutory PF/ESI deductions, and instant salary slips.",
    challenges: [
      {
        problem: "Manual Attendance Calculation & Time-Theft Issues",
        solution: "Direct biometric sync + GPS geofenced mobile check-in for field employees.",
      },
      {
        problem: "Penalty Risks from Incorrect PF, ESI, or TDS Computations",
        solution: "Auto-calculated statutory challans compliant with current Indian labor tax laws.",
      },
      {
        problem: "HR Overwhelmed by Leave Requests & Payslip Inquiries",
        solution: "Self-service mobile app allowing employees to download payslips and apply for leaves.",
      },
    ],
    features: [
      { title: "Biometric & Mobile Clock-in", desc: "Real-time sync with Essl, Matrix, and geofenced smartphone app attendance." },
      { title: "Automated Salary Engine", desc: "Custom CTC breakups, allowances, overtime multipliers, and automated tax deductions." },
      { title: "Leave & Shift Planner", desc: "Configure paid leaves, casual leaves, compensatory offs, and night shift allowances." },
      { title: "Statutory Reporting", desc: "Generate ready-to-upload ECR files for EPFO and ESIC portals in one click." },
    ],
    stats: [
      { value: "100%", label: "Statutory Compliance" },
      { value: "3 Days", label: "Monthly Admin Time Saved" },
      { value: "120K+", label: "Employees Managed" },
    ],
    faqs: [
      {
        q: "Can Flowzen handle contract laborers and daily wage payroll alongside salaried staff?",
        a: "Yes, Flowzen supports hourly, piece-rate, daily wage, and monthly fixed salary structures.",
      },
      {
        q: "Does it generate bank transfer sheets for direct salary credits?",
        a: "Yes, Flowzen exports formatted Excel/CSV files compatible with HDFC, ICICI, SBI, and Axis corporate banking portals.",
      },
    ],
    targetAudience: "Enterprises, Factories, Retail Chains, IT Companies, Healthcare Facilities",
    relatedProducts: ["hrms-payroll", "manufacturing-erp", "corporate-sales-crm"],
  },
];

// Seed list of high-intent AI SEO landing pages
export const AI_SEO_PAGES: AiLandingPage[] = [
  {
    slug: "best-ai-crm-for-manufacturing",
    targetKeyword: "best AI CRM for manufacturing companies in India",
    title: "Best AI CRM for Manufacturing Companies in India | Flowzen",
    metaDescription:
      "Looking for the best AI-powered CRM for manufacturing? Flowzen automates quotation management, dealer networks, raw material tracking, and production dispatch. Book a live demo.",
    category: "Manufacturing ERP & CRM",
    industry: "Manufacturing",
    summary:
      "Flowzen delivers the next generation of AI-assisted customer relationship management and ERP workflows specifically built for Indian industrial and discrete manufacturing setups.",
    keyBenefits: [
      "AI-driven lead qualification from industrial trade portals like IndiaMART & TradeIndia",
      "Real-time Bill of Materials (BOM) cost calculations in quotation proposals",
      "Unified dealer & distributor ordering portal with credit limit monitoring",
      "Automated WhatsApp updates on production milestones and dispatch LR numbers",
    ],
    coreCapabilities: [
      {
        heading: "Automated Ingestion from Industrial Portals",
        detail:
          "Never let high-intent B2B inquiries sit idle. Flowzen connects instantly via webhooks to IndiaMART, TradeIndia, and custom landing pages, distributing leads to the right sales engineer.",
      },
      {
        heading: "Intelligent Quotation & Margin Guard",
        detail:
          "Prevent unprofitable commitments. Flowzen calculates accurate raw material and labor expenses, alerting your sales managers if discounted pricing breaches minimum margin thresholds.",
      },
      {
        heading: "GST-Compliant E-Way Bill & Dispatch Tracking",
        detail:
          "From dispatch inspection to delivery confirmation, generate e-Invoices and inform clients with automated dispatch tracking links.",
      },
    ],
    faqs: [
      {
        question: "How does Flowzen help manufacturing companies increase sales?",
        answer:
          "By decreasing quotation preparation time from hours to minutes, preventing duplicate follow-ups, and providing sales reps with exact customer order history during negotiation calls.",
      },
      {
        question: "Can Flowzen connect with legacy accounting software like Tally?",
        answer:
          "Yes, Flowzen features two-way sync for customer ledgers, invoices, and payment receipts with Tally Prime and other accounting solutions.",
      },
    ],
    ctaHeadline: "Transform Your Manufacturing Sales Pipeline Today",
  },
  {
    slug: "healthcare-patient-crm-software",
    targetKeyword: "patient engagement CRM software for clinics and hospitals",
    title: "Healthcare Patient CRM Software & OPD Management | Flowzen",
    metaDescription:
      "Empower your clinic or hospital with Flowzen Healthcare CRM. Reduce no-shows by 60%, automate WhatsApp appointment confirmations, and manage digital EHR records seamlessly.",
    category: "Healthcare",
    industry: "Healthcare",
    summary:
      "A clinical management suite combining OPD queue coordination, digital prescription generation, diagnostic report delivery, and automated patient recall campaigns.",
    keyBenefits: [
      "Smart multi-doctor appointment calendar with real-time slot booking",
      "Automated WhatsApp appointment confirmations and location directions",
      "Centralized patient health record (EHR) accessible across multi-specialty branches",
      "Preventive healthcare recall reminders for chronic disease consultations",
    ],
    coreCapabilities: [
      {
        heading: "Zero-Wait OPD Scheduling",
        detail:
          "Eliminate crowded waiting rooms with smart token queues. Walk-ins and pre-booked appointments are coordinated dynamically with live token displays.",
      },
      {
        heading: "Instant Digital Prescriptions on WhatsApp",
        detail:
          "Doctors can draft prescriptions in 30 seconds using customizable templates and ICD-10 medical libraries. Prescriptions are automatically delivered as secure PDFs to the patient's phone.",
      },
      {
        heading: "Automated Diagnostic Report Distribution",
        detail:
          "Diagnostic centers can upload test findings, generating automated notifications that allow patients to view results without standing in queue.",
      },
    ],
    faqs: [
      {
        question: "Is this software suitable for small single-doctor clinics as well as hospitals?",
        answer:
          "Yes, Flowzen is modular and scales effortlessly from a single-physician consultation chamber to a 200-bed multi-specialty hospital.",
      },
      {
        question: "Does it support online tele-consultation video links?",
        answer:
          "Yes, scheduled video consultation links are automatically sent to patients via WhatsApp and SMS with payment confirmation.",
      },
    ],
    ctaHeadline: "Deliver 5-Star Patient Experiences with Flowzen Healthcare",
  },
  {
    slug: "travel-agency-lead-management-system",
    targetKeyword: "travel agency lead management software and itinerary builder",
    title: "Travel Agency Lead Management CRM & Itinerary Builder | Flowzen",
    metaDescription:
      "Close more holiday packages in less time. Flowzen Travel CRM lets you build day-wise photo itineraries, track flight/hotel supplier rates, and capture leads automatically.",
    category: "Travel & Tourism",
    industry: "Travel",
    summary:
      "An end-to-end travel agency operating system built to automate lead capture from social ads, generate day-wise itineraries, and reconcile supplier cost sheets with zero revenue leakage.",
    keyBenefits: [
      "Build stunning day-wise PDF proposals with destination photos in under 3 minutes",
      "Automatic lead capture from Facebook, Instagram, Google Ads & Website forms",
      "Supplier rate matrix to lock in DMC hotel and transport costs before quoting",
      "Visa document tracker with automated customer reminder checklists",
    ],
    coreCapabilities: [
      {
        heading: "Interactive Visual Proposal Generator",
        detail:
          "Replace plain text emails with beautiful, branded itinerary PDFs featuring day-wise activity breakdowns, hotel ratings, and customized inclusion/exclusion clauses.",
      },
      {
        heading: "Instant Social Ads Webhook Ingestion",
        detail:
          "Connect Meta Lead Ads directly to Flowzen. Leads are immediately allocated to agents based on destination expertise (e.g. Europe, Bali, Dubai, Kashmir).",
      },
      {
        heading: "Vendor Cost & Margin Safeguard",
        detail:
          "Ensure healthy profits on every holiday booking. Flowzen locks supplier cost items, dynamically calculating gross profit margins prior to quote approval.",
      },
    ],
    faqs: [
      {
        question: "Can multiple travel consultants collaborate on the same client file?",
        answer:
          "Yes, team members can leave internal notes, attach vendor vouchers, and see the full communication history for every traveler.",
      },
      {
        question: "Does it support installment payment tracking for holiday bookings?",
        answer:
          "Yes, Flowzen tracks initial deposits, intermediate payment due dates, and final balance clearances with automated WhatsApp reminder links.",
      },
    ],
    ctaHeadline: "Supercharge Your Travel Agency Sales with Flowzen",
  },
  {
    slug: "cloud-erp-for-delhi-ncr-industries",
    targetKeyword: "cloud ERP software for Delhi NCR manufacturing industries",
    title: "Cloud ERP Software for Delhi NCR Manufacturing & MSMEs | Flowzen",
    metaDescription:
      "Affordable, AI-ready cloud ERP software tailored for manufacturing MSMEs in Noida, Greater Noida, Gurgaon, Faridabad, and Delhi NCR. Schedule a consultation.",
    category: "Regional ERP",
    industry: "Manufacturing",
    summary:
      "Purpose-built for regional manufacturing clusters across Delhi NCR, UP, and Haryana. Accelerate factory floor throughput, enforce audit-proof GST compliance, and automate multi-branch logistics.",
    keyBenefits: [
      "Pre-configured for industrial clusters across Ecotech, Udyog Vihar, Manesar, and Okhla",
      "Compliant with Indian e-Invoicing, E-Way bills, and GST ITC reconciliation",
      "Local engineering support and personalized on-premise onboarding",
      "Real-time mobile dashboards for factory owners to monitor daily production and dispatches",
    ],
    coreCapabilities: [
      {
        heading: "Cluster-Specific Workflow Configuration",
        detail:
          "Whether you run an automotive injection molding unit in Manesar or an electronics assembly plant in Greater Noida, Flowzen adapts to your exact production stages.",
      },
      {
        heading: "Raw Material Price Fluctuation Monitoring",
        detail:
          "Track commodity price variances (steel, copper, polymers) and maintain dynamic landed cost calculations for accurate customer invoicing.",
      },
      {
        heading: "Audit-Proof Labor & Shift Tracking",
        detail:
          "Integrated biometric and contractor workforce modules ensure seamless wage calculations, overtime reconciliation, and statutory compliance.",
      },
    ],
    faqs: [
      {
        question: "Can Flowzen be deployed on our local factory server as well as cloud?",
        answer:
          "Yes, we provide both secured cloud hosting on Indian datacenters and on-premise hybrid deployments for maximum operational uptime.",
      },
      {
        question: "What hardware is required for our shop floor workstations?",
        answer:
          "Flowzen runs smoothly on any modern web browser, tablet, or smartphone without demanding heavy server investments.",
      },
    ],
    ctaHeadline: "Modernize Your NCR Industrial Plant with Flowzen ERP",
  },
];
