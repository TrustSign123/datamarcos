import { NEXT_COHORT_ISO, NEXT_COHORT_LONG, NEXT_COHORT_SHORT } from "@/config/cohort";

/**
 * TEMPORARY: "New Year Career Transformation Batch" for Forward Deployed AI Engineer and
 * Generative AI & Agentic AI Engineer only (Deepesh, 21 Dec 2026). Moved to 6 January 2027 (Deepesh, 21 Dec 2026, 11:22 IST).
 *
 * To turn it off: set `enabled: false` below and deploy. It also switches itself off at
 * NEW_YEAR_BATCH.endsAtIso (start of 7 Jan 2027 IST), after which every page falls back to the
 * Pages are rendered per request (root layout is force-dynamic), so the switch-over is immediate.
 */
export const NEW_YEAR_BATCH = {
  enabled: true,
  iso: "2027-01-06",
  short: "6 Jan 2027",
  long: "6 January 2027",
  label: "New Year Career Transformation Batch",
  /** Batch start, 00:00 IST on 6 Jan 2027 (used by the countdown). */
  startsAtIso: "2027-01-06T00:00:00+05:30",
  /** Offer ends at the start of 7 Jan 2027 IST. */
  endsAtIso: "2027-01-07T00:00:00+05:30",
  slugs: ["forward-deployed-ai-engineer", "genai-agentic-ai-engineer"] as readonly string[]
};

export function isNewYearBatchActive(now: number = Date.now()): boolean {
  return NEW_YEAR_BATCH.enabled && now < Date.parse(NEW_YEAR_BATCH.endsAtIso);
}

export function isNewYearCourse(slug: string | undefined | null): boolean {
  return Boolean(slug && NEW_YEAR_BATCH.slugs.includes(slug));
}

export type CohortInfo = { newYear: boolean; iso: string; short: string; long: string; starts: string; card: string };

/** Cohort date for a course slug: the New Year batch for the two courses while active, else the shared date in config/cohort.ts (6 Jan 2027). */
export function cohortFor(slug: string | undefined | null, now: number = Date.now()): CohortInfo {
  if (isNewYearCourse(slug) && isNewYearBatchActive(now)) {
    return {
      newYear: true,
      iso: NEW_YEAR_BATCH.iso,
      short: NEW_YEAR_BATCH.short,
      long: NEW_YEAR_BATCH.long,
      starts: `Starts ${NEW_YEAR_BATCH.short}`,
      card: `Starts ${NEW_YEAR_BATCH.short}`
    };
  }
  return { newYear: false, iso: NEXT_COHORT_ISO, short: NEXT_COHORT_SHORT, long: NEXT_COHORT_LONG, starts: `Starts ${NEXT_COHORT_LONG}`, card: `Starts ${NEXT_COHORT_SHORT}` };
}

/** FAQ answer for "When does the next cohort start?" on a course page. */
export function cohortFaqAnswerFor(slug: string): string {
  const c = cohortFor(slug);
  if (c.newYear) return `The ${NEW_YEAR_BATCH.label} for this program starts on ${c.long}. Exact session days and times are confirmed on a counsellor call.`;
  return `All current batches start on ${NEXT_COHORT_LONG}. Exact session days and times are confirmed on a counsellor call.`;
}

/** Replace the shared cohort date strings inside text that belongs to one of the two courses. */
export function withCourseCohort<T extends string>(slug: string, text: T): T {
  const c = cohortFor(slug);
  if (!c.newYear) return text;
  return text
    .replaceAll(NEXT_COHORT_LONG, c.long)
    .replaceAll(NEXT_COHORT_SHORT, c.short)
    .replaceAll(NEXT_COHORT_ISO, c.iso) as T;
}
