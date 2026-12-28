import { MetadataRoute } from "next";
import { site } from "@/config/site";
import { approvedGuides } from "@/lib/guides";
import { INTL_COURSE_PATHS } from "@/config/intl-courses";
import { CITIES, TRACKS, cityPath } from "@/config/city-pages";

// Only live pages that should be indexed. Placeholder, noindex, duplicate and redirected URLs are left out on
// purpose (SEO pass 2026-10-26): /corporate-training/* sub-pages (301 to /corporate-training since 2026-10-27), /resources (hub + placeholders), /payment-refund-policy
// (canonical -> /refund-policy), legacy /programs/<slug> pages (301 in next.config.ts), /lp/*, /academy-preview.
const LAST_UPDATED = new Date("2026-10-26");

const pages: { path: string; priority: number; lastModified?: string }[] = [
  { path: "", priority: 1 },
  { path: "/ai-career-webinar", priority: 0.7, lastModified: "2026-12-28" },
  { path: "/programs/genai-agentic-ai-engineer", priority: 0.9 },
  { path: "/programs/advance-data-engineering-genai", priority: 0.9 },
  { path: "/programs/applied-agentic-ai-certification", priority: 0.9 },
  { path: "/programs/forward-deployed-ai-engineer", priority: 0.9, lastModified: "2026-10-31" }, // FDE best-in-class update
  { path: "/programs", priority: 0.7 },
  ...INTL_COURSE_PATHS.map((path) => ({ path, priority: 0.8, lastModified: "2026-11-10" })),
  ...TRACKS.flatMap((t) => CITIES.map((c) => ({ path: cityPath(t.slug, c.slug), priority: 0.6, lastModified: "2026-12-20" }))),
  { path: "/placements", priority: 0.7, lastModified: "2026-11-22" },
  { path: "/applied-agentic-ai-with-claude", priority: 0.8, lastModified: "2026-11-29" }, // US/UK Claude no-code course
  { path: "/resources/interview-prep", priority: 0.6 },
  { path: "/corporate-training", priority: 0.5 },
  { path: "/about", priority: 0.5 },
  { path: "/media", priority: 0.4, lastModified: "2026-12-22" },
  { path: "/contact", priority: 0.5 },
  { path: "/become-a-trainer", priority: 0.3 },
  { path: "/privacy-policy", priority: 0.2, lastModified: "2026-12-18" },
  { path: "/terms", priority: 0.2 },
  { path: "/refund-policy", priority: 0.2 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const core = pages.map(({ path, priority, lastModified }) => ({ url: `${site.url}${path}`, lastModified: lastModified ? new Date(lastModified) : LAST_UPDATED, priority }));
  // Guides: approved only, lastmod from each guide's dateModified (the index uses the newest one).
  if (approvedGuides.length === 0) return core;
  const newest = approvedGuides.map((g) => g.dateModified).sort().at(-1)!;
  return [
    ...core,
    { url: `${site.url}/guides`, lastModified: new Date(newest), priority: 0.6 },
    ...approvedGuides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: new Date(g.dateModified), priority: 0.6 }))
  ];
}
