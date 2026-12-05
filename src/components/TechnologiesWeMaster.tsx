"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Code2,
  Server,
  Smartphone,
  Cloud,
  Database,
  ChevronRight,
  Layers,
  Cpu,
  Workflow,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface TechItem {
  name: string;
  badge?: string;
  description?: string;
  iconBg?: string;
  iconSvg?: React.ReactNode;
}

interface TechSubGroup {
  groupTitle: string;
  items: TechItem[];
}

interface TechCategory {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  subGroups: TechSubGroup[];
}

// Brand SVG Icons
const Icons = {
  OpenAI: () => (
    <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.28 9.38a5.95 5.95 0 0 0-.52-4.91 6.04 6.04 0 0 0-6.51-2.9 6.07 6.07 0 0 0-4.63-2.07 6.01 6.01 0 0 0-5.74 4.29 5.99 5.99 0 0 0-3.95 2.87 6.05 6.05 0 0 0 .74 7.15 6 6 0 0 0 .52 4.9 6.04 6.04 0 0 0 6.51 2.91 6.04 6.04 0 0 0 4.63 2.06 6.01 6.01 0 0 0 5.74-4.28 5.99 5.99 0 0 0 3.95-2.88 6.05 6.05 0 0 0-.74-7.14v.01zM13.2 21.68a4.4 4.4 0 0 1-2.94-.85l.15-.08 4.88-2.82a.8.8 0 0 0 .41-.7v-6.88l2.06 1.19a.08.08 0 0 1 .04.06v5.82a4.42 4.42 0 0 1-4.6 4.26zm-8.8-3.77a4.39 4.39 0 0 1-.58-3.02l.15.09 4.88 2.82c.25.14.4.4.4.7v6.88l-2.06-1.19a.08.08 0 0 1-.04-.07v-5.82a4.42 4.42 0 0 1-2.85-.39zm-1.8-8.52a4.4 4.4 0 0 1 2.36-2.17v.17l-.01 5.64a.8.8 0 0 0 .4.7l5.96 3.44-2.06 1.19a.08.08 0 0 1-.08 0l-5.04-2.91a4.42 4.42 0 0 1-1.53-6.06zm14.86-1.6l-4.88-2.82a.8.8 0 0 0-.81 0l-5.96 3.44 2.06 1.19a.08.08 0 0 1 .08 0l5.04 2.91a4.42 4.42 0 0 1 4.47-.72v-.2l-.01-5.64a.8.8 0 0 0-.41-.7l.41.54zm2.39 8.04l-.15-.09-4.88-2.82a.8.8 0 0 0-.41-.7v-6.88l2.06 1.19c.03.02.04.04.04.07v5.82a4.42 4.42 0 0 1 3.34 3.41zM10.8 13.5l-2.22-1.28 2.22-1.28 2.22 1.28-2.22 1.28z" />
    </svg>
  ),
  Meta: () => (
    <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.92 5.03c-1.84 0-3.32 1.07-4.92 3.12-1.6-2.05-3.08-3.12-4.92-3.12C3.21 5.03 0 7.84 0 12.04c0 4.2 3.21 7.01 7.08 7.01 2.29 0 4.02-1.29 5.27-3.15 1.25 1.86 2.98 3.15 5.27 3.15 3.87 0 7.08-2.81 7.08-7.01 0-4.2-3.21-7.01-7.08-7.01zm0 11.23c-1.92 0-3.23-1.39-4.33-3.17 1.15-1.94 2.4-3.27 4.33-3.27 2.14 0 3.85 1.6 3.85 3.82 0 2.22-1.71 3.82-3.85 3.82zM7.08 16.26c-2.14 0-3.85-1.6-3.85-3.82 0-2.22 1.71-3.82 3.85-3.82 1.93 0 3.18 1.33 4.33 3.27-1.1 1.78-2.41 3.17-4.33 3.17z" />
    </svg>
  ),
  Google: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"/>
      <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25A11.96 11.96 0 0 0 0 12c0 1.92.45 3.74 1.25 5.42l4.03-3.15Z"/>
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"/>
    </svg>
  ),
  HuggingFace: () => (
    <span className="text-xl leading-none">🤗</span>
  ),
  Mistral: () => (
    <div className="w-5 h-5 flex flex-col justify-between p-0.5">
      <div className="flex gap-0.5"><div className="w-1.5 h-1.5 bg-orange-500"></div><div className="w-1.5 h-1.5 bg-transparent"></div><div className="w-1.5 h-1.5 bg-orange-500"></div></div>
      <div className="flex gap-0.5"><div className="w-1.5 h-1.5 bg-orange-500"></div><div className="w-1.5 h-1.5 bg-orange-500"></div><div className="w-1.5 h-1.5 bg-orange-500"></div></div>
      <div className="flex gap-0.5"><div className="w-1.5 h-1.5 bg-orange-500"></div><div className="w-1.5 h-1.5 bg-transparent"></div><div className="w-1.5 h-1.5 bg-orange-500"></div></div>
    </div>
  ),
  XAI: () => (
    <div className="w-5 h-5 rounded bg-black flex items-center justify-center text-white font-black text-[10px] border border-slate-700">
      xAI
    </div>
  ),
  TensorFlow: () => (
    <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.478L1.292 10.87zM22.708 5.856L12.46 0v24l4.095-2.378V7.478l6.153 3.392z" />
    </svg>
  ),
  PyTorch: () => (
    <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.723 0a10.978 10.978 0 0 0-3.327.525l1.644 1.643a8.625 8.625 0 1 1-6.108 8.618c0-1.802.584-3.468 1.571-4.832l-1.63-1.63A10.963 10.963 0 0 0 .524 10.786C.524 16.828 5.419 21.723 11.46 21.723a10.938 10.938 0 0 0 10.938-10.937C22.398 4.745 18.067.04 12.723 0zm2.348 4.298a1.644 1.644 0 1 0 0 3.287 1.644 1.644 0 0 0 0-3.287z" />
    </svg>
  ),
  React: () => (
    <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </svg>
  ),
  Nextjs: () => (
    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.99 0C5.372 0 0 5.373 0 12c0 6.628 5.372 12 11.99 12 6.628 0 12.01-5.372 12.01-12 0-6.627-5.382-12-12.01-12zm6.27 18.312l-6.81-8.775v8.775H9.697V5.688h1.753l7.07 9.174V5.688h1.75v12.624h-2.01z" />
    </svg>
  ),
  TypeScript: () => (
    <div className="w-5 h-5 rounded bg-[#3178C6] flex items-center justify-center text-white font-bold text-[10px]">
      TS
    </div>
  ),
  Python: () => (
    <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.928 0c-3.142 0-5.02.39-5.918 1.156-.89.76-.84 1.954-.84 3.73v1.89h6.914v1.037H3.924c-1.84 0-3.324 1.34-3.69 3.167-.428 2.146-.445 3.518 0 5.753.33 1.637 1.488 3.14 3.328 3.14h1.722v-2.316c0-2.053 1.76-3.864 3.863-3.864h6.867c1.71 0 3.097-1.42 3.097-3.166V4.886c0-1.748-1.435-3.04-3.14-3.473-.974-.247-2.67-.413-4.043-.413zm-2.08 1.834c.594 0 1.077.484 1.077 1.08 0 .594-.483 1.077-1.077 1.077a1.08 1.08 0 0 1-1.08-1.078c0-.595.486-1.08 1.08-1.08z" />
      <path d="M12.072 24c3.142 0 5.02-.39 5.918-1.156.89-.76.84-1.954.84-3.73v-1.89h-6.914v-1.037h8.16c1.84 0 3.324-1.34 3.69-3.167.428-2.146.445-3.518 0-5.753-.33-1.637-1.488-3.14-3.328-3.14h-1.722v2.316c0 2.053-1.76 3.864-3.863 3.864H7.995c-1.71 0-3.097 1.42-3.097 3.166v5.794c0 1.748 1.435 3.04 3.14 3.473.974.247 2.67.413 4.043.413zm2.08-1.834c-.594 0-1.077-.484-1.077-1.08 0-.594.483-1.077 1.077-1.077a1.08 1.08 0 0 1 1.08 1.078c0 .595-.486 1.08-1.08 1.08z" fill="#3776AB"/>
    </svg>
  ),
  PHP: () => (
    <div className="w-5 h-5 rounded bg-[#777BB4] flex items-center justify-center text-white font-bold text-[9px]">
      PHP
    </div>
  ),
  Golang: () => (
    <div className="w-5 h-5 rounded bg-[#00ADD8] flex items-center justify-center text-white font-bold text-[9px]">
      GO
    </div>
  ),
  Flutter: () => (
    <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.37zm.006 11.076L7.868 17.53 14.32 24l7.366-.002-6.452-6.452 6.45-6.47h-7.364z" />
    </svg>
  ),
  AWS: () => (
    <svg className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.8 15.8c-2.3 1.7-5.6 2.6-8.5 2.6-4 0-7.6-1.5-10.3-4-.2-.2-.2-.5 0-.7.3-.3.8-.3 1.1 0 2.4 2.2 5.5 3.5 9.1 3.5 2.6 0 5.4-.8 7.5-2.2.3-.2.8-.1 1 .2.3.4.1.8-.2.9zM19.9 14.5c-.3-.4-1.8-.2-2.7 0-.3.1-.3-.2-.1-.4 1.3-1 3.3-.7 3.6-.3.3.4-.1 2.4-1.3 3.5-.2.2-.4.1-.3-.1.5-.7.8-2.3.8-2.7z" />
    </svg>
  ),
  Docker: () => (
    <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.185.185v1.888c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.184.185M23.766 8.44c-.147-.417-.384-.795-.694-1.111l-.037-.037-.052-.053-.06-.051a3.618 3.618 0 00-1.848-.716 3.652 3.652 0 00-2.316.488 6.786 6.786 0 00-.47.382l-.121.111-.137.112a10.983 10.983 0 00-1.42 1.498H.186A.186.186 0 000 9.25v2.833c0 2.277.587 4.195 1.745 5.696 1.156 1.497 2.8 2.457 4.887 2.852 1.05.199 2.164.299 3.308.299 5.86 0 10.988-2.617 12.984-7.46.732-.224 1.464-.672 1.83-1.309.284-.492.408-1.07.359-1.66a3.636 3.636 0 00-.347-2.062" />
    </svg>
  ),
  Postgres: () => (
    <div className="w-5 h-5 rounded bg-[#336791] flex items-center justify-center text-white font-bold text-[9px]">
      PG
    </div>
  ),
  MongoDB: () => (
    <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C12 0 6 5.5 6 12.5C6 16.5 8.5 20.5 12 24C15.5 20.5 18 16.5 18 12.5C18 5.5 12 0 12 0ZM11.5 1.7C11.5 1.7 7.2 6.5 7.2 12.5C7.2 15.5 9 18.5 11.5 21.2V1.7ZM12.5 1.7V21.2C15 18.5 16.8 15.5 16.8 12.5C16.8 6.5 12.5 1.7 12.5 1.7Z" />
    </svg>
  ),
  Redis: () => (
    <div className="w-5 h-5 rounded bg-[#DC382D] flex items-center justify-center text-white font-bold text-[9px]">
      RD
    </div>
  ),
};

