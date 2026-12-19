import { catalogItems } from "@/config/catalog";
import type { Market } from "@/lib/geo";

/**
 * Courses mega-menu grouping. Every course, title, summary, duration and level comes from the
 * /programs catalog (config/catalog.ts); this file only decides which category a course sits in.
 */
export type MenuCourse = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  duration: string;
  level: string;
  tag: string;
  flagship: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  icon: "flagship" | "agentic" | "data" | "security" | "leadership";
  courses: MenuCourse[];
};

const GROUPS: { id: string; label: string; blurb: string; icon: MenuCategory["icon"]; slugs: string[] }[] = [
  {
    id: "flagship",
    label: "Flagship programs",
    blurb: "Our four flagship live programs",
    icon: "flagship",
    slugs: ["forward-deployed-ai-engineer", "genai-agentic-ai-engineer", "applied-agentic-ai-certification", "advance-data-engineering-genai"]
  },
  {
    id: "agentic",
    label: "Agentic & GenAI",
    blurb: "Build LLM apps, agents and AI workflows",
    icon: "agentic",
    slugs: ["genai-agentic-ai-engineer", "applied-agentic-ai-certification", "applied-agentic-ai-with-claude", "llmops-ai-evaluation", "genai-at-work"]
  },
  {
    id: "data",
    label: "Data & Analytics",
    blurb: "Data engineering, analytics and data science",
    icon: "data",
    slugs: ["advance-data-engineering-genai", "data-analytics-with-ai", "data-science-ai-genai"]
  },
  {
    id: "security",
    label: "Security",
    blurb: "Cybersecurity and AI security",
    icon: "security",
    slugs: ["cybersecurity-with-ai", "ai-security-secops"]
  },
  {
    id: "leadership",
    label: "Leadership & Product",
    blurb: "AI literacy, product strategy and AI at work",
    icon: "leadership",
    slugs: ["ai-product-strategy-for-leaders", "ai-literacy-responsible-ai", "genai-at-work"]
  }
];

export const FEATURED_SLUG = "forward-deployed-ai-engineer";

export function courseMenu(market: Market): { categories: MenuCategory[]; featured: MenuCourse; total: number } {
  const items = catalogItems(market);
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  const toCourse = (slug: string): MenuCourse | null => {
    const item = bySlug.get(slug);
    if (!item) return null;
    return {
      slug,
      href: item.href ?? `/programs/${slug}`,
      title: item.title,
      summary: item.summary,
      duration: item.duration,
      level: item.level,
      tag: item.tag,
      flagship: Boolean(item.flagship)
    };
  };
  const categories = GROUPS.map((g) => ({
    id: g.id,
    label: g.label,
    blurb: g.blurb,
    icon: g.icon,
    courses: g.slugs.map(toCourse).filter((c): c is MenuCourse => Boolean(c))
  }));
  return { categories, featured: toCourse(FEATURED_SLUG)!, total: items.length };
}
