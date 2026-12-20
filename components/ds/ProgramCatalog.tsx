"use client";
import { NewYearBadge } from "@/components/newyear/NewYearBatch";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowDownToLine, BadgeCheck, Clock3, ArrowRight, ArrowUpRight, BarChart3, Bot, BrainCircuit, Briefcase, CalendarClock, ChevronDown, Database, GraduationCap, LineChart, Lock, Rocket, ShieldCheck, Sparkles, Star, Target, Workflow } from "lucide-react";
import { NEXT_COHORT_SHORT } from "@/config/cohort";
import { PlacementReadyChip, PlacementReadyCompact } from "@/components/ds/PlacementReady";

export type CatalogCategory = "flagship" | "jobs" | "data" | "pro" | "security";

export type CatalogItem = {
  slug: string;
  title: string;
  leadCourse: string;
  brochureHref: string;
  duration: string;
  level: string;
  tag: string;
  summary: string;
  facts: string[];
  categories: CatalogCategory[];
  flagship?: boolean;
  /** Override when the program is not under /programs/<slug>. */
  href?: string;
};

type Icon = React.ComponentType<{ size?: number; "aria-hidden"?: boolean; className?: string }>;
type GroupId = Exclude<CatalogCategory, "flagship">;

/** Category groups under "More programs by category". Job-oriented is first (Deepesh, 30 Nov 2026). */
export const CATALOG_GROUPS: { id: GroupId; label: string; short: string; line: string; icon: Icon }[] = [
  { id: "jobs", label: "Job-oriented programs", short: "Job-oriented", line: "Skills, a portfolio and career support for your job search.", icon: Target },
  { id: "data", label: "Data & AI Engineering", short: "Data & AI Engineering", line: "Analytics, data science and LLMs in production.", icon: Database },
  { id: "pro", label: "AI for Professionals & Leaders", short: "Professionals & Leaders", line: "Use AI well in the role you have. No coding required.", icon: Briefcase },
  { id: "security", label: "Cybersecurity & AI Security", short: "Security", line: "Secure AI apps and use AI in security operations.", icon: ShieldCheck }
];

/** Display order inside the Job-oriented category (Deepesh, 30 Nov 2026). */
export const JOB_ORIENTED_SLUGS = [
  "applied-agentic-ai-with-claude",
  "cybersecurity-with-ai",
  "forward-deployed-ai-engineer",
  "genai-agentic-ai-engineer",
  "advance-data-engineering-genai"
] as const;

const ICONS: Record<string, Icon> = {
  "forward-deployed-ai-engineer": Rocket,
  "genai-agentic-ai-engineer": BrainCircuit,
  "applied-agentic-ai-certification": Bot,
  "applied-agentic-ai-with-claude": Sparkles,
  "advance-data-engineering-genai": Database,
  "llmops-ai-evaluation": Workflow,
  "data-analytics-with-ai": BarChart3,
  "data-science-ai-genai": LineChart,
  "ai-literacy-responsible-ai": GraduationCap,
  "ai-product-strategy-for-leaders": Briefcase,
  "genai-at-work": Sparkles,
  "cybersecurity-with-ai": ShieldCheck,
  "ai-security-secops": Lock
};

function tone(item: Pick<CatalogItem, "categories" | "flagship">) {
  if (item.flagship) return "flag";
  if (item.categories.includes("security")) return "violet";
  if (item.categories.includes("jobs")) return "amber";
  if (item.categories.includes("data")) return "teal";
  return "blue";
}

function itemHref(item: Pick<CatalogItem, "slug" | "href">) {
  return item.href ?? `/programs/${item.slug}`;
}

