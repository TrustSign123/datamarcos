import { Sparkles } from "lucide-react";
import { NEW_YEAR_BATCH, cohortFor } from "@/config/new-year-batch";
import { NewYearCountdown } from "./NewYearCountdown";
import "./new-year-batch.css";

export const NEW_YEAR_COPY = {
  badge: NEW_YEAR_BATCH.label,
  headline: "Start 2027 as an AI engineer.",
  subline: `${NEW_YEAR_BATCH.label} for Forward Deployed AI Engineer and Generative AI & Agentic AI Engineer starts ${NEW_YEAR_BATCH.short}. Begin the new year building real AI systems with live mentors.`,
  short: `${NEW_YEAR_BATCH.label} · Starts ${NEW_YEAR_BATCH.short}`
};

/** Small ribbon for cards of the two courses. Renders nothing when the offer is off. */
export function NewYearBadge({ slug, className = "", compact = false }: { slug: string; className?: string; compact?: boolean }) {
  if (!cohortFor(slug).newYear) return null;
  return (
    <span className={`ny-badge ${className}`.trim()}>
      <Sparkles size={12} aria-hidden="true" /> {compact ? "New Year Batch" : NEW_YEAR_BATCH.label} · Starts {NEW_YEAR_BATCH.short}
    </span>
  );
}

/** Banner for the two course pages and their city pages. */
export function NewYearBanner({ slug, ctaCourse, source }: { slug: string; ctaCourse: string; source: string }) {
  if (!cohortFor(slug).newYear) return null;
  return (
    <aside className="ny-banner" aria-label={NEW_YEAR_BATCH.label}>
      <div className="ny-banner-copy">
        <span className="ny-badge ny-badge-onbanner"><Sparkles size={12} aria-hidden="true" /> {NEW_YEAR_BATCH.label}</span>
        <p className="ny-banner-title">{NEW_YEAR_COPY.headline}</p>
        <p className="ny-banner-sub">
          Join the {NEW_YEAR_BATCH.label}, starting <strong>{NEW_YEAR_BATCH.long}</strong>. Live, mentor-led classes, real projects and placement support.
        </p>
        <NewYearCountdown targetIso={NEW_YEAR_BATCH.startsAtIso} />
      </div>
      <button type="button" className="ny-banner-btn" data-dm-lead data-course={ctaCourse} data-cta={`${source}-newyear`}>
        Book a free counselling call
      </button>
    </aside>
  );
}

