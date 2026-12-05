export interface BlogSection {
  id: string;
  heading: string;
  subheading?: string;
  content: string;
  image_url?: string;
  image_alt?: string;
  image_caption?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogInternalLink {
  label: string;
  href: string;
  context: string;
}

export interface BlogExternalRef {
  title: string;
  url: string;
  publisher: string;
}

export interface BlogPost {
  id: string | number;
  slug: string;
  title: string;
  h1_heading?: string;
  meta_title: string;
  meta_description: string;
  og_title?: string;
  og_description?: string;
  canonical_url?: string;
  primary_keyword?: string;
  secondary_keywords?: string[];
  long_tail_keywords?: string[];
  semantic_keywords?: string[];
  search_intent?: string;
  target_audience?: string;
  tags?: string[];
  image_prompt?: string;
  featured_image: string;
  featured_image_alt: string;
  author: string;
  category: string;
  published_at: string;
  updated_at?: string;
  read_time: string;
  summary: string;
  content: string;
  sections: BlogSection[];
  conclusion?: string;
  faqs: BlogFaq[];
  internal_links?: BlogInternalLink[];
  external_references?: BlogExternalRef[];
  cta_title?: string;
  cta_description?: string;
  cta_href?: string;
  status: "published" | "draft";
  schema_type: "Article" | "TechArticle" | "BlogPosting";
}

export interface BlogSummaryItem {
  id: string | number;
  slug: string;
  title: string;
  summary: string;
  category: string;
  author: string;
  published_at: string;
  updated_at?: string;
  read_time: string;
  featured_image: string;
  featured_image_alt: string;
  primary_keyword?: string;
  tags?: string[];
  status: "published" | "draft";
  schema_type: "Article" | "TechArticle" | "BlogPosting";
  sections_count: number;
  faqs_count: number;
  word_count: number;
}

function stripHtmlTags(html: string): string {
  return (html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateBlogWordCount(post: BlogPost): number {
  const parts = [
    post.title,
    post.h1_heading || "",
    post.summary,
    stripHtmlTags(post.content),
    ...(post.sections || []).map((s) => `${s.heading} ${s.subheading || ""} ${stripHtmlTags(s.content)}`),
    stripHtmlTags(post.conclusion || ""),
    ...(post.faqs || []).map((f) => `${f.question} ${f.answer}`),
  ];
  const joined = parts.join(" ").trim();
  return joined ? joined.split(/\s+/).length : 0;
}

export function toBlogSummary(post: BlogPost): BlogSummaryItem {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    category: post.category,
    author: post.author,
    published_at: post.published_at,
    updated_at: post.updated_at,
    read_time: post.read_time,
    featured_image: post.featured_image,
    featured_image_alt: post.featured_image_alt,
    primary_keyword: post.primary_keyword,
    tags: post.tags,
    status: post.status,
    schema_type: post.schema_type,
    sections_count: post.sections?.length || 0,
    faqs_count: post.faqs?.length || 0,
    word_count: estimateBlogWordCount(post),
  };
}
