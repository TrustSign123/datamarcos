import { cohortFor, NEW_YEAR_BATCH } from "@/config/new-year-batch";
import { ArrowRight, Award, BadgeCheck, BookOpen, CalendarClock, FolderKanban, GraduationCap, Users } from "lucide-react";
import {
  PLACEMENT_READY_BADGES,
  PLACEMENT_READY_COHORT,
  PLACEMENT_READY_EYEBROW,
  PLACEMENT_READY_NOTE,
  getPlacementReady
} from "@/config/placement-ready";

const BADGE_ICONS = [Users, GraduationCap, BookOpen, FolderKanban, Award] as const;

type SectionProps = {
  slug: string;
  /** Lead-sheet course value. Falls back to the config value. */
  course?: string;
  ctaPrefix: string;
};

function EnrollCta({ course, ctaPrefix, className, label = "Apply Now" }: {
  course: string;
  ctaPrefix: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={className ?? "ds-btn ds-btn-primary ds-btn-lg"}
      href="#apply"
      data-dm-lead
      data-course={course}
      data-cta={`${ctaPrefix} placement-ready - ${label}`}
    >
      {label} <ArrowRight size={17} aria-hidden="true" />
    </a>
  );
}

/** Full “Be Placement-Ready” section: headline, badges, CTA and stacked roadmap, as on program pages. */
export function PlacementReadySection({ slug, course, ctaPrefix }: SectionProps) {
  const program = getPlacementReady(slug);
  if (!program) return null;
  const lead = course ?? program.course;
  const eyebrow = program.kind === "workplace" ? "Your program roadmap" : PLACEMENT_READY_EYEBROW;

  return (
    <section className="ds-section ds-pr" id="roadmap" aria-labelledby="pr-title">
      <div className="ds-wrap">
        <div className="ds-pr-card">
          <div className="ds-pr-copy">
            <p className="ds-eyebrow">{eyebrow}</p>
            <h2 id="pr-title">{program.headline}</h2>
            <p className="ds-pr-ready">{program.readiness}</p>
            <ul className="ds-pr-badges">
              {PLACEMENT_READY_BADGES.map((badge, i) => {
                const Icon = BADGE_ICONS[i] ?? BadgeCheck;
                return (
                  <li key={badge}>
                    <Icon size={14} aria-hidden="true" />
                    {badge}
                  </li>
                );
              })}
            </ul>
            <div className="ds-pr-actions">
              <EnrollCta course={lead} ctaPrefix={ctaPrefix} />
              <span className="ds-pr-cohort"><CalendarClock size={15} aria-hidden="true" /> {cohortFor(slug).newYear ? `${NEW_YEAR_BATCH.label} · Starts ${cohortFor(slug).short}` : PLACEMENT_READY_COHORT}</span>
            </div>
            <p className="ds-pr-note">{PLACEMENT_READY_NOTE}</p>
          </div>
          <ol className="ds-pr-stack">
            {program.phases.map((phase, i) => (
              <li key={`${phase.when}-${phase.title}`} className={phase.final ? "is-final" : undefined}>
                <span className="ds-pr-num" aria-hidden="true">{phase.final ? <BadgeCheck size={16} /> : String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="ds-pr-when">{phase.when}</p>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Compact stacked roadmap for flagship program cards on the homepage and catalog. */
export function PlacementReadyCompact({ slug, ctaPrefix }: { slug: string; ctaPrefix?: string }) {
  const program = getPlacementReady(slug);
  if (!program) return null;
  return (
    <div className="ds-pr-mini">
      <p className="ds-pr-mini-kicker">{program.kind === "workplace" ? program.headline : `Placement-ready in ${program.durationLabel}`}</p>
      <ol>
        {program.phases.map((phase) => (
          <li key={phase.when} className={phase.final ? "is-final" : undefined}>
            <span>{phase.when}</span>
            <b>{phase.final && program.kind === "placement" ? "Job-ready" : phase.title}</b>
          </li>
        ))}
      </ol>
      {ctaPrefix && (
        <a
          className="ds-pr-mini-apply"
          href={`/programs/${program.slug}#roadmap`}
          data-dm-lead
          data-course={program.course}
          data-cta={`${ctaPrefix} placement-ready compact - Apply Now`}
        >
          Apply Now <ArrowRight size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

/** One-line chip for tighter cards (category mini cards, /programs catalog). */
export function PlacementReadyChip({ slug }: { slug: string }) {
  const program = getPlacementReady(slug);
  if (!program) return null;
  const label = program.kind === "workplace"
    ? `Ready in ${program.durationLabel}`
    : `Placement-ready in ${program.durationLabel}`;
  return <span className="ds-pr-chip"><BadgeCheck size={12} aria-hidden="true" /> {label}</span>;
}
