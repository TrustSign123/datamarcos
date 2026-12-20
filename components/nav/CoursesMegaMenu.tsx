"use client";
import { NewYearBadge } from "@/components/newyear/NewYearBatch";

import Link from "next/link";
import { ArrowRight, Bot, CalendarDays, Briefcase, ChevronRight, Database, PhoneCall, ShieldCheck, Sparkles, Star } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { MenuCategory, MenuCourse } from "@/config/course-menu";

const ICONS = {
  flagship: Star,
  agentic: Bot,
  data: Database,
  security: ShieldCheck,
  leadership: Briefcase
} as const;

type Props = {
  categories: MenuCategory[];
  featured: MenuCourse;
  total: number;
  cohortLong: string;
  onNavigate: () => void;
};

function Chips({ course }: { course: MenuCourse }) {
  return (
    <span className="cmm-chips">
      <span className="cmm-chip">{course.duration}</span>
      <span className="cmm-chip cmm-chip-soft">{course.level}</span>
    </span>
  );
}

/**
 * Desktop Courses mega-menu: category rail on the left (hover or arrow keys swaps the pane),
 * course cards plus one featured card on the right, and a footer with the cohort date shown once.
 */
export function CoursesMegaMenu({ categories, featured, total, cohortLong, onNavigate }: Props) {
  const [active, setActive] = useState(0);
  const hoverTimer = useRef<number | undefined>(undefined);
  const railRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const cat = categories[active];

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Hover intent: a short delay before switching, so passing over a category doesn't flicker.
  const hoverCategory = (index: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(index), 90);
  };

  const onRailKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown") next = (index + 1) % categories.length;
    if (event.key === "ArrowUp") next = (index - 1 + categories.length) % categories.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = categories.length - 1;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      document.querySelector<HTMLElement>(`#${CSS.escape(baseId)}-panel a`)?.focus();
      return;
    }
    if (next !== null) {
      event.preventDefault();
      setActive(next);
      railRefs.current[next]?.focus();
    }
  };

  return (
    <div className="cmm" role="region" aria-label="Courses">
      <div className="cmm-body">
        <div className="cmm-rail">
          <p className="cmm-rail-label">Browse by category</p>
          <div role="tablist" aria-orientation="vertical" aria-label="Course categories">
            {categories.map((c, i) => {
              const Icon = ICONS[c.icon];
              return (
                <button
                  key={c.id}
                  ref={(el) => { railRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${c.id}`}
                  aria-selected={i === active}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={i === active ? 0 : -1}
                  className={`cmm-cat${i === active ? " is-active" : ""}`}
                  onMouseEnter={() => hoverCategory(i)}
                  onMouseLeave={() => window.clearTimeout(hoverTimer.current)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onRailKey(e, i)}
                >
                  <span className="cmm-cat-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="cmm-cat-copy"><strong>{c.label}</strong><small>{c.blurb}</small></span>
                  <ChevronRight size={16} className="cmm-cat-arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <button type="button" className="cmm-rail-call" data-dm-lead data-cta="Courses menu - Not sure? Free career call" onClick={onNavigate}>
            <PhoneCall size={16} aria-hidden="true" /> Not sure? Free career call
          </button>
        </div>

        <div className="cmm-pane" role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${cat.id}`}>
          <div className="cmm-pane-head">
            <p className="cmm-pane-title">{cat.label}</p>
            <span className="cmm-pane-count">{cat.courses.length} {cat.courses.length === 1 ? "course" : "courses"}</span>
          </div>
          <div className="cmm-pane-grid">
            <div className="cmm-cards">
              {cat.courses.slice(0, 6).map((course) => (
                <Link key={course.slug} href={course.href} className="cmm-card" onClick={onNavigate}>
                  <span className="cmm-card-tag">{course.tag}</span>
                  <strong className="cmm-card-title">{course.title}</strong>
                  <span className="cmm-card-sum">{course.summary}</span>
                  <NewYearBadge compact slug={course.slug} className="ny-card-badge" />
                  <Chips course={course} />
                  <ArrowRight size={16} className="cmm-card-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link href={featured.href} className="cmm-feature" onClick={onNavigate}>
              <span className="cmm-feature-tag"><Sparkles size={13} aria-hidden="true" /> Flagship program</span>
              <strong>{featured.title}</strong>
              <span className="cmm-feature-sum">{featured.summary}</span>
              <span className="cmm-feature-meta">{featured.duration} · {featured.level}</span>
              <NewYearBadge compact slug={featured.slug} className="ny-card-badge" />
              <span className="cmm-feature-cta">Explore program <ArrowRight size={15} aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </div>

      <div className="cmm-foot">
        <span className="cmm-foot-cohort"><CalendarDays size={15} aria-hidden="true" /> Next cohort starts {cohortLong} · {total} live online courses</span>
        <div className="cmm-foot-links">
          <Link href="/programs" onClick={onNavigate}>All courses <ArrowRight size={14} aria-hidden="true" /></Link>
          <button type="button" className="cmm-foot-cta" data-dm-lead data-cta="Courses menu - Book Free Counselling" onClick={onNavigate}>Book Free Counselling <ArrowRight size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}

/** Mobile drawer: category tabs (accordion-style switch) with course cards, cohort date once. */
export function CoursesMobileMenu({ categories, cohortLong, onNavigate }: Omit<Props, "featured" | "total">) {
  const [active, setActive] = useState(0);
  const cat = categories[active];
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tabsRef.current?.children[active] as HTMLElement | undefined;
    if (el && tabsRef.current) tabsRef.current.scrollTo({ left: Math.max(0, el.offsetLeft - 16), behavior: "smooth" });
  }, [active]);
  return (
    <div className="cmm-m">
      <div ref={tabsRef} className="cmm-m-tabs" role="tablist" aria-label="Course categories">
        {categories.map((c, i) => (
          <button key={c.id} type="button" role="tab" aria-selected={i === active} className={`cmm-m-tab${i === active ? " is-active" : ""}`} onClick={() => setActive(i)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="cmm-m-list" role="tabpanel" aria-label={cat.label}>
        {cat.courses.map((course) => (
          <Link key={course.slug} href={course.href} className="cmm-m-card" onClick={onNavigate}>
            <span className="cmm-card-tag">{course.tag}</span>
            <strong>{course.title}</strong>
            <NewYearBadge compact slug={course.slug} className="ny-card-badge" />
            <Chips course={course} />
          </Link>
        ))}
      </div>
      <p className="cmm-m-cohort">Next cohort starts {cohortLong}</p>
      <div className="cmm-m-links">
        <Link href="/programs" onClick={onNavigate}>All courses <ArrowRight size={14} aria-hidden="true" /></Link>
        <button type="button" data-dm-lead data-cta="Mobile menu - Not sure? Free career call" onClick={onNavigate}>Not sure? Free career call <ArrowRight size={14} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
