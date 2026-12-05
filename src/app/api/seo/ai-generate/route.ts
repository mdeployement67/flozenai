import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export interface AiSeoDraftRecord {
  id: string;
  primary_keyword: string;
  secondary_keywords: string[];
  industry: string;
  product: string;
  audience: string;
  location: string;
  search_intent: string;
  content_type: string;
  target_language: string;
  editorial_status: "draft" | "ai_generated" | "under_review" | "approved" | "published" | "archived";
  suggested_url: string;
  seo_title: string;
  meta_description: string;
  h1_heading: string;
  outline: string[];
  draft_html: string;
  faqs: Array<{ question: string; answer: string }>;
  internal_link_suggestions: string[];
  model_used: string;
  created_at: string;
  approved_at?: string;
}

const DRAFTS_PATH = path.join(process.cwd(), "data", "seo-ai-drafts.json");

async function readDrafts(): Promise<AiSeoDraftRecord[]> {
  try {
    const raw = await fs.readFile(DRAFTS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeDrafts(drafts: AiSeoDraftRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(DRAFTS_PATH), { recursive: true });
  await fs.writeFile(DRAFTS_PATH, JSON.stringify(drafts, null, 2), "utf8");
}

export async function GET() {
  const drafts = await readDrafts();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAi = Boolean(process.env.OPENAI_API_KEY);
  const hasFastApi = Boolean(process.env.AI_BACKEND_URL);

  return NextResponse.json({
    success: true,
    configured: {
      gemini: hasGemini,
      openai: hasOpenAi,
      fastapi: hasFastApi,
    },
    data: drafts,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Editorial approval workflow transition (never auto-publish without human sign-off)
    if (body.action === "updateStatus") {
      const drafts = await readDrafts();
      const idx = drafts.findIndex((d) => d.id === String(body.id || ""));
      if (idx < 0) {
        return NextResponse.json({ success: false, message: "Draft not found" }, { status: 404 });
      }
      const nextStatus = String(body.editorial_status || "under_review") as AiSeoDraftRecord["editorial_status"];
      drafts[idx] = {
        ...drafts[idx],
        editorial_status: nextStatus,
        approved_at: nextStatus === "approved" || nextStatus === "published" ? new Date().toISOString() : drafts[idx].approved_at,
      };
      await writeDrafts(drafts);
      return NextResponse.json({ success: true, data: drafts });
    }

    if (body.action === "deleteDraft") {
      const drafts = await readDrafts();
      const filtered = drafts.filter((d) => d.id !== String(body.id || ""));
      await writeDrafts(filtered);
      return NextResponse.json({ success: true, data: filtered });
    }

    const primaryKeyword = String(body.primary_keyword || "").trim();
    if (!primaryKeyword) {
      return NextResponse.json(
        { success: false, message: "Primary keyword is required." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openAiKey = process.env.OPENAI_API_KEY;
    const fastApiUrl = process.env.AI_BACKEND_URL;

    if (!geminiKey && !openAiKey && !fastApiUrl) {
      return NextResponse.json(
        {
          success: false,
          code: "AI_PROVIDER_UNCONFIGURED",
          message:
            "Set GEMINI_API_KEY, OPENAI_API_KEY, or AI_BACKEND_URL in server environment variables to invoke live AI generation. Never fabricate AI output without an active backend.",
        },
        { status: 503 }
      );
    }

    const secondaryKeywords = Array.isArray(body.secondary_keywords)
      ? body.secondary_keywords.map(String)
      : String(body.secondary_keywords || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
    const industry = String(body.industry || "General B2B");
    const product = String(body.product || "CRM & ERP");
    const audience = String(body.audience || "Indian SMB & Enterprise Decision Makers");
    const location = String(body.location || "India");
    const searchIntent = String(body.search_intent || "Commercial Investigation");
    const contentType = String(body.content_type || "Blog Guide");
    const targetLanguage = String(body.target_language || "English (en-IN)");

    const prompt = `You are a Principal B2B SaaS Technical SEO writer. Output strict valid JSON only with keys: suggested_url, seo_title, meta_description, h1_heading, outline (array of 6 headings), draft_html (structured H2/H3/p/table HTML), faqs (array of 5 {question, answer}), internal_link_suggestions (array of routes). Rules: NO fabricated statistics, NO fake customer testimonials or invented pricing. Topic: primary_keyword="${primaryKeyword}", secondary_keywords=${JSON.stringify(secondaryKeywords)}, industry="${industry}", product="${product}", audience="${audience}", location="${location}", search_intent="${searchIntent}", content_type="${contentType}", language="${targetLanguage}".`;

    let parsedAi: Record<string, unknown> | null = null;
    let modelUsed = "external-ai";

    if (fastApiUrl) {
      const resp = await fetch(`${fastApiUrl.replace(/\/+$/, "")}/seo/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, ...body }),
      });
      if (!resp.ok) {
        return NextResponse.json(
          { success: false, message: `AI Backend error (${resp.status})` },
          { status: 502 }
        );
      }
      parsedAi = await resp.json();
      modelUsed = "python-fastapi-ai";
    } else if (geminiKey) {
      modelUsed = "gemini-2.5-flash";
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelUsed}:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (!resp.ok) {
        return NextResponse.json(
          { success: false, message: `Gemini API HTTP ${resp.status}` },
          { status: 502 }
        );
      }
      const data = await resp.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
      parsedAi = JSON.parse(text);
    } else if (openAiKey) {
      modelUsed = "gpt-4o-mini";
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: modelUsed,
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!resp.ok) {
        return NextResponse.json(
          { success: false, message: `OpenAI API HTTP ${resp.status}` },
          { status: 502 }
        );
      }
      const data = await resp.json();
      parsedAi = JSON.parse(data?.choices?.[0]?.message?.content || "{}");
    }

    const record: AiSeoDraftRecord = {
      id: `ai-${Date.now()}`,
      primary_keyword: primaryKeyword,
      secondary_keywords: secondaryKeywords,
      industry,
      product,
      audience,
      location,
      search_intent: searchIntent,
      content_type: contentType,
      target_language: targetLanguage,
      editorial_status: "ai_generated",
      suggested_url:
        String(parsedAi?.suggested_url || "") ||
        `/blog/${primaryKeyword.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      seo_title: String(parsedAi?.seo_title || primaryKeyword),
      meta_description: String(parsedAi?.meta_description || ""),
      h1_heading: String(parsedAi?.h1_heading || primaryKeyword),
      outline: Array.isArray(parsedAi?.outline) ? parsedAi.outline.map(String) : [],
      draft_html: String(parsedAi?.draft_html || ""),
      faqs: Array.isArray(parsedAi?.faqs)
        ? (parsedAi.faqs as Array<{ question: string; answer: string }>)
        : [],
      internal_link_suggestions: Array.isArray(parsedAi?.internal_link_suggestions)
        ? parsedAi.internal_link_suggestions.map(String)
        : ["/features", "/pricing", "/contact"],
      model_used: modelUsed,
      created_at: new Date().toISOString(),
    };

    const drafts = await readDrafts();
    const updated = [record, ...drafts].slice(0, 100);
    await writeDrafts(updated);

    return NextResponse.json({ success: true, data: updated, created: record });
  } catch (err) {
    console.error("AI SEO generate failed:", err);
    return NextResponse.json(
      { success: false, message: "AI generation error." },
      { status: 500 }
    );
  }
}
