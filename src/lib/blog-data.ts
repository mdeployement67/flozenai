import { PILLAR_BLOGS } from "./blogs/pillar-blogs";
import type {
  BlogSection,
  BlogFaq,
  BlogInternalLink,
  BlogExternalRef,
  BlogPost,
  BlogSummaryItem,
} from "./blog-types";
import { toBlogSummary, estimateBlogWordCount } from "./blog-types";

export type {
  BlogSection,
  BlogFaq,
  BlogInternalLink,
  BlogExternalRef,
  BlogPost,
  BlogSummaryItem,
};
export { toBlogSummary, estimateBlogWordCount };

// Keep client fallback lightweight (only 4 pillar posts; all 100+ blogs live server-side via blog-server.ts & /api/blogs)
export const INITIAL_BLOG_POSTS: BlogPost[] = PILLAR_BLOGS;

export const STORAGE_BLOG_KEY = "flowzen_dynamic_blogs";
const STORAGE_BLOG_SEED_VER_KEY = "flowzen_dynamic_blogs_ver";
const CURRENT_SEED_VER = "2026-12-03-v2";

export function getStoredBlogs(): BlogPost[] {
  if (typeof window === "undefined") {
    return INITIAL_BLOG_POSTS;
  }
  try {
    const ver = localStorage.getItem(STORAGE_BLOG_SEED_VER_KEY);
    const data = localStorage.getItem(STORAGE_BLOG_KEY);
    if (!data || ver !== CURRENT_SEED_VER) {
      const existing: BlogPost[] = data ? JSON.parse(data) : [];
      const customPosts = Array.isArray(existing)
        ? existing.filter((p) => !INITIAL_BLOG_POSTS.some((seed) => seed.slug === p.slug))
        : [];
      const merged = [...customPosts, ...INITIAL_BLOG_POSTS];
      localStorage.setItem(STORAGE_BLOG_KEY, JSON.stringify(merged));
      localStorage.setItem(STORAGE_BLOG_SEED_VER_KEY, CURRENT_SEED_VER);
      return merged;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BLOG_POSTS;
  } catch {
    return INITIAL_BLOG_POSTS;
  }
}

export function saveStoredBlogs(blogs: BlogPost[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_BLOG_KEY, JSON.stringify(blogs));
  }
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  const blogs = getStoredBlogs();
  return blogs.find((b) => b.slug === slug && b.status === "published") || blogs.find((b) => b.slug === slug);
}