const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: Sparkles,
    description: "Frontier LLM inference, local open weights, autonomous RAG agents & vector intelligence.",
    subGroups: [
      {
        groupTitle: "Models & APIs",
        items: [
          { name: "OpenAI", badge: "GPT-4o & o1", iconSvg: <Icons.OpenAI /> },
          { name: "Meta (LLaMA)", badge: "LLaMA 3.3 70B", iconSvg: <Icons.Meta /> },
          { name: "Google Gemini", badge: "Gemini 2.0 Flash", iconSvg: <Icons.Google /> },
          { name: "Hugging Face", badge: "Open Model Hub", iconSvg: <Icons.HuggingFace /> },
          { name: "Mistral AI", badge: "Mistral Large & Codestral", iconSvg: <Icons.Mistral /> },
          { name: "Grok (xAI)", badge: "Real-time Reasoning", iconSvg: <Icons.XAI /> },
        ],
      },
      {
        groupTitle: "AI Frameworks",
        items: [
          { name: "TensorFlow", badge: "Production Deep Learning", iconSvg: <Icons.TensorFlow /> },
          { name: "PyTorch", badge: "Neural Network Architectures", iconSvg: <Icons.PyTorch /> },
          { name: "LangChain", badge: "Autonomous Agent Orchestration", iconSvg: <Workflow className="w-5 h-5 text-emerald-400" /> },
          { name: "Scikit-learn", badge: "Predictive Analytics & ML", iconSvg: <Cpu className="w-5 h-5 text-sky-400" /> },
        ],
      },
      {
        groupTitle: "Vector Databases & RAG",
        items: [
          { name: "Pinecone", badge: "Low-latency Vector Index", iconSvg: <Zap className="w-5 h-5 text-teal-400" /> },
          { name: "ChromaDB", badge: "Open-source Vector Store", iconSvg: <Database className="w-5 h-5 text-amber-400" /> },
          { name: "Milvus", badge: "Distributed Vector Engine", iconSvg: <Layers className="w-5 h-5 text-blue-400" /> },
          { name: "pgvector", badge: "PostgreSQL Native Embeddings", iconSvg: <Icons.Postgres /> },
        ],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Programming Languages",
    icon: Code2,
    description: "Modern, reactive, pixel-perfect user interfaces with lightning performance and SSR.",
    subGroups: [
      {
        groupTitle: "Languages & Core Technologies",
        items: [
          { name: "TypeScript", badge: "Strict Type Safety", iconSvg: <Icons.TypeScript /> },
          { name: "JavaScript (ESNext)", badge: "Dynamic Client Execution", iconSvg: <div className="w-5 h-5 rounded bg-amber-400 text-black font-bold text-[9px] flex items-center justify-center">JS</div> },
          { name: "HTML5 & CSS3", badge: "Semantic Web Core", iconSvg: <div className="w-5 h-5 rounded bg-orange-600 text-white font-bold text-[9px] flex items-center justify-center">H5</div> },
        ],
      },
      {
        groupTitle: "Modern Frameworks & Libraries",
        items: [
          { name: "React 19", badge: "Concurrent Component Tree", iconSvg: <Icons.React /> },
          { name: "Next.js", badge: "SSR, ISR & Server Actions", iconSvg: <Icons.Nextjs /> },
          { name: "Vue.js 3", badge: "Composition API Engine", iconSvg: <div className="w-5 h-5 rounded bg-emerald-500 text-white font-bold text-[9px] flex items-center justify-center">VUE</div> },
          { name: "Angular", badge: "Enterprise Architecture", iconSvg: <div className="w-5 h-5 rounded bg-red-600 text-white font-bold text-[9px] flex items-center justify-center">NG</div> },
        ],
      },
      {
        groupTitle: "Styling & Interaction Design",
        items: [
          { name: "Tailwind CSS", badge: "Utility-first Design System", iconSvg: <div className="w-5 h-5 rounded bg-cyan-500 text-white font-bold text-[9px] flex items-center justify-center">TW</div> },
          { name: "Framer Motion", badge: "60 FPS Hardware Animation", iconSvg: <Sparkles className="w-5 h-5 text-pink-400" /> },
          { name: "Radix & Shadcn UI", badge: "Accessible Headless UI", iconSvg: <ShieldCheck className="w-5 h-5 text-indigo-400" /> },
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Programming Languages",
    icon: Server,
    description: "High-throughput microservices, robust ERP business logic, and resilient APIs.",
    subGroups: [
      {
        groupTitle: "Backend Languages & Runtimes",
        items: [
          { name: "Python", badge: "FastAPI, Django & Celery", iconSvg: <Icons.Python /> },
          { name: "Node.js & Bun", badge: "Event-driven Asynchronous", iconSvg: <div className="w-5 h-5 rounded bg-green-600 text-white font-bold text-[9px] flex items-center justify-center">NODE</div> },
          { name: "PHP 8.4 (Laravel 12)", badge: "Enterprise ERP Engines", iconSvg: <Icons.PHP /> },
          { name: "Go (Golang)", badge: "Ultra-fast Microservices", iconSvg: <Icons.Golang /> },
          { name: "Java & Kotlin", badge: "Spring Boot Microservices", iconSvg: <div className="w-5 h-5 rounded bg-orange-700 text-white font-bold text-[9px] flex items-center justify-center">JAVA</div> },
          { name: "Rust", badge: "Zero-cost Memory Safety", iconSvg: <div className="w-5 h-5 rounded bg-amber-800 text-white font-bold text-[9px] flex items-center justify-center">RS</div> },
        ],
      },
      {
        groupTitle: "Protocols & Integration Standards",
        items: [
          { name: "RESTful & OpenAPI", badge: "Swagger Documented Endpoints", iconSvg: <Server className="w-5 h-5 text-teal-400" /> },
          { name: "GraphQL", badge: "Typed Declarative Queries", iconSvg: <Workflow className="w-5 h-5 text-pink-500" /> },
          { name: "gRPC & Protobuf", badge: "Low-latency Binary RPC", iconSvg: <Zap className="w-5 h-5 text-blue-400" /> },
          { name: "WebSockets & Webhooks", badge: "Real-time Bidirectional Stream", iconSvg: <Layers className="w-5 h-5 text-amber-400" /> },
        ],
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: Smartphone,
    description: "Native & cross-platform apps for field sales, biometric workforce & store POS.",
    subGroups: [
      {
        groupTitle: "Cross-Platform Frameworks",
        items: [
          { name: "Flutter", badge: "Google Dart High-fidelity UI", iconSvg: <Icons.Flutter /> },
          { name: "React Native", badge: "Shared Native Core", iconSvg: <Icons.React /> },
          { name: "Expo", badge: "Rapid Cloud Deployment", iconSvg: <div className="w-5 h-5 rounded bg-black text-white font-bold text-[9px] flex items-center justify-center border border-slate-700">EXP</div> },
          { name: "Kotlin Multiplatform", badge: "Shared Business Logic", iconSvg: <div className="w-5 h-5 rounded bg-purple-600 text-white font-bold text-[9px] flex items-center justify-center">KMP</div> },
        ],
      },
      {
        groupTitle: "Native Mobile OS & Hardware",
        items: [
          { name: "Kotlin & Jetpack Compose", badge: "Modern Native Android", iconSvg: <div className="w-5 h-5 rounded bg-emerald-600 text-white font-bold text-[9px] flex items-center justify-center">AND</div> },
          { name: "Swift & SwiftUI", badge: "Native iOS & iPad Experience", iconSvg: <div className="w-5 h-5 rounded bg-orange-500 text-white font-bold text-[9px] flex items-center justify-center">SWF</div> },
          { name: "Offline Sync (WatermelonDB)", badge: "Store & Forward Sync", iconSvg: <Database className="w-5 h-5 text-cyan-400" /> },
          { name: "GPS Geofencing & Biometrics", badge: "Hardware Field Telemetry", iconSvg: <ShieldCheck className="w-5 h-5 text-emerald-400" /> },
        ],
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: Cloud,
    description: "Automated CI/CD pipelines, container orchestration, and multi-region cloud security.",
    subGroups: [
      {
        groupTitle: "Cloud Hyperscalers",
        items: [
          { name: "Amazon Web Services (AWS)", badge: "EC2, S3, RDS, Lambda, EKS", iconSvg: <Icons.AWS /> },
          { name: "Google Cloud (GCP)", badge: "GKE, Vertex AI, BigQuery", iconSvg: <Icons.Google /> },
          { name: "Microsoft Azure", badge: "AKS, Blob, Cognitive Suite", iconSvg: <div className="w-5 h-5 rounded bg-[#0078D4] text-white font-bold text-[9px] flex items-center justify-center">AZ</div> },
          { name: "Cloudflare", badge: "Edge CDN, Workers & DDoS Shield", iconSvg: <div className="w-5 h-5 rounded bg-orange-500 text-white font-bold text-[9px] flex items-center justify-center">CF</div> },
        ],
      },
      {
        groupTitle: "Containers & Orchestration",
        items: [
          { name: "Docker", badge: "Standard Microservice Containers", iconSvg: <Icons.Docker /> },
          { name: "Kubernetes (K8s)", badge: "Cluster Auto-scaling & Ingress", iconSvg: <div className="w-5 h-5 rounded bg-blue-600 text-white font-bold text-[9px] flex items-center justify-center">K8S</div> },
          { name: "Terraform", badge: "Infrastructure as Code (IaC)", iconSvg: <div className="w-5 h-5 rounded bg-purple-700 text-white font-bold text-[9px] flex items-center justify-center">TF</div> },
          { name: "GitHub Actions", badge: "Zero-downtime Deployment Pipelines", iconSvg: <Workflow className="w-5 h-5 text-indigo-400" /> },
        ],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases / Data Storages",
    icon: Database,
    description: "ACID relational compliance, high-volume document stores, and in-memory caches.",
    subGroups: [
      {
        groupTitle: "Relational Databases (SQL)",
        items: [
          { name: "PostgreSQL", badge: "ACID, JSONB, Timescale & pgvector", iconSvg: <Icons.Postgres /> },
          { name: "MySQL & MariaDB", badge: "Enterprise Transactional Store", iconSvg: <div className="w-5 h-5 rounded bg-[#00758F] text-white font-bold text-[9px] flex items-center justify-center">SQL</div> },
          { name: "SQLite", badge: "Lightweight Embedded Database", iconSvg: <div className="w-5 h-5 rounded bg-[#003B57] text-white font-bold text-[9px] flex items-center justify-center">LT</div> },
        ],
      },
      {
        groupTitle: "NoSQL, Cache & Streaming",
        items: [
          { name: "MongoDB", badge: "Document Storage & Atlas Sharding", iconSvg: <Icons.MongoDB /> },
          { name: "Redis", badge: "Sub-millisecond In-memory Cache", iconSvg: <Icons.Redis /> },
          { name: "Elasticsearch", badge: "Distributed Full-text Search", iconSvg: <div className="w-5 h-5 rounded bg-[#005571] text-white font-bold text-[9px] flex items-center justify-center">ELK</div> },
          { name: "Apache Kafka", badge: "Real-time High-throughput Message Bus", iconSvg: <Layers className="w-5 h-5 text-rose-400" /> },
        ],
      },
    ],
  },
];

export default function TechnologiesWeMaster() {
  const [activeTab, setActiveTab] = useState<string>("ai");

  const currentCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeTab) || TECH_CATEGORIES[0];

  return (
    <section className="py-20 bg-[#070b14] text-white relative overflow-hidden border-t border-b border-slate-900">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0FD4C0]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase text-blue-400 bg-blue-950/60 border border-blue-800/60 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            OUR EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Technologies We{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-[#0FD4C0] bg-clip-text text-transparent">
              Master
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
            We use the right tool for each job, not whatever's trendy. From LLMs and
            vector databases to React and Kotlin.
          </p>
        </div>

        {/* Master Interactive Container */}
        <div className="bg-[#0B1120] rounded-3xl border border-slate-800/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] p-4 sm:p-6 lg:p-8 backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Vertical Navigation Menu */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 px-3 py-1">
                Technology Stacks
              </div>

              {TECH_CATEGORIES.map((category) => {
                const IconComponent = category.icon;
                const isActive = activeTab === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveTab(category.id)}
                    onMouseEnter={() => setActiveTab(category.id)}
                    className={`w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-200 group cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 font-semibold border border-blue-400/30 scale-[1.01]"
                        : "bg-slate-900/60 hover:bg-slate-800/60 text-slate-300 hover:text-white border border-slate-800/60 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-slate-800 text-slate-400 group-hover:text-blue-400"
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-sm tracking-wide font-medium">
                        {category.title}
                      </span>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isActive
                          ? "rotate-90 text-white"
                          : "text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}

              {/* Dynamic Stack Note */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/50 hidden lg:block">
                <div className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Enterprise Grade Architecture
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  All platforms are architected with zero-trust security, containerized CI/CD, and high-availability database replication.
                </p>
              </div>
            </div>

            {/* Right Tech Grid Display Area */}
            <div className="lg:col-span-8 bg-[#070D1E] rounded-2xl border border-slate-800/80 p-5 sm:p-7 min-h-[460px] flex flex-col justify-start">
              {/* Active Category Heading */}
              <div className="border-b border-slate-800/80 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    {currentCategory.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {currentCategory.description}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-md border border-blue-900/50 self-start sm:self-auto">
                  {currentCategory.subGroups.reduce((acc, g) => acc + g.items.length, 0)} Technologies
                </span>
              </div>

              {/* Sub-groups and Grid */}
              <div className="space-y-6 overflow-y-auto max-h-[520px] pr-2 custom-scrollbar">
                {currentCategory.subGroups.map((group, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-300 tracking-wider uppercase">
                      <span className="w-1.5 h-3.5 bg-blue-500 rounded-full" />
                      <span>{group.groupTitle}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {group.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="bg-[#0F172A]/80 hover:bg-[#1E293B]/80 border border-slate-800/80 hover:border-blue-500/50 rounded-xl p-3 sm:p-3.5 flex items-center gap-3.5 transition-all duration-200 group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-blue-500/30 transition-transform">
                            {item.iconSvg || <Cpu className="w-5 h-5 text-blue-400" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors truncate">
                              {item.name}
                            </h4>
                            {item.badge && (
                              <p className="text-[11px] text-slate-400 truncate mt-0.5">
                                {item.badge}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
