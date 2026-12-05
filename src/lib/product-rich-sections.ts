import type { ProductItem } from "./seo-data";

export interface RichHeroMockup {
  urlLabel: string;
  liveBadge: string;
  windowTitle: string;
  windowSubtitle: string;
  lifecycleStages: {
    stage: string;
    value: string;
    note: string;
    noteColor: string;
  }[];
  efficiencyHeading: string;
  efficiencyBars: {
    label: string;
    percent: number;
    valueLabel: string;
    barClass: string;
    textClass: string;
  }[];
  recordHeading: string;
  recordItems: {
    label: string;
    dotClass: string;
  }[];
}

export interface RichChaosSection {
  eyebrow: string;
  headlineLines: string[];
  headlineAccent: string;
  description: string;
  fixSummary: string;
  teamTitle: string;
  teamSubtitle: string;
  teamAlert: string;
  floatingAlerts: {
    source: string;
    title: string;
    subtitle: string;
    dotClass: string;
    sourceTextClass: string;
    borderClass: string;
    positionClass: string;
    bounce?: boolean;
  }[];
  stickyNote: string;
}

export interface RichWorkflowCard {
  title: string;
  desc: string;
  icon: string;
}

export interface RichComparisonRow {
  capability: string;
  excel: string;
  generic: string;
  flowzen: string;
}

export interface RichTomorrowBanner {
  eyebrow: string;
  headlineLine1: string;
  headlineAccent: string;
  description: string;
  ctaLabel: string;
  tags: string[];
}

export interface ProductModuleItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  points: string[];
  color: string;
  icon?: string;
}

export interface ProductRichExtension {
  heroMockup: RichHeroMockup;
  chaosSection: RichChaosSection;
  extraModules: ProductModuleItem[];
  workflowCards: RichWorkflowCard[];
  detailedComparison: RichComparisonRow[];
  tomorrowBanner: RichTomorrowBanner;
}

