/**
 * Lead-capture popup configuration.
 *
 * Submissions go to the Google Apps Script web app deployed from the
 * "Datamarcos Leads" sheet. Set NEXT_PUBLIC_LEAD_ENDPOINT in Vercel
 * (Project → Settings → Environment Variables) or paste the /exec URL into
 * LEAD_ENDPOINT below (the env var wins when set). If both are empty the popup still opens and shows
 * a friendly "please WhatsApp/email us" message on submit.
 */

import { INTL_COURSE_BROCHURES, INTL_COURSES, INTL_LEAD_COURSES } from "@/config/intl-courses";

export const LEAD_ENDPOINT = "https://script.google.com/macros/s/AKfycbyFT9ZQ8oeRL4VKPVOTubWh__GffnEJQ8Fu6svFoQNDtX-0MpQ9sHrNNoSWlUsp6rU/exec";

export const leadEndpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || LEAD_ENDPOINT;

export const LEAD_COURSES = [
  "Generative AI & Agentic AI Engineer",
  "Advance Data Engineering with Applied GenAI & Agentic AI",
  "Applied Agentic AI",
  "Forward Deployed AI Engineer"
] as const;

export const LEAD_NOT_SURE = "Not sure yet";

/** New US/UK course (Nov 2026): Claude-powered, no-code Applied Agentic AI. Separate from the coding "Applied Agentic AI" program. */
export const CLAUDE_COURSE = "Applied Agentic AI with Claude (No-Code)";
export const CLAUDE_COURSE_PATH = "/applied-agentic-ai-with-claude";
export const CLAUDE_COURSE_BROCHURE = "/brochures/Datamarcos_Applied_Agentic_AI_with_Claude_Career_OS_Brochure.pdf";

/** Existing four plus the newer programs. Stored values for the original four stay exact. */
export const ALL_LEAD_COURSES = [...LEAD_COURSES, ...INTL_LEAD_COURSES, CLAUDE_COURSE];

/**
 * Display label for a course. Stored values stay exactly as in LEAD_COURSES so existing sheet rows,
 * filters and the CRM mapping keep matching; only the text shown to visitors is corrected.
 */
export function courseLabel(course: string) {
  return course.replace(/^Advance Data Engineering/, "Advanced Data Engineering");
}

/** Program slug → course name, used to preselect the course on program pages. */
const slugToCourse: Record<string, string> = {
  "genai-agentic-ai-engineer": "Generative AI & Agentic AI Engineer",
  "advance-data-engineering-genai": "Advance Data Engineering with Applied GenAI & Agentic AI",
  "advanced-ai-data-engineering-agentic-ai": "Advance Data Engineering with Applied GenAI & Agentic AI",
  "applied-agentic-ai-certification": "Applied Agentic AI",
  "forward-deployed-ai-engineer": "Forward Deployed AI Engineer",
  "forward-deployed-engineer": "Forward Deployed AI Engineer",
  "forward-deployed-engineering": "Forward Deployed AI Engineer",
  "fde-ai-engineer": "Forward Deployed AI Engineer",
  ...Object.fromEntries(INTL_COURSES.map((course) => [course.slug, course.course]))
};

/**
 * Brochure / syllabus PDF per course. Every link to /brochures/*.pdf on the site is gated by the
 * lead popup (see components/lead/LeadModal.tsx); the file is released only after a successful submit.
 * A course without a file gets a "we'll WhatsApp/email it" success message instead.
 */
export const COURSE_BROCHURES: Record<string, string> = {
  "Generative AI & Agentic AI Engineer": "/brochures/DataMarcos_GenAI_Agentic_AI_Engineer_Brochure.pdf",
  "Advance Data Engineering with Applied GenAI & Agentic AI": "/brochures/datamarcos-advance-data-engineering-genai-brochure.pdf",
  "Applied Agentic AI": "/brochures/DataMarcos_Applied_Agentic_AI_Brochure.pdf",
  "Forward Deployed AI Engineer": "/brochures/Datamarcos_Forward_Deployed_AI_Engineer_Brochure.pdf",
  ...INTL_COURSE_BROCHURES,
  [CLAUDE_COURSE]: CLAUDE_COURSE_BROCHURE
};

/** Older / alternate files that still belong to a course (used to work out the course from a link). */
const extraBrochureCourses: Record<string, string> = {
  "/brochures/Datamarcos_FDE_Program_Landing_Page.pdf": "Forward Deployed AI Engineer",
  "/brochures/Datamarcos_Applied_Agentic_AI_Certification_Brochure.pdf": "Applied Agentic AI"
};

/** Strip a trailing query/hash and map /brochures/intl/... back to the India path. */
export function indiaBrochurePath(href?: string | null) {
  if (!href) return undefined;
  let path = href;
  try { path = new URL(href, "https://www.datamarcos.com").pathname; } catch { /* keep as-is */ }
  path = decodeURIComponent(path);
  if (path.startsWith("/brochures/intl/")) path = "/brochures/" + path.slice("/brochures/intl/".length);
  return path;
}

/** India keeps the original /brochures/*.pdf URLs. International visitors get /brochures/intl/*.pdf. */
export function brochureHrefForMarket(href: string, market: "in" | "intl") {
  const path = indiaBrochurePath(href) || href;
  if (market === "in" || !path.startsWith("/brochures/")) return path;
  return "/brochures/intl/" + path.slice("/brochures/".length);
}

export function brochureForCourse(course?: string, market?: "in" | "intl") {
  const href = course ? COURSE_BROCHURES[course as (typeof LEAD_COURSES)[number]] : undefined;
  if (!href) return undefined;
  return market ? brochureHrefForMarket(href, market) : href;
}

export function courseForBrochure(href?: string | null) {
  const path = indiaBrochurePath(href);
  if (!path) return undefined;
  const match = Object.entries(COURSE_BROCHURES).find(([, file]) => file === path);
  return match ? match[0] : extraBrochureCourses[path];
}

export function courseForSlug(slug?: string) {
  return slug ? slugToCourse[slug] : undefined;
}

/** Works for /programs/<slug>, /lp/<slug>, and the FDE Meta-ads landing page. */
export function courseForPath(pathname: string) {
  if (pathname === "/fde-ai-engineer" || pathname.startsWith("/fde-ai-engineer/")) {
    return courseForSlug("forward-deployed-ai-engineer");
  }
  if (pathname === CLAUDE_COURSE_PATH || pathname.startsWith(CLAUDE_COURSE_PATH + "/")) return CLAUDE_COURSE;
  const match = pathname.match(/^\/(?:programs|lp)\/([^/?#]+)/);
  return courseForSlug(match?.[1]);
}