function programsForGroup(items: CatalogItem[], id: GroupId) {
  const list = items.filter((i) => i.categories.includes(id) && (id === "jobs" || !i.flagship));
  if (id !== "jobs") return list;
  return [...list].sort((a, b) => {
    const ai = JOB_ORIENTED_SLUGS.indexOf(a.slug as (typeof JOB_ORIENTED_SLUGS)[number]);
    const bi = JOB_ORIENTED_SLUGS.indexOf(b.slug as (typeof JOB_ORIENTED_SLUGS)[number]);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}

/** Course thumbnail drawn in the blue/white system: icon, name, duration and level. No photos or logos. */
export function CourseThumb({ item, size = "md" }: { item: Pick<CatalogItem, "slug" | "title" | "duration" | "level" | "categories" | "flagship">; size?: "md" | "lg" }) {
  const I = ICONS[item.slug] ?? Sparkles;
  return (
    <div className={`ds-pthumb ds-pthumb-${tone(item)} ds-pthumb-${size}`} aria-hidden="true">
      <span className="ds-pthumb-icon"><I size={size === "lg" ? 26 : 20} aria-hidden /></span>
      <span className="ds-pthumb-name">{item.title}</span>
      <span className="ds-pthumb-meta"><span>{item.duration}</span><em>{item.level}</em></span>
    </div>
  );
}

function FlagshipCard({ p, ctaPrefix, index }: { p: CatalogItem; ctaPrefix: string; index: number }) {
  const I = ICONS[p.slug] ?? Sparkles;
  const href = `/programs/${p.slug}`;
  return (
    <article className="ds-fcard" data-index={index}>
      <div className="ds-fcard-top">
        <div className="ds-fcard-row">
          <span className="ds-fcard-icon" aria-hidden="true"><I size={22} aria-hidden /></span>
          <span className="ds-fcard-badge"><Star size={11} aria-hidden="true" /> Flagship</span>
        </div>
        <span className="ds-fcard-kicker">{p.tag}</span>
        <NewYearBadge slug={p.slug} className="ny-card-badge" />
        <h4><Link href={href}>{p.title}</Link></h4>
        <span className="ds-fcard-meta"><span><Clock3 size={13} aria-hidden="true" /> {p.duration}</span><em><BadgeCheck size={13} aria-hidden="true" /> Job-ready</em></span>
      </div>
      <div className="ds-fcard-body">
        <p>{p.summary}</p>
        <PlacementReadyCompact slug={p.slug} ctaPrefix={ctaPrefix} />
        <div className="ds-fcard-actions">
          <Link className="ds-btn ds-btn-primary" href={href}>Explore <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <a className="ds-btn ds-btn-ghost" href={p.brochureHref} download data-course={p.leadCourse} data-cta={`${ctaPrefix} - Download Syllabus - ${p.leadCourse}`} aria-label={`Download the ${p.title} syllabus`}><ArrowDownToLine size={16} aria-hidden="true" /> Syllabus</a>
        </div>
      </div>
    </article>
  );
}

/** Desktop/tablet: grid. Mobile (<768px): CSS scroll-snap carousel with dot indicators. */
function FlagshipRow({ items, ctaPrefix }: { items: CatalogItem[]; ctaPrefix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
      setActive(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);
  const go = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  return (
    <>
      <div className="ds-flagship" ref={ref}>
        {items.map((p, i) => <FlagshipCard key={p.slug} p={p} index={i} ctaPrefix={ctaPrefix} />)}
      </div>
      <div className="ds-fdots" role="tablist" aria-label="Flagship programs">
        {items.map((p, i) => (
          <button key={p.slug} type="button" role="tab" aria-selected={active === i} aria-label={`Show ${p.title}`} onClick={() => go(i)}><span /></button>
        ))}
      </div>
    </>
  );
}

function ThumbCard({ p }: { p: CatalogItem }) {
  const I = ICONS[p.slug] ?? Sparkles;
  return (
    <li>
      <Link href={itemHref(p)} className={`ds-tcard ds-tcard-${tone(p)}`}>
        <span className="ds-tcard-thumb" aria-hidden="true">
          <span className="ds-tcard-icon"><I size={28} aria-hidden /></span>
          <small>{p.duration}</small>
        </span>
        <span className="ds-tcard-body">
          <small>{p.tag}</small>
          <b>{p.title}</b>
          <PlacementReadyChip slug={p.slug} />
          <span className="ds-tcard-meta">
            <span className="ds-tcard-level">{p.level}</span>
            <span className="ds-tcard-go">Explore <ArrowRight size={15} aria-hidden="true" /></span>
          </span>
        </span>
      </Link>
    </li>
  );
}

function CategoryGroup({ group, items, open, onToggle }: { group: (typeof CATALOG_GROUPS)[number]; items: CatalogItem[]; open: boolean; onToggle: () => void }) {
  const uid = useId();
  const panelId = `${uid}-panel`;
  const btnId = `${uid}-btn`;
  const GI = group.icon;
  const list = programsForGroup(items, group.id);
  return (
    <section className={`ds-group ds-group-${group.id}${open ? " is-open" : ""}`} aria-label={group.label}>
      <h4 className="ds-group-h">
        <button
          type="button"
          className="ds-group-btn"
          id={btnId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="ds-group-icon" aria-hidden="true"><GI size={20} aria-hidden /></span>
          <span className="ds-group-copy"><b>{group.label}</b><small>{group.line}</small></span>
          <em>{list.length}</em>
          <span className="ds-group-toggle">
            <span className="ds-group-toggle-label">{open ? "Hide programs" : "View programs"}</span>
            <ChevronDown className="ds-group-chevron" size={18} aria-hidden="true" />
          </span>
        </button>
      </h4>
      <div className="ds-group-panel" id={panelId} role="region" aria-labelledby={btnId} aria-hidden={!open} inert={!open || undefined}>
        <div className="ds-group-panel-inner">
          <ul className="ds-tcards">{list.map((p) => <ThumbCard key={p.slug} p={p} />)}</ul>
        </div>
      </div>
    </section>
  );
}

export function ProgramCatalog({ items, ctaPrefix = "Home program card" }: { items: CatalogItem[]; ctaPrefix?: string }) {
  const [cat, setCat] = useState<"all" | GroupId>("all");
  const [open, setOpen] = useState<GroupId | null>(null);
  const flagship = items.filter((i) => i.flagship);
  const groups = CATALOG_GROUPS.filter((g) => cat === "all" || g.id === cat);

  const selectCat = (id: "all" | GroupId) => {
    setCat(id);
    setOpen(id === "all" ? null : id);
  };

  return (
    <div className="ds-catalog">
      <div className="ds-catalog-bar">
        <h3 className="ds-catalog-h">Flagship career programs</h3>
        <span className="ds-catalog-cohort"><CalendarClock size={15} aria-hidden="true" /> Next cohort: {NEXT_COHORT_SHORT}</span>
      </div>
      <FlagshipRow items={flagship} ctaPrefix={ctaPrefix} />

      <div className="ds-catalog-bar ds-catalog-bar-2">
        <h3 className="ds-catalog-h">More programs by category</h3>
        <div className="ds-chips" role="toolbar" aria-label="Filter programs by category">
          <button type="button" className="ds-chip" aria-pressed={cat === "all"} onClick={() => selectCat("all")}>All</button>
          {CATALOG_GROUPS.map((g) => (
            <button key={g.id} type="button" className="ds-chip" aria-pressed={cat === g.id} onClick={() => selectCat(g.id)}>{g.short}</button>
          ))}
        </div>
      </div>
      <div className={`ds-groups${cat === "all" ? "" : " ds-groups-one"}`}>
        {groups.map((g) => (
          <CategoryGroup
            key={g.id}
            group={g}
            items={items}
            open={open === g.id}
            onToggle={() => setOpen((current) => (current === g.id ? null : g.id))}
          />
        ))}
      </div>
    </div>
  );
}