export const PRODUCT_RICH_EXTENSIONS: Record<string, ProductRichExtension> = {
  "manufacturing-erp": {
    heroMockup: {
      urlLabel: "app.flowzen.in/manufacturing-erp",
      liveBadge: "LIVE FACTORY FLOOR",
      windowTitle: "Production to Dispatch, One Ledger",
      windowSubtitle: "Raw material indent to GST E-Way Bill — zero shop floor blind spots",
      lifecycleStages: [
        { stage: "RFQ / Order", value: "340", note: "100% Tracked", noteColor: "text-emerald-400" },
        { stage: "BOM Plan", value: "295", note: "Auto Exploded", noteColor: "text-cyan-400" },
        { stage: "WIP Floor", value: "184", note: "Active Jobs", noteColor: "text-blue-400" },
        { stage: "QC Check", value: "172", note: "99.1% Pass", noteColor: "text-amber-400" },
        { stage: "Dispatched", value: "169", note: "GST E-Way", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "Plant Efficiency & Dispatch Velocity",
      efficiencyBars: [
        {
          label: "Machine OEE Utilization",
          percent: 88,
          valueLabel: "88%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "On-Time Customer Dispatch",
          percent: 96,
          valueLabel: "96%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Work Order",
      recordItems: [
        { label: "Multi-Level BOM & Raw Material Issue", dotClass: "bg-blue-400" },
        { label: "Subcontractor Job-Work Challan Ledger", dotClass: "bg-emerald-400" },
        { label: "Operator Shift Output & QC Rejection Log", dotClass: "bg-amber-400" },
        { label: "IRN E-Invoice, E-Way Bill & Tally Sync", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE FACTORY CHAOS WE REPLACE",
      headlineLines: ["Too many spreadsheets.", "Too many delays."],
      headlineAccent: "Zero shop-floor clarity.",
      description:
        "Purchase doesn't know what stores already have. Production halts for missing bolts. Job-work scrap goes unaccounted. Dispatch scrambles for GST E-Way bills at 7 PM.",
      fixSummary:
        "Flowzen unifies BOM planning, material reservation, machine logs, vendor challans, and 1-click GST dispatch in one real-time manufacturing backbone.",
      teamTitle: "Plant & Production Supervisors",
      teamSubtitle: "Stuck chasing registers, WhatsApp & Tally files",
      teamAlert: "38% Capital Locked in Dead Inventory",
      floatingAlerts: [
        {
          source: "STORES ALERT",
          title: "SS-304 Rod Below Safety Stock",
          subtitle: "WO #4082 halted • Urgent PO needed",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "JOB-WORK CHALLAN",
          title: "CNC Plating Vendor Delay (4 Days)",
          subtitle: "420 pcs pending outward reconciliation",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "SHOP FLOOR WIP",
          title: "Press #4 Unplanned Breakdown",
          subtitle: "Shift B idle 2.5 hrs • Missed target",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "GST DISPATCH DESK",
          title: "E-Way Bill Mismatch on Truck #DL1G",
          subtitle: "Manual Tally re-entry took 45 mins",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "SILOED DEPARTMENTS • COSTLY DELAYS",
    },
    extraModules: [
      {
        id: "jobwork",
        title: "Subcontracting & Job-Work Challans",
        badge: "OUTSOURCING CONTROL",
        desc: "Track every raw component sent to external vendors for plating, heat-treatment, or machining with strict inward reconciliation and scrap caps.",
        points: [
          "GST Form ITC-04 job-work compliance",
          "Pending material at vendor aging report",
          "Allowable wastage vs actual scrap variance",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "RefreshCw",
      },
      {
        id: "quality",
        title: "Incoming & In-Process QC/QA",
        badge: "ZERO DEFECTS",
        desc: "Enforce mandatory inspection checkpoints at GRN inward, semi-finished WIP stages, and pre-dispatch signoff with tolerance charts.",
        points: [
          "Parameter-wise pass/fail inspection logs",
          "Quarantine warehouse auto-isolation",
          "Supplier rejection debit note automation",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "ShieldCheck",
      },
      {
        id: "maintenance",
        title: "Preventive Machine Maintenance",
        badge: "ZERO DOWNTIME",
        desc: "Schedule calendar or run-hour based machine servicing, log spare-part consumption, and calculate asset breakdown MTBF/MTTR.",
        points: [
          "Automated preventive service alerts",
          "Spare parts & consumables stock tracking",
          "Machine-wise downtime & OEE analytics",
        ],
        color: "from-sky-500/20 to-blue-500/20",
        icon: "Settings",
      },
      {
        id: "costing",
        title: "Batch Costing & Variance Engine",
        badge: "PROFIT PER BATCH",
        desc: "Compare planned BOM cost vs actual raw material consumed, machine hours, labor overtime, and power cost for every single batch.",
        points: [
          "Real-time landed material cost calculation",
          "Standard vs actual variance heatmaps",
          "Lot & batch-wise profitability breakdown",
        ],
        color: "from-purple-500/20 to-indigo-500/20",
        icon: "TrendingUp",
      },
      {
        id: "tally-bi",
        title: "Executive BI & Tally Prime Sync",
        badge: "CFO CONSOLE",
        desc: "Real-time production KPIs, pending order backlogs, raw material valuation, and automatic two-way voucher sync with Tally Prime.",
        points: [
          "Two-way Tally Prime GST invoice & ledger sync",
          "Daily CEO WhatsApp production digest",
          "Plant-wise capacity vs backlog forecast",
        ],
        color: "from-blue-500/20 to-cyan-500/20",
        icon: "BarChart3",
      },
      {
        id: "barcode-iot",
        title: "Barcode, RFID & Scale Connectors",
        badge: "HARDWARE READY",
        desc: "Plug in RS232 weighing scales, thermal barcode label printers, and handheld scanners directly to eliminate manual keyboard mistakes.",
        points: [
          "Direct weight capture from digital scales",
          "Batch QR sticker printing at GRN & packing",
          "Handheld mobile stock count auditing",
        ],
        color: "from-orange-500/20 to-amber-500/20",
        icon: "Cpu",
      },
    ],
    workflowCards: [
      {
        title: "Multi-Stage BOM & MRP",
        desc: "Auto-explode nested assemblies, reserve free stock, and trigger purchase indents only for net shortages.",
        icon: "Layers",
      },
      {
        title: "Job-Work & Outward Challans",
        desc: "Track raw parts across heat-treatment, CNC, or galvanizing vendors with automatic returnable challan ledgers.",
        icon: "RefreshCw",
      },
      {
        title: "Live Shop Floor Kiosks",
        desc: "Operators punch job start/stop on tablets or barcode scanners so managers see live WIP across every bay.",
        icon: "Factory",
      },
      {
        title: "3-Way GRN & Vendor Portal",
        desc: "Match PO, gate entry GRN, and supplier GST invoice automatically before accounts approves any payout.",
        icon: "ShieldCheck",
      },
      {
        title: "1-Click E-Invoice & E-Way Bill",
        desc: "Generate NIC IRN QR codes, E-Way bills, packing lists, and WhatsApp LR alerts directly from dispatch.",
        icon: "FileText",
      },
      {
        title: "Lot Traceability & Recalls",
        desc: "Trace any finished serial number right back to raw material heat numbers, vendor batches, and QC inspectors.",
        icon: "Target",
      },
    ],
    detailedComparison: [
      {
        capability: "Multi-Level BOM & Shortage MRP",
        excel: "Broken VLOOKUP formulas & wrong material ordering",
        generic: "Expensive custom add-ons or rigid assembly only",
        flowzen: "Instant multi-level BOM explosion & auto-PO indents",
      },
      {
        capability: "Subcontractor Job-Work Tracking",
        excel: "Paper challan books & untracked vendor scrap loss",
        generic: "No native Indian ITC-04 job-work module",
        flowzen: "End-to-end inward/outward challan & scrap variance tracking",
      },
      {
        capability: "GST E-Invoice & E-Way Bill",
        excel: "Manual portal upload & frequent HSN/distance typos",
        generic: "Third-party connector fees per invoice",
        flowzen: "Built-in 1-click IRN + E-Way Bill with Tally Prime sync",
      },
      {
        capability: "Real-Time Shop Floor WIP",
        excel: "Next-day Excel updates after shift ends",
        generic: "Disconnected accounting-only software",
        flowzen: "Live operator, machine center & QC stage visibility",
      },
      {
        capability: "Implementation Speed & Cost",
        excel: "Free initially, lakhs lost in dead stock & delays",
        generic: "6–12 months rollout + ₹15L+ licensing fees",
        flowzen: "2-week guided go-live at predictable Indian pricing",
      },
    ],
    tomorrowBanner: {
      eyebrow: "BUILT FOR MODERN INDIAN FACTORIES",
      headlineLine1: "Manufacturing moves fast.",
      headlineAccent: "Your ERP should never lag.",
      description:
        "Built for discrete, process, and job-work plants scaling from 1 unit to multi-city factories — with cloud or on-premise deployment.",
      ctaLabel: "Book a Live Plant Walkthrough",
      tags: ["MAKE-TO-ORDER", "MAKE-TO-STOCK", "JOB-WORK ITC-04", "100% GST READY"],
    },
  },

  "healthcare-crm": {
    heroMockup: {
      urlLabel: "app.flowzen.in/healthcare-crm",
      liveBadge: "LIVE OPD & CLINIC HUB",
      windowTitle: "Appointment to Recovery, One Record",
      windowSubtitle: "WhatsApp booking to ABDM EHR & lab reports — zero waiting room chaos",
      lifecycleStages: [
        { stage: "Booking", value: "1,280", note: "WhatsApp Bot", noteColor: "text-emerald-400" },
        { stage: "Check-In", value: "1,190", note: "93% Show Rate", noteColor: "text-cyan-400" },
        { stage: "Consult", value: "1,165", note: "3s EHR Load", noteColor: "text-blue-400" },
        { stage: "Lab / Rx", value: "940", note: "Auto PDF", noteColor: "text-amber-400" },
        { stage: "Recall", value: "812", note: "Repeat Care", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "OPD Flow & Patient Retention Metrics",
      efficiencyBars: [
        {
          label: "Appointment Show-Up Rate",
          percent: 93,
          valueLabel: "93%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "Follow-Up Recall Conversion",
          percent: 76,
          valueLabel: "76%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Patient UHID",
      recordItems: [
        { label: "24h & 2h Automated WhatsApp Confirmations", dotClass: "bg-blue-400" },
        { label: "ICD-10 Digital Prescription & Drug Alerts", dotClass: "bg-emerald-400" },
        { label: "HL7 Lab Order Sync & Auto WhatsApp Reports", dotClass: "bg-amber-400" },
        { label: "TPA Insurance, OPD Token TV & GST Receipts", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE CLINICAL CHAOS WE REPLACE",
      headlineLines: ["Too many no-shows.", "Too many paper files."],
      headlineAccent: "Too much front-desk stress.",
      description:
        "Patients forget follow-up visits. Receptionists spend hours confirming slots on phone calls. Paper prescriptions get lost before the next consult. Lab reports pile up unshared.",
      fixSummary:
        "Flowzen automates WhatsApp booking & reminders, puts every patient's lifetime EHR 1 click away, and delivers lab reports automatically.",
      teamTitle: "Reception & Clinical Care Team",
      teamSubtitle: "Overwhelmed by crowded waiting rooms & registers",
      teamAlert: "38% OPD Revenue Lost to Missed Follow-Ups",
      floatingAlerts: [
        {
          source: "OPD RECEPTION",
          title: "14 Unconfirmed Morning Slots",
          subtitle: "Dr. Sharma waiting • 3 empty slots wasted",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "DIAGNOSTIC LAB",
          title: "Patient Waiting on WhatsApp for CBC",
          subtitle: "PDF sitting un-emailed at lab desk",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "TELE-CONSULT",
          title: "Lost Old Paper Prescription",
          subtitle: "No history of prior dosage or allergies",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "PHARMACY & BILLING",
          title: "TPA Claim Missing Discharge Summary",
          subtitle: "Delayed payout by 19 days",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "NO PAPER REGISTERS • ZERO PATIENT WAIT",
    },
    extraModules: [
      {
        id: "whatsapp-recall",
        title: "24/7 WhatsApp Appointment & Recall Bot",
        badge: "62% FEWER NO-SHOWS",
        desc: "Patients book, reschedule, and confirm slots via WhatsApp without tying up reception phone lines, plus automated post-surgery follow-up campaigns.",
        points: [
          "Automated 24h & 2h pre-visit confirmations",
          "One-tap slot reallocation from waitlist",
          "Chronic care & vaccination due reminders",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "Bell",
      },
      {
        id: "teleconsult",
        title: "Tele-Consultation & Online Payments",
        badge: "REMOTE CARE",
        desc: "Accept UPI fees upfront and trigger encrypted HD video consultation links directly to the patient's WhatsApp before the scheduled slot.",
        points: [
          "Pre-consult Razorpay/UPI fee collection",
          "Instant browser video room (no app install)",
          "Auto-delivery of signed e-prescription PDF",
        ],
        color: "from-sky-500/20 to-blue-500/20",
        icon: "Video",
      },
      {
        id: "pharmacy",
        title: "In-House Pharmacy & Batch Expiry",
        badge: "ZERO EXPIRY LOSS",
        desc: "Auto-populate doctor prescriptions directly onto the pharmacy billing counter while tracking batch numbers, schedules, and near-expiry alerts.",
        points: [
          "Direct Rx-to-pharmacy cart transfer",
          "90-day near-expiry batch alert system",
          "Schedule H / X narcotics audit registers",
        ],
        color: "from-indigo-500/20 to-violet-500/20",
        icon: "Package",
      },
      {
        id: "ipd",
        title: "IPD Ward, Bed & OT Management",
        badge: "HOSPITAL INPATIENT",
        desc: "Manage real-time ward bed occupancy, nursing vitals charts, OT theatre scheduling, and consolidated itemized final discharge billing.",
        points: [
          "Visual floor-wise bed availability matrix",
          "Nursing medication & vitals shift logs",
          "Doctor visit charges & OT package billing",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "HeartPulse",
      },
      {
        id: "queue-tv",
        title: "Smart Token Display & Queue TV",
        badge: "WAITING ROOM UX",
        desc: "Broadcast live OPD token numbers, doctor cabin status, and voice announcements on waiting area Smart TVs to eliminate reception crowding.",
        points: [
          "Doctor-wise live token progression",
          "Priority emergency & senior citizen queue tags",
          "Estimated wait-time SMS updates",
        ],
        color: "from-cyan-500/20 to-teal-500/20",
        icon: "Smartphone",
      },
      {
        id: "doctor-payouts",
        title: "Doctor Revenue Share & Analytics",
        badge: "MULTI-BRANCH BI",
        desc: "Calculate visiting specialist fee splits, procedure commissions, referral doctor payouts, and branch-wise OPD profitability in one click.",
        points: [
          "Automated visiting consultant payout ledger",
          "Referral diagnostic commission tracking",
          "Department & specialty revenue dashboards",
        ],
        color: "from-amber-500/20 to-orange-500/20",
        icon: "BarChart3",
      },
    ],
    workflowCards: [
      {
        title: "WhatsApp Slot Booking Bot",
        desc: "Let patients pick doctors, choose morning/evening slots, and receive automated token numbers 24/7 on WhatsApp.",
        icon: "CalendarCheck",
      },
      {
        title: "3-Second Digital Prescriptions",
        desc: "Specialty templates, voice-to-text clinical notes, and built-in drug interaction checks make consultations 2x faster.",
        icon: "Clipboard",
      },
      {
        title: "HL7 Lab Analyzer Sync",
        desc: "Pull test results directly from Mindray, Erba, and Siemens machines and auto-dispatch QR-verified PDFs.",
        icon: "Cpu",
      },
      {
        title: "ABDM & ABHA Health ID Ready",
        desc: "Create and link patient ABHA IDs cleanly while safeguarding records with AES-256 encryption and audit logs.",
        icon: "ShieldCheck",
      },
      {
        title: "TPA & Cashless Claim Desk",
        desc: "Organize pre-auth forms, diagnostic attachments, and itemized hospital bills to get insurer payouts faster.",
        icon: "FileText",
      },
      {
        title: "Post-Visit Patient Recall Engine",
        desc: "Automatically trigger follow-up checkups, dental cleanings, or health packages at 30, 90, or 180-day intervals.",
        icon: "Users",
      },
    ],
    detailedComparison: [
      {
        capability: "WhatsApp Booking & No-Show Reminders",
        excel: "Manual receptionist calling & missed slots",
        generic: "Expensive SMS add-ons with zero reschedule bot",
        flowzen: "2-way AI WhatsApp confirmations & waitlist auto-fill",
      },
      {
        capability: "Patient EHR & Prescription History",
        excel: "Paper folders & misplaced patient cards",
        generic: "Slow clunky forms taking 5+ mins per patient",
        flowzen: "3-second searchable EHR with specialty templates",
      },
      {
        capability: "Lab & Diagnostic Report Delivery",
        excel: "Patients queue physically for printed sheets",
        generic: "Separate disconnected LIMS software",
        flowzen: "HL7 analyzer sync + instant WhatsApp PDF delivery",
      },
      {
        capability: "Multi-Branch & Doctor Revenue Splits",
        excel: "Dispute-prone Excel payout calculations",
        generic: "Rigid single-clinic licensing",
        flowzen: "Central cloud across branches + automated fee ledgers",
      },
      {
        capability: "ABDM Compliance & Data Security",
        excel: "Zero privacy or backup protection",
        generic: "Foreign servers, non-ABDM schema",
        flowzen: "ABDM-ready Indian cloud or private hospital server",
      },
    ],
    tomorrowBanner: {
      eyebrow: "ENGINEERED FOR INDIAN HEALTHCARE",
      headlineLine1: "Care comes first.",
      headlineAccent: "Paperwork runs itself.",
      description:
        "From single-specialty polyclinics to 200-bed multi-specialty hospitals and diagnostic chains — deliver zero-wait patient journeys.",
      ctaLabel: "Schedule Clinical Demo",
      tags: ["ABDM READY", "MULTI-DOCTOR OPD", "HL7 LAB SYNC", "AES-256 ENCRYPTED"],
    },
  },

  "optical-crm": {
    heroMockup: {
      urlLabel: "app.flowzen.in/optical-crm",
      liveBadge: "LIVE OPTICAL & LAB POS",
      windowTitle: "Eye Exam to Pickup, One Record",
      windowSubtitle: "SPH/CYL/AXIS Rx cards to external lens lab & annual recalls",
      lifecycleStages: [
        { stage: "Eye Exam", value: "890", note: "Digital RX", noteColor: "text-emerald-400" },
        { stage: "Frame Pick", value: "745", note: "Barcode POS", noteColor: "text-cyan-400" },
        { stage: "Lens Lab", value: "610", note: "Live Track", noteColor: "text-blue-400" },
        { stage: "Ready SMS", value: "598", note: "0% Remake", noteColor: "text-amber-400" },
        { stage: "1-Yr Recall", value: "412", note: "45% Repeat", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "Store Conversion & Lab Accuracy",
      efficiencyBars: [
        {
          label: "First-Time Fitting Accuracy",
          percent: 99,
          valueLabel: "99.4%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "Annual Customer Recall Return",
          percent: 45,
          valueLabel: "45%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Optical Job Card",
      recordItems: [
        { label: "Distance/Near SPH, CYL, AXIS, ADD & PD Card", dotClass: "bg-blue-400" },
        { label: "Frame Barcode Scan & Brand Margin Tag", dotClass: "bg-emerald-400" },
        { label: "External Lab Job Sheet (Index & Coating)", dotClass: "bg-amber-400" },
        { label: "Ready-to-Collect WhatsApp & 1-Yr Recall Bot", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE OPTICAL STORE CHAOS WE REPLACE",
      headlineLines: ["Wrong lens readings.", "Lost lab slips."],
      headlineAccent: "Forgotten annual customers.",
      description:
        "Paper optometry cards smudge or disappear. External labs fit the wrong index or PD due to phone misunderstandings. Customers never return after buying because nobody reminds them at 12 months.",
      fixSummary:
        "Flowzen links every eye power card directly to frame barcodes, digital lab job sheets, and automated anniversary WhatsApp recalls.",
      teamTitle: "Optometrists & Store Managers",
      teamSubtitle: "Juggling paper registers, lab calls & Excel POS",
      teamAlert: "12% Margin Lost to Lab Remakes & Stock Gaps",
      floatingAlerts: [
        {
          source: "LENS LAB DESK",
          title: "Job #OP-2914 Missing AXIS Value",
          subtitle: "Paper slip unreadable • 3-day customer delay",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "RETAIL COUNTER",
          title: "Ray-Ban Frame #RB3025 Missing",
          subtitle: "Sold offline without barcode stock deduction",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "CONTACT LENS",
          title: "Monthly Acuvue Batch Expiring",
          subtitle: "18 boxes near expiry • Zero refill alerts sent",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "CUSTOMER RECALL",
          title: "310 Past Buyers Due for Eye Test",
          subtitle: "12 months passed with zero WhatsApp outreach",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "ZERO LAB ERRORS • +45% REPEAT WALK-INS",
    },
    extraModules: [
      {
        id: "optometry-kiosk",
        title: "Ophthalmologist & Optometry Console",
        badge: "CLINICAL OPTICS",
        desc: "Record visual acuity, autorefractometer readings, IPD, lensometry history, and doctor consultation notes cleanly per eye.",
        points: [
          "Comparison with customer's previous power",
          "Progressive, bifocal & blue-cut recommender",
          "Printable branded eye-test certificate",
        ],
        color: "from-cyan-500/20 to-blue-500/20",
        icon: "Eye",
      },
      {
        id: "pos-gst",
        title: "15-Second Optical POS & GST Split",
        badge: "FAST CHECKOUT",
        desc: "Handle optical GST rate splits (5%/12%/18% frames vs lenses), advance booking receipts, balance due tracking, and UPI payment links.",
        points: [
          "Auto-split GST for frames, sunglasses & lenses",
          "Partial advance + delivery balance collection",
          "Instant WhatsApp PDF invoice & warranty card",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "CreditCard",
      },
      {
        id: "vendor-purchase",
        title: "Frame Vendor & Lens Rate Matrix",
        badge: "PURCHASE CONTROL",
        desc: "Maintain brand catalogs (Essilor, Zeiss, Crizal, Titan) with cost vs MRP slabs, supplier payable ledgers, and return-to-vendor memos.",
        points: [
          "Brand-wise gross margin analytics",
          "Slow-moving frame dead-stock alerts",
          "External lab invoice matching against jobs",
        ],
        color: "from-indigo-500/20 to-purple-500/20",
        icon: "Layers",
      },
      {
        id: "contact-lens",
        title: "Contact Lens Subscription & Expiry",
        badge: "RECURRING SALES",
        desc: "Track toric, spherical, and multifocal contact lens boxes with batch expiry warnings and auto-reorder WhatsApp nudges before packs run out.",
        points: [
          "Auto-reminder 7 days before 30/90-day pack ends",
          "Right/Left eye separate box power billing",
          "Stock expiry heatmap by brand & power",
        ],
        color: "from-sky-500/20 to-cyan-500/20",
        icon: "RefreshCw",
      },
      {
        id: "multi-store",
        title: "Multi-Branch Stock & Royalty BI",
        badge: "CHAIN SCALE",
        desc: "Run 2 to 50 optical showrooms with centralized catalog pricing, inter-store frame transfer notes, and store-wise conversion scorecards.",
        points: [
          "Check sibling store stock live during walk-in",
          "Consolidated Tally & GST return export",
          "Staff sales incentive & conversion tracking",
        ],
        color: "from-purple-500/20 to-pink-500/20",
        icon: "Network",
      },
      {
        id: "loyalty-crm",
        title: "Family Profile & Loyalty Wallet",
        badge: "FAMILY CARE",
        desc: "Link parents, kids, and spouse prescriptions under one family account with cashback points redeemable on annual eyewear upgrades.",
        points: [
          "Family-linked prescription directory",
          "Automated birthday & frame-care tips",
          "Configurable loyalty point rules per brand",
        ],
        color: "from-orange-500/20 to-amber-500/20",
        icon: "Users",
      },
    ],
    workflowCards: [
      {
        title: "Digital SPH/CYL/AXIS Cards",
        desc: "Capture distance, near, prism, and pupillary distance in seconds with lifetime historical power comparison.",
        icon: "Eye",
      },
      {
        title: "External Lens Lab Job Tracking",
        desc: "Send error-free job slips to labs, track grinding/fitting milestones, and get alerts if a job crosses SLA.",
        icon: "Settings",
      },
      {
        title: "Barcode Frame Tagging",
        desc: "Print thermal QR/barcode tags with frame model, size, color, and price for effortless 15-second billing.",
        icon: "Package",
      },
      {
        title: "Ready-for-Pickup Automation",
        desc: "Send an automatic WhatsApp alert with pickup balance & store Google Maps pin the moment spectacles pass QC.",
        icon: "Bell",
      },
      {
        title: "1-Year Checkup Recall Campaigns",
        desc: "Turn one-time buyers into lifelong customers with scheduled annual eye-checkup and frame exchange offers.",
        icon: "CalendarCheck",
      },
      {
        title: "Contact Lens Refill Alerts",
        desc: "Predict when monthly or daily packs run low and trigger 1-click WhatsApp reorder links automatically.",
        icon: "RefreshCw",
      },
    ],
    detailedComparison: [
      {
        capability: "Native SPH/CYL/AXIS & PD Rx Cards",
        excel: "Paper slips or unsearchable scanned PDFs",
        generic: "Generic text notes field in billing software",
        flowzen: "Structured optical Rx matrix linked to every order",
      },
      {
        capability: "Lens Lab Fitting & Status Tracking",
        excel: "Endless phone calls to external fitting labs",
        generic: "No lab job-sheet workflow exists",
        flowzen: "Live Ordered -> Fitting -> QC -> Ready WhatsApp pipeline",
      },
      {
        capability: "Advance + Delivery Balance Billing",
        excel: "Messy manual ledger for pending pickups",
        generic: "Single-step retail billing breaks on advance orders",
        flowzen: "Built-in partial token, lab hold & GST balance settlement",
      },
      {
        capability: "Annual Eye Checkup Recall Bot",
        excel: "Zero automated customer follow-up",
        generic: "Manual CSV export & third-party bulk tools",
        flowzen: "Built-in 12-month Rx anniversary WhatsApp recalls",
      },
      {
        capability: "Multi-Branch Frame Inventory",
        excel: "Stock blind spots across showrooms",
        generic: "Separate licenses per store",
        flowzen: "Real-time chain-wide stock visibility & transfers",
      },
    ],
    tomorrowBanner: {
      eyebrow: "PURPOSE-BUILT FOR OPTICIANS",
      headlineLine1: "Sharper vision for patients.",
      headlineAccent: "Sharper margins for your stores.",
      description:
        "Trusted by boutique optometrists, eye hospitals, and fast-growing multi-city optical chains across India.",
      ctaLabel: "Book Optical POS Demo",
      tags: ["SPH/CYL/AXIS RX", "LENS LAB TRACKER", "BARCODE BILLING", "45% REPEAT WALK-INS"],
    },
  },

  "travel-crm": {
    heroMockup: {
      urlLabel: "app.flowzen.in/travel-crm",
      liveBadge: "LIVE TOUR DESK",
      windowTitle: "Inquiry to Boarding Pass, One Record",
      windowSubtitle: "Meta ad inquiry to 3-minute PDF itinerary, margin lock & visa tracking",
      lifecycleStages: [
        { stage: "Ad Leads", value: "3,450", note: "0.2s Sync", noteColor: "text-emerald-400" },
        { stage: "Itineraries", value: "2,180", note: "3-Min PDF", noteColor: "text-cyan-400" },
        { stage: "Confirmed", value: "640", note: "+28% Win", noteColor: "text-blue-400" },
        { stage: "Suppliers", value: "612", note: "Rate Locked", noteColor: "text-amber-400" },
        { stage: "Departed", value: "590", note: "Happy Trips", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "Quote Velocity & Margin Protection",
      efficiencyBars: [
        {
          label: "Under-5-Min Quote Response",
          percent: 91,
          valueLabel: "91%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "Booking Margin Accuracy",
          percent: 98,
          valueLabel: "98%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Traveler File",
      recordItems: [
        { label: "Photo-Rich Day-Wise Branded Itinerary PDF", dotClass: "bg-blue-400" },
        { label: "Hotel, Flight & DMC Net vs Markup Costing", dotClass: "bg-emerald-400" },
        { label: "Passport, Visa & Insurance Document Checklist", dotClass: "bg-amber-400" },
        { label: "Installment Payment Links & Supplier Vouchers", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE AGENCY CHAOS WE REPLACE",
      headlineLines: ["Too many destinations.", "Too many Word docs."],
      headlineAccent: "Too many lost bookings.",
      description:
        "Travelers message 5 agencies at once. Your team spends 45 minutes formatting itineraries in Word while competitors reply first. Supplier exchange-rate swings quietly eat your profit.",
      fixSummary:
        "Flowzen lets consultants build stunning itineraries in 3 minutes, guards supplier margins automatically, and chases installment payments on autopilot.",
      teamTitle: "Holiday Consultants & Ops Desk",
      teamSubtitle: "Buried in Word templates, emails & supplier quotes",
      teamAlert: "54% Travelers Book the Fastest Quote Reply",
      floatingAlerts: [
        {
          source: "META HOLIDAY AD",
          title: "Bali Honeymoon 6N/7D Inquiry",
          subtitle: "Waiting 3 hours for quote • Risk going cold",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "SUPPLIER COSTING",
          title: "AED/INR Rate Fluctuation Alert",
          subtitle: "Dubai hotel net rate exceeded quoted margin",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "VISA OPERATIONS",
          title: "Schengen VFS Slot in 48 Hours",
          subtitle: "2 traveler NOC letters still missing",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "INSTALLMENT DUES",
          title: "₹85,000 Final Balance Overdue",
          subtitle: "Departure in 5 days • Voucher not locked",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "FASTEST QUOTE WINS • ZERO MARGIN LEAK",
    },
    extraModules: [
      {
        id: "group-tours",
        title: "Fixed Departure & Group Tour Manager",
        badge: "SEAT INVENTORY",
        desc: "Block airline seats and hotel room allotments for fixed group departures, track waitlist cabins, and monitor per-departure P&L in real time.",
        points: [
          "Live seat & room block inventory",
          "Rooming list & meal preference exporter",
          "Tour manager manifest & emergency sheet",
        ],
        color: "from-amber-500/20 to-orange-500/20",
        icon: "Users",
      },
      {
        id: "vouchers",
        title: "Hotel, Transfer & Sightseeing Vouchers",
        badge: "OPS AUTOMATION",
        desc: "Auto-generate branded hotel confirmation vouchers, airport pickup cards, and driver contacts bundled into one traveler trip wallet.",
        points: [
          "1-click PDF hotel & cab voucher generator",
          "WhatsApp day-before pickup reminders",
          "Supplier confirmation number tracking",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "FileText",
      },
      {
        id: "payments-tcs",
        title: "Installments, UPI Links & TCS/GST Billing",
        badge: "FINANCE READY",
        desc: "Automate booking token, 50% milestone, and final balance collection with Indian TCS compliance and GST margin-scheme invoices.",
        points: [
          "Automated payment due WhatsApp links",
          "5% / 20% LRS TCS & GST tax computation",
          "Customer vs supplier ledger reconciliation",
        ],
        color: "from-indigo-500/20 to-purple-500/20",
        icon: "CreditCard",
      },
      {
        id: "followup-ai",
        title: "AI WhatsApp Follow-Up & Price Alerts",
        badge: "CONVERSION ENGINE",
        desc: "Automatically follow up on sent itineraries at Day 1, Day 3, and Day 7, answer common destination FAQs, and alert reps when clients open PDFs.",
        points: [
          "Real-time quote view tracking notifications",
          "Automated post-quote WhatsApp nudges",
          "Dormant inquiry seasonal reactivation",
        ],
        color: "from-cyan-500/20 to-blue-500/20",
        icon: "Bot",
      },
      {
        id: "b2b-agents",
        title: "B2B Sub-Agent & Corporate Travel Desk",
        badge: "MULTI-CHANNEL",
        desc: "Empower B2B partner agents to request quotes with custom white-label branding and manage corporate employee travel approvals.",
        points: [
          "White-label PDF quotes for B2B agents",
          "Credit limit & settlement tracking",
          "Corporate GST input credit invoicing",
        ],
        color: "from-sky-500/20 to-indigo-500/20",
        icon: "Briefcase",
      },
      {
        id: "feedback-reviews",
        title: "Post-Trip NPS & Google Review Booster",
        badge: "5-STAR GROWTH",
        desc: "Trigger warm welcome-back messages on return dates that automatically route happy travelers to post 5-star Google reviews.",
        points: [
          "Automated return-day feedback forms",
          "1-tap Google review link routing",
          "Referral voucher generation for past guests",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "Star",
      },
    ],
    workflowCards: [
      {
        title: "3-Minute Visual Itineraries",
        desc: "Pull ready hotel cards, sightseeing descriptions, and flight blocks into stunning branded proposals in minutes.",
        icon: "Sparkles",
      },
      {
        title: "Multi-Currency Costing Guard",
        desc: "Mix USD, EUR, AED, and THB supplier rates with live FX buffers so hidden bank charges never eat your profit.",
        icon: "TrendingUp",
      },
      {
        title: "Destination-Based Lead Routing",
        desc: "Route Europe leads to your Schengen specialist and Bali inquiries to your Southeast Asia desk automatically.",
        icon: "Target",
      },
      {
        title: "Visa Checklist & Upload Portal",
        desc: "Give travelers a private link to upload passports, bank statements, and photos with instant embassy readiness status.",
        icon: "Clipboard",
      },
      {
        title: "Supplier Payables & Vouchers",
        desc: "Track exactly how much is owed to every DMC, cab vendor, and hotel per booking before trip departure.",
        icon: "CreditCard",
      },
      {
        title: "Automated Milestone Nudges",
        desc: "Collect booking tokens and balance payments on time with friendly WhatsApp reminders and embedded Razorpay links.",
        icon: "Bell",
      },
    ],
    detailedComparison: [
      {
        capability: "Day-Wise Branded Itinerary Quotes",
        excel: "45+ mins manual copy-paste in MS Word / Canva",
        generic: "Text-only CRM email templates with no hotel photos",
        flowzen: "3-minute drag-and-drop builder with 120+ templates",
      },
      {
        capability: "Multi-Supplier Costing & Margin Guard",
        excel: "Hidden FX & formula mistakes cut profit silently",
        generic: "No DMC/hotel split costing support",
        flowzen: "Net vs markup calculator with margin floor alerts",
      },
      {
        capability: "Meta & Google Lead Auto-Routing",
        excel: "Manual CSV download every evening",
        generic: "Paid Zapier bridges that break often",
        flowzen: "Sub-0.2s native webhooks routed by destination",
      },
      {
        capability: "Visa Docs & Departure Readiness",
        excel: "Scattered WhatsApp images & lost passports",
        generic: "No traveler document checklist workflow",
        flowzen: "Customer upload portal with expiry & deadline alerts",
      },
      {
        capability: "Payment Milestones & Voucher Desk",
        excel: "Separate Tally entries & manual reminders",
        generic: "No travel voucher generation",
        flowzen: "Automated payment links + branded hotel/cab vouchers",
      },
    ],
    tomorrowBanner: {
      eyebrow: "BUILT FOR MODERN TRAVEL BRANDS",
      headlineLine1: "Every trip is an experience.",
      headlineAccent: "Sell it like one.",
      description:
        "Empowering leisure agencies, honeymoon planners, group tour operators, and DMCs to quote 3.5x faster and protect every rupee of margin.",
      ctaLabel: "See 3-Minute Itinerary Builder",
      tags: ["120+ DESTINATIONS", "3-MIN PDF QUOTES", "FX MARGIN GUARD", "TCS & GST READY"],
    },
  },

  "corporate-sales-crm": {
    heroMockup: {
      urlLabel: "app.flowzen.in/corporate-crm",
      liveBadge: "LIVE B2B PIPELINE",
      windowTitle: "Inquiry to Closed-Won, One Record",
      windowSubtitle: "IndiaMART & Meta capture to AI call scoring & weighted revenue forecast",
      lifecycleStages: [
        { stage: "Captured", value: "9,840", note: "0.2s Sync", noteColor: "text-emerald-400" },
        { stage: "Qualified", value: "4,320", note: "AI Scored", noteColor: "text-cyan-400" },
        { stage: "Proposal", value: "1,650", note: "₹42 Cr Pipe", noteColor: "text-blue-400" },
        { stage: "Negotiation", value: "610", note: "Decision Desk", noteColor: "text-amber-400" },
        { stage: "Closed Won", value: "388", note: "31% Faster", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "Pipeline Discipline & Deal Velocity",
      efficiencyBars: [
        {
          label: "Same-Hour Lead Outreach",
          percent: 94,
          valueLabel: "94%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "Forecast Accuracy (Weighted)",
          percent: 89,
          valueLabel: "89%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Account & Deal",
      recordItems: [
        { label: "IndiaMART, LinkedIn, Meta & Webhooks", dotClass: "bg-blue-400" },
        { label: "1-Click Cloud Calls + AI Audio Transcripts", dotClass: "bg-emerald-400" },
        { label: "Multi-Agent WhatsApp Inbox & Quotes", dotClass: "bg-amber-400" },
        { label: "GPS Field Check-ins & Stall Escalations", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE B2B SALES CHAOS WE REPLACE",
      headlineLines: ["Leads go cold.", "Reps keep data in phones."],
      headlineAccent: "Forecasts are pure guesswork.",
      description:
        "When sales reps quit, client numbers walk out the door. Follow-up promises die in sticky notes. Founders only discover a big deal stalled weeks after competitors closed it.",
      fixSummary:
        "Flowzen centralizes every call recording, WhatsApp thread, quotation, and GPS meeting inside a locked company pipeline you own 100%.",
      teamTitle: "Inside & Field Sales Teams",
      teamSubtitle: "Working out of personal phones & Excel trackers",
      teamAlert: "48% High-Ticket Deals Lost to Slow Follow-Ups",
      floatingAlerts: [
        {
          source: "INDIAMART BUYER",
          title: "Bulk Industrial Order — ₹18.5L",
          subtitle: "Unassigned for 4 hours • Buyer called rival",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "DEAL STALL RISK",
          title: "Enterprise Proposal Quiet 9 Days",
          subtitle: "Zero manager visibility until review meeting",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "PERSONAL PHONE RISK",
          title: "Senior Rep Resigned Today",
          subtitle: "140 WhatsApp buyer chats missing from office",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "FIELD VISIT LOG",
          title: "3 Client Visits Unverified",
          subtitle: "No meeting outcomes or quote status updated",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "OWN EVERY RELATIONSHIP • CLOSE FASTER",
    },
    extraModules: [
      {
        id: "quotations",
        title: "GST Quotation & E-Sign Builder",
        badge: "PROPOSAL DESK",
        desc: "Generate branded B2B quotes with multi-tier discount approval chains, HSN/GST calculation, and 1-click buyer digital acceptance.",
        points: [
          "Approval matrix for custom discounts",
          "PDF quote view & download tracking",
          "Quote-to-Proforma invoice conversion",
        ],
        color: "from-sky-500/20 to-blue-500/20",
        icon: "FileText",
      },
      {
        id: "field-gps",
        title: "Field Sales GPS & Route Tracker",
        badge: "MOBILE FORCE",
        desc: "Track field sales check-ins at client offices with geotagged selfies, voice-to-text meeting minutes, and daily travel expense logs.",
        points: [
          "Verified GPS check-in & check-out stamps",
          "60-second voice note meeting summaries",
          "Beat-route planning & territory heatmaps",
        ],
        color: "from-teal-500/20 to-emerald-500/20",
        icon: "MapPin",
      },
      {
        id: "rbac-security",
        title: "Data Masking & Zero-Export Security",
        badge: "ANTI-LEAKAGE",
        desc: "Hide raw phone numbers with click-to-call masking, block Excel downloads, and audit every view so proprietary buyer lists never leak.",
        points: [
          "Number masking & role-based permissions",
          "Instant lead transfer on rep exit",
          "Full IP & export audit trail logs",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "Lock",
      },
      {
        id: "ai-coaching",
        title: "AI Call Coaching & Deal Alerts",
        badge: "REVENUE AI",
        desc: "AI analyzes every recorded call for pricing objections, competitor mentions, and sentiment, alerting managers before key deals slip.",
        points: [
          "Automated call scorecards per sales rep",
          "Competitor & objection keyword detection",
          "Stalled deal WhatsApp alerts to managers",
        ],
        color: "from-purple-500/20 to-violet-500/20",
        icon: "Bot",
      },
      {
        id: "leaderboards",
        title: "Quota, Incentives & Leaderboards",
        badge: "TEAM VELOCITY",
        desc: "Track monthly revenue targets, call benchmarks, proposal ratios, and automated commission slabs across branches and sales pods.",
        points: [
          "Live rep target vs achievement boards",
          "Daily activity & connect-rate scorecards",
          "Tiered sales commission calculation",
        ],
        color: "from-amber-500/20 to-orange-500/20",
        icon: "TrendingUp",
      },
      {
        id: "renewals",
        title: "Account AMC & Renewal Automation",
        badge: "LTV GROWTH",
        desc: "Never miss an annual contract renewal, AMC upsell, or quarterly client QBR with automated 60/30/7-day renewal pipelines.",
        points: [
          "Automated contract expiry alerts",
          "Cross-sell & upsell opportunity triggers",
          "Customer health & ticket visibility",
        ],
        color: "from-blue-500/20 to-indigo-500/20",
        icon: "RefreshCw",
      },
    ],
    workflowCards: [
      {
        title: "Omnichannel B2B Lead Capture",
        desc: "Pull leads instantaneously from IndiaMART, TradeIndia, JustDial, LinkedIn, Meta, Google Ads, and website forms.",
        icon: "Zap",
      },
      {
        title: "Visual Kanban Pipeline",
        desc: "Drag deals across custom B2B stages with weighted forecast values and color-coded SLA stall indicators.",
        icon: "Layers",
      },
      {
        title: "1-Click Telephony & Recordings",
        desc: "Dial directly from the lead card with cloud recording, masking, and automatic AI call summaries.",
        icon: "Phone",
      },
      {
        title: "Shared WhatsApp Business Inbox",
        desc: "Keep every client WhatsApp conversation inside your official company number — never on personal phones.",
        icon: "Mail",
      },
      {
        title: "GPS Field Visit Check-Ins",
        desc: "Verify outside sales meetings on maps while reps log meeting notes via quick voice dictation.",
        icon: "MapPin",
      },
      {
        title: "Automated Escalation Rules",
        desc: "If a high-value lead sits untouched for 15 minutes or stalls for 7 days, auto-reassign and ping leadership.",
        icon: "Bell",
      },
    ],
    detailedComparison: [
      {
        capability: "IndiaMART, JustDial & Meta Webhooks",
        excel: "Manual portal downloads & slow response",
        generic: "Requires costly third-party connectors",
        flowzen: "Built-in 0.2s Indian lead source webhooks",
      },
      {
        capability: "Cloud Telephony & AI Transcripts",
        excel: "Zero call logs on personal SIM cards",
        generic: "Expensive per-seat telephony add-ons",
        flowzen: "Native 1-click dial, recording & AI call notes",
      },
      {
        capability: "Official WhatsApp Company Inbox",
        excel: "Reps chat on personal WhatsApp & take leads away",
        generic: "Disconnected WhatsApp plugin charges",
        flowzen: "Unified multi-agent WhatsApp Business inbox",
      },
      {
        capability: "Field Sales GPS Check-ins",
        excel: "WhatsApp live location guesswork",
        generic: "Separate field-force app needed",
        flowzen: "Built-in geofenced check-ins & voice notes",
      },
      {
        capability: "Indian Enterprise Pricing & Support",
        excel: "Free upfront, huge deal leakage cost",
        generic: "USD pricing + surprise automation tier hikes",
        flowzen: "Transparent INR pricing + Delhi NCR onboarding",
      },
    ],
    tomorrowBanner: {
      eyebrow: "ENGINEERED FOR HIGH-TICKET B2B",
      headlineLine1: "Pipeline discipline wins deals.",
      headlineAccent: "Scale without chaos.",
      description:
        "Built for industrial distributors, SaaS teams, agencies, and corporate sales organizations closing high-value B2B contracts across India.",
      ctaLabel: "See Live Pipeline & AI Call Scoring",
      tags: ["KANBAN VELOCITY", "CLOUD TELEPHONY", "GPS FIELD SALES", "ZERO LEAKAGE"],
    },
  },

  "hrms-payroll": {
    heroMockup: {
      urlLabel: "app.flowzen.in/hrms-payroll",
      liveBadge: "LIVE PAYROLL & COMPLIANCE",
      windowTitle: "Biometric Punch to Bank Credit, One Record",
      windowSubtitle: "Essl/Hikvision punch sync to 30-min payroll & EPFO ECR filing",
      lifecycleStages: [
        { stage: "Punches", value: "1,420", note: "Live Sync", noteColor: "text-emerald-400" },
        { stage: "Leaves", value: "100%", note: "Auto Rule", noteColor: "text-cyan-400" },
        { stage: "Payroll", value: "28 Min", note: "Zero Error", noteColor: "text-blue-400" },
        { stage: "PF / ESI", value: "ECR", note: "1-Click Gov", noteColor: "text-amber-400" },
        { stage: "Payslips", value: "1,420", note: "WhatsApp", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "HR Automation & Statutory Accuracy",
      efficiencyBars: [
        {
          label: "Statutory Filing Accuracy (PF/ESI/TDS)",
          percent: 100,
          valueLabel: "100%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "HR Admin Time Reduction",
          percent: 87,
          valueLabel: "87%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Employee ID",
      recordItems: [
        { label: "Essl / Hikvision / GPS Geofenced Attendance", dotClass: "bg-blue-400" },
        { label: "Custom CTC, Overtime, Shift & Advance Loans", dotClass: "bg-emerald-400" },
        { label: "EPFO ECR, ESIC, State PT & Form 16 TDS", dotClass: "bg-amber-400" },
        { label: "NEFT Bank Advice + Employee Self-Service App", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE PAYROLL CHAOS WE REPLACE",
      headlineLines: ["Too many Excel sheets.", "Too many punch fixes."],
      headlineAccent: "Too much month-end panic.",
      description:
        "Every month ends in a 3-day scramble: downloading USB files from factory biometric machines, fixing missed punches on WhatsApp, recalculating PF/ESI caps, and answering 100 payslip queries.",
      fixSummary:
        "Flowzen pulls biometric & GPS punches live, runs complex salary & overtime formulas in minutes, generates govt ECR files, and lets staff self-serve.",
      teamTitle: "HR & Accounts Payroll Team",
      teamSubtitle: "Drowning in USB dumps, formulas & compliance stress",
      teamAlert: "2+ Days Wasted Every Month Reconciling Payroll",
      floatingAlerts: [
        {
          source: "BIOMETRIC SYNC",
          title: "Plant-2 Essl Machine USB Pending",
          subtitle: "480 worker punches stuck • Salary delayed",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/50",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "STATUTORY RISK",
          title: "ESIC / PF Due Date Tomorrow",
          subtitle: "Manual ECR formatting error on 12 UANs",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "HR INBOX",
          title: "64 Employees Asking for Payslips",
          subtitle: "Same WhatsApp requests repeated monthly",
          dotClass: "bg-cyan-500",
          sourceTextClass: "text-cyan-400",
          borderClass: "border-cyan-500/40",
          positionClass: "top-6 right-6",
        },
        {
          source: "FIELD STAFF",
          title: "Suspected Buddy Punching Reported",
          subtitle: "No GPS verification on morning clock-ins",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "30-MINUTE PAYROLL • 100% PF/ESI READY",
    },
    extraModules: [
      {
        id: "shift-overtime",
        title: "Shift Rostering & Overtime Engine",
        badge: "FACTORY & RETAIL",
        desc: "Configure rotating shifts, night allowances, grace-minute rules, and 1.5x/2x statutory overtime multipliers without messy manual tracking.",
        points: [
          "Rotating A/B/C shift roster builder",
          "Auto late-mark & half-day deduction rules",
          "Overtime approval workflow for supervisors",
        ],
        color: "from-sky-500/20 to-blue-500/20",
        icon: "Calendar",
      },
      {
        id: "loans-expenses",
        title: "Salary Advances, Loans & Reimbursements",
        badge: "ZERO LEDGER MESS",
        desc: "Approve employee salary advances with automated monthly EMI deductions in payroll, plus receipt-backed field travel expense claims.",
        points: [
          "Auto-EMI payroll recovery for staff loans",
          "Photo receipt upload for travel claims",
          "Per-km & daily allowance rule engine",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "CreditCard",
      },
      {
        id: "recruitment",
        title: "Hiring Pipeline & Digital Onboarding",
        badge: "PAPERLESS JOINING",
        desc: "Track job openings, interview feedback, offer letters, Aadhaar/PAN/UAN KYC uploads, and IT asset issuance before Day 1.",
        points: [
          "Branded offer & appointment letters",
          "Employee self-onboarding KYC portal",
          "Laptop, SIM & uniform asset register",
        ],
        color: "from-purple-500/20 to-indigo-500/20",
        icon: "Users",
      },
      {
        id: "appraisals",
        title: "KRA/KPI Appraisals & Increment Letters",
        badge: "PERFORMANCE",
        desc: "Run quarterly or annual 360-degree reviews, compute merit ratings, and automatically push approved salary revisions into next month's payroll.",
        points: [
          "Role-wise KPI & goal scorecards",
          "Self + manager weighted review cycles",
          "1-click increment letter & arrears sync",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "TrendingUp",
      },
      {
        id: "exit-fnf",
        title: "Exit Clearance & F&F Settlement",
        badge: "CLEAN OFFBOARDING",
        desc: "Automate department clearance checklists, unavailed leave encashment, statutory gratuity, and tax-adjusted Full & Final settlement statements.",
        points: [
          "Auto-calculated 5-year gratuity eligibility",
          "Notice period buyout or recovery math",
          "Asset return & IT clearance signoff",
        ],
        color: "from-cyan-500/20 to-blue-500/20",
        icon: "FileText",
      },
      {
        id: "contractor-wages",
        title: "Contract Labor & Daily Wage Payroll",
        badge: "BLUE-COLLAR READY",
        desc: "Manage permanent staff, daily-wage contract workers, and piece-rate factory operators in one unified compliance platform.",
        points: [
          "Weekly, fortnightly & monthly pay cycles",
          "Piece-rate & contractor bill summary",
          "CLRA statutory register exports",
        ],
        color: "from-amber-500/20 to-orange-500/20",
        icon: "ShieldCheck",
      },
    ],
    workflowCards: [
      {
        title: "Real-Time Biometric Cloud Sync",
        desc: "Pull attendance continuously from Essl, ZKTeco, Matrix, and Hikvision devices across plants without USB pens.",
        icon: "Fingerprint",
      },
      {
        title: "Geofenced Selfie Attendance",
        desc: "Let field teams and remote branches mark clock-in with live GPS radius locks and selfie verification.",
        icon: "MapPin",
      },
      {
        title: "30-Minute Payroll Run",
        desc: "Lock attendance, review overtime & loan EMIs, generate bank NEFT sheets, and dispatch payslips in minutes.",
        icon: "Zap",
      },
      {
        title: "PF, ESIC, PT & Form 16 Automation",
        desc: "Export upload-ready EPFO ECR files, ESIC challans, state Professional Tax, and New/Old regime TDS proofs.",
        icon: "ShieldCheck",
      },
      {
        title: "WhatsApp & Mobile Self-Service",
        desc: "Staff download payslips, check leave balances, and submit tax proofs independently without pinging HR.",
        icon: "Smartphone",
      },
      {
        title: "Automated Gratuity & F&F",
        desc: "Settle departing employees accurately with zero disputes over leave encashment, notice pay, or advances.",
        icon: "FileText",
      },
    ],
    detailedComparison: [
      {
        capability: "Live Biometric + Field GPS Attendance",
        excel: "Manual USB downloads & Excel punch fixes",
        generic: "Expensive third-party hardware middleware",
        flowzen: "Native Essl/ZKTeco push sync + geofenced mobile app",
      },
      {
        capability: "Factory Shifts, Overtime & Piece-Rate",
        excel: "Prone to formula mistakes & union disputes",
        generic: "Built only for 9-to-5 white-collar offices",
        flowzen: "Supports factory shifts, OT multipliers & contract labor",
      },
      {
        capability: "EPFO ECR, ESIC & State PT Files",
        excel: "Hours formatting text files every month",
        generic: "Basic PDFs requiring manual portal entry",
        flowzen: "Upload-ready govt ECR, ESIC & Form 16 exports",
      },
      {
        capability: "Employee Self-Service & Payslips",
        excel: "Manual PDF emailing one-by-one",
        generic: "Clunky portals employees rarely install",
        flowzen: "Instant WhatsApp delivery + zero-friction ESS portal",
      },
      {
        capability: "Deployment & Affordability",
        excel: "Hidden compliance penalty risks",
        generic: "High per-employee SaaS markups",
        flowzen: "Predictable Indian pricing + fast 1-week setup",
      },
    ],
    tomorrowBanner: {
      eyebrow: "BUILT FOR INDIAN WORKFORCES",
      headlineLine1: "Happy teams. Clean audits.",
      headlineAccent: "Zero payroll stress.",
      description:
        "From 50-worker factories to 5,000-employee multi-state enterprises — automate attendance, salaries, and Indian labor compliance end to end.",
      ctaLabel: "Run a Sample Payroll Demo",
      tags: ["BIOMETRIC SYNC", "PF / ESI ECR READY", "GEOFENCED GPS", "FORM 16 & F&F"],
    },
  },

  "real-estate-crm": {
    heroMockup: {
      urlLabel: "app.flowzen.in/real-estate",
      liveBadge: "LIVE RE OVERVIEW",
      windowTitle: "The full lifecycle, one record",
      windowSubtitle: "Lead to registry — zero handover data loss",
      lifecycleStages: [
        { stage: "Marketing", value: "14,420", note: "100% Top", noteColor: "text-emerald-400" },
        { stage: "Pre-Sales", value: "6,150", note: "42% Qual", noteColor: "text-cyan-400" },
        { stage: "Sales", value: "2,100", note: "Visits", noteColor: "text-blue-400" },
        { stage: "Inventory", value: "412", note: "Units Live", noteColor: "text-amber-400" },
        { stage: "Post-Sales", value: "311", note: "Booked", noteColor: "text-emerald-400" },
      ],
      efficiencyHeading: "Stage Conversion Drop-Off",
      efficiencyBars: [
        {
          label: "Lead → Contacted",
          percent: 82,
          valueLabel: "82%",
          barClass: "bg-emerald-500",
          textClass: "text-emerald-400",
        },
        {
          label: "Contacted → Site Visit",
          percent: 34,
          valueLabel: "34%",
          barClass: "bg-cyan-500",
          textClass: "text-cyan-400",
        },
      ],
      recordHeading: "Everything Hangs Off The Lead",
      recordItems: [
        { label: "Calls & Audio Recordings", dotClass: "bg-blue-400" },
        { label: "WhatsApp Thread & Collateral", dotClass: "bg-emerald-400" },
        { label: "Cost Sheet, Token & Unit Hold", dotClass: "bg-amber-400" },
        { label: "Demand Letters & RERA Ledger", dotClass: "bg-purple-400" },
      ],
    },
    chaosSection: {
      eyebrow: "THE CHAOS WE REPLACE",
      headlineLines: ["Too many leads.", "Too many tools."],
      headlineAccent: "Too much to manage.",
      description:
        "Property inquiries come from everywhere. Follow-ups get missed. Site visits are hard to coordinate. Inventory updates create confusion. Your sales team deserves better.",
      fixSummary:
        "Flowzen unifies every portal, call, WhatsApp message, and unit inventory into one automated timeline with sub-0.2s anti-leakage routing.",
      teamTitle: "Sales & Telecalling Team",
      teamSubtitle: "Drowning in disconnected sheets & apps",
      teamAlert: "67% Leads Missed First 15 Mins",
      floatingAlerts: [
        {
          source: "META / IG LEAD",
          title: "+91 98765 43210",
          subtitle: "Looking for 3BHK in Sector 150",
          dotClass: "bg-pink-500",
          sourceTextClass: "text-pink-400",
          borderClass: "border-slate-700/90",
          positionClass: "top-4 left-4",
          bounce: true,
        },
        {
          source: "99ACRES PROPERTY PORTAL",
          title: "₹1.8 Cr Villa Ingestion",
          subtitle: "Ready for weekend site visit",
          dotClass: "bg-amber-500",
          sourceTextClass: "text-amber-400",
          borderClass: "border-slate-700/90",
          positionClass: "bottom-6 left-6",
        },
        {
          source: "WHATSAPP INQUIRY",
          title: "Can you send floor plan?",
          subtitle: "Waiting for response • 42m ago",
          dotClass: "bg-emerald-500",
          sourceTextClass: "text-emerald-400",
          borderClass: "border-emerald-500/50",
          positionClass: "top-6 right-6",
        },
        {
          source: "MAGICBRICKS LEAD",
          title: "Commercial Office Space",
          subtitle: "Budget 4-6 Cr • Call back",
          dotClass: "bg-rose-500",
          sourceTextClass: "text-rose-400",
          borderClass: "border-rose-500/40",
          positionClass: "bottom-8 right-8",
        },
      ],
      stickyNote: "DIFFERENT SOURCES · SAME PROBLEM",
    },
    extraModules: [
      {
        id: "post-sales",
        title: "Post-Sales & Demand Collections",
        badge: "FINANCE & DEMAND",
        desc: "Manage bookings, raise construction-linked demand letters, track customer ledgers, and keep every RERA document audit ready.",
        points: [
          "Automated milestone demand letters",
          "Online payment link generation",
          "Delayed due interest calculation",
        ],
        color: "from-emerald-500/20 to-teal-500/20",
        icon: "CreditCard",
      },
      {
        id: "cx-hub",
        title: "Customer Experience & Buyer Portal",
        badge: "BUYER SELF-SERVICE",
        desc: "Give property buyers a branded self-serve portal for allotment letters, payment schedules, construction photos, and handover tickets.",
        points: [
          "Digital allotment letters & receipts",
          "Live site construction progress gallery",
          "Post-possession helpdesk SLA tracking",
        ],
        color: "from-sky-500/20 to-blue-500/20",
        icon: "ShieldCheck",
      },
      {
        id: "analytics",
        title: "Developer & Project BI Analytics",
        badge: "EXECUTIVE BI",
        desc: "Real-time dashboards for sales velocity, portal ROI, site visit conversion, and project-wise cashflow projections.",
        points: [
          "Site visit to booking ratio tracking",
          "Tower-wise unsold vs booked valuation",
          "Weekly automated CEO WhatsApp digest",
        ],
        color: "from-rose-500/20 to-pink-500/20",
        icon: "BarChart3",
      },
      {
        id: "site-visits",
        title: "Site Visit & Show-Flat Tracking",
        badge: "FIELD VISITS",
        desc: "Automate WhatsApp project location pins, OTP arrival check-ins, and advisor voice notes right at the project site.",
        points: [
          "GPS check-in & visitor OTP badges",
          "Feedback voice note capture on exit",
          "Driver & cab pickup coordination",
        ],
        color: "from-purple-500/20 to-indigo-500/20",
        icon: "MapPin",
      },
    ],
    workflowCards: [
      {
        title: "Lead Management & Ingress",
        desc: "Sub-0.2s webhook capture from 99acres, Magicbricks, Housing, and Meta Ads with anti-leakage routing.",
        icon: "Sparkles",
      },
      {
        title: "Real Estate WhatsApp CRM",
        desc: "1-tap chat and digital brochure dispatch without saving phone numbers via official Meta Cloud API.",
        icon: "Bell",
      },
      {
        title: "Property Inventory & Unit Locks",
        desc: "Live multi-tower unit matrices, 48-hour temporary token locks, and double-booking prevention.",
        icon: "Building2",
      },
      {
        title: "Site Visit & Show-Flat Tracking",
        desc: "Automated WhatsApp location pins, field agent GPS attendance check-in, and voice note visit logs.",
        icon: "MapPin",
      },
      {
        title: "For Brokers & Channel Partners",
        desc: "Mobile call logging, instant collateral sharing, split commission ledgers, and dedicated CP portal.",
        icon: "Users",
      },
      {
        title: "For Builders & Developers",
        desc: "Multi-project telecaller distribution, mandate sales access, and RERA communication compliance logs.",
        icon: "ShieldCheck",
      },
    ],
    detailedComparison: [
      {
        capability: "Portal Ingress (99acres / Magicbricks)",
        excel: "Manual copy-paste from emails (4-8 hr delay)",
        generic: "Paid custom Zapier integration (Breaks often)",
        flowzen: "Built-in sub-0.2s direct webhook & auto-routing",
      },
      {
        capability: "WhatsApp 1-Tap Property Dispatch",
        excel: "Save phone number manually on phone first",
        generic: "Expensive third-party add-ons & manual templates",
        flowzen: "1-tap PDF brochure dispatch without saving numbers",
      },
      {
        capability: "Anti-Leakage Data Masking",
        excel: "Zero protection (agents export sheets)",
        generic: "Enterprise tier only ($100+/user/month)",
        flowzen: "Role-based masking, virtual numbers & audit logs",
      },
      {
        capability: "Multi-Tower Inventory & Unit Hold",
        excel: "Double bookings & outdated whiteboards",
        generic: "Requires complex custom ERP coding",
        flowzen: "Interactive unit matrix with 48-hr token locks",
      },
      {
        capability: "Channel Partner Commission Ledgers",
        excel: "Dispute-prone manual Excel trackers",
        generic: "No native CP portal or broker hierarchy",
        flowzen: "Dedicated CP app portal with transparent payout ledger",
      },
    ],
    tomorrowBanner: {
      eyebrow: "BUILT FOR A BIGGER TOMORROW",
      headlineLine1: "Real estate moves fast.",
      headlineAccent: "So do we.",
      description:
        "The most practical, mobile-first CRM for Indian developers, builders, and channel partner teams — from lead to RERA registry.",
      ctaLabel: "Be part of the journey",
      tags: ["SMART CITIES", "INFRASTRUCTURE", "LAND • PLOTS • TOWERS", "RERA COMPLIANT"],
    },
  },
};

// Map industry slugs -> primary product slug so industry pages inherit full rich product data + domain workflows
export const INDUSTRY_TO_PRODUCT_MAP: Record<string, string> = {
  manufacturing: "manufacturing-erp",
  healthcare: "healthcare-crm",
  optical: "optical-crm",
  travel: "travel-crm",
  "corporate-sales": "corporate-sales-crm",
  hrms: "hrms-payroll",
  "real-estate": "real-estate-crm",
};

export function getMergedModules(product: ProductItem): ProductModuleItem[] {
  const baseModules: ProductModuleItem[] = product.modules || [];
  const ext = PRODUCT_RICH_EXTENSIONS[product.slug];
  if (!ext) {
    return baseModules;
  }

  const seenIds = new Set(baseModules.map((m) => m.id));
  const extra = ext.extraModules.filter((m) => !seenIds.has(m.id));
  return [...baseModules, ...extra];
}
