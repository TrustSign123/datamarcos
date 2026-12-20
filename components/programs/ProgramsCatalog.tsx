"use client";
import { cohortFor, NEW_YEAR_BATCH } from "@/config/new-year-batch";
import { NewYearBadge } from "@/components/newyear/NewYearBatch";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { programs } from "@/config/programs";
import { intlProgramCards } from "@/config/intl-courses";
import { NEXT_COHORT_LONG, NEXT_COHORT_STARTS } from "@/config/cohort";
import { PlacementReadyChip } from "@/components/ds/PlacementReady";

// Current course pages only. Legacy slugs in config/programs.ts are 301-redirected (next.config.ts) and dormant FDE
// slugs redirect to the single FDE page, so they are not listed (SEO pass 2026-10-26).
const currentSlugs = new Set(["genai-agentic-ai-engineer", "advance-data-engineering-genai", "forward-deployed-ai-engineer"]);
const currentPrograms = programs.filter((program) => currentSlugs.has(program.slug));

export function ProgramsCatalog() {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("");
  const [level, setLevel] = useState("");
  const [format, setFormat] = useState("");
  const [audience, setAudience] = useState("");
  const [delivery, setDelivery] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setTechnology(new URLSearchParams(window.location.search).get("technology") || "");
  }, []);

  const filtered = useMemo(() => currentPrograms.filter((program) => {
    const blob = `${program.title} ${program.description} ${program.technologies.join(" ")}`.toLowerCase();
    return (!query || blob.includes(query.toLowerCase())) &&
      (!technology || program.category.includes(technology) || program.technologies.some((t) => t.includes(technology))) &&
      (!level || program.level.includes(level)) &&
      (!format || program.format.includes(format)) &&
      (!audience || program.audience.includes(audience)) &&
      (!delivery || program.delivery.includes(delivery)) &&
      (!status || program.status === status);
  }), [query, technology, level, format, audience, delivery, status]);

  const visibleNew = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return intlProgramCards.filter((course) => {
      if (!needle) return true;
      const blob = `${course.title} ${course.fullTitle} ${course.summary} ${course.whoFor} ${course.tag} ${course.facts.join(" ")}`.toLowerCase();
      return blob.includes(needle);
    });
  }, [query]);

  return (
    <>
      <section className="hero-simple"><div className="container"><p className="eyebrow">Program catalog</p><h1 className="section-title">Explore Programs</h1><p className="section-copy">Reusable program cards for professional cohorts, workshops and corporate custom learning paths.</p></div></section>
      <section className="section">
        <div className="container">
          <div className="filters">
            <input aria-label="Search programs" placeholder="Search programs..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Technology" value={technology} onChange={(e) => setTechnology(e.target.value)}><option value="">Technology</option><option>AI</option><option>Data</option><option>Cloud</option><option>DevOps</option><option>Cybersecurity</option></select>
            <select aria-label="Level" value={level} onChange={(e) => setLevel(e.target.value)}><option value="">Level</option><option>Intermediate</option><option>Advanced</option></select>
            <select aria-label="Format" value={format} onChange={(e) => setFormat(e.target.value)}><option value="">Format</option><option>Cohort</option><option>Workshop</option><option>Corporate</option></select>
            <select aria-label="Audience" value={audience} onChange={(e) => setAudience(e.target.value)}><option value="">Audience</option><option>Professionals</option><option>Organizations</option></select>
            <select aria-label="Delivery" value={delivery} onChange={(e) => setDelivery(e.target.value)}><option value="">Delivery</option><option>Remote</option><option>Onsite</option><option>Hybrid</option></select>
            <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Status</option><option>LIVE</option><option>UPCOMING</option><option>COMING_SOON</option><option>CORPORATE_CUSTOM</option><option>WAITLIST</option></select>
          </div>
          <aside className="fde-catalog-callout">
            <div><span className="badge">18-WEEK EXECUTIVE PROGRAM</span><h2>Generative AI & Agentic AI Engineer</h2><p>130+ live hours, three client-style projects, a capstone and weekly career preparation. {cohortFor("genai-agentic-ai-engineer").starts}{cohortFor("genai-agentic-ai-engineer").newYear ? ` · ${NEW_YEAR_BATCH.label}` : ""}.</p></div>
            <Link className="button primary" href="/programs/genai-agentic-ai-engineer">Explore the flagship</Link>
          </aside>
          <aside className="fde-catalog-callout">
            <div><span className="badge">8-WEEK CERTIFICATION</span><h2>Applied Agentic AI Certification</h2><p>Mentor-led certification to build AI workflows, RAG systems, tool-using agents and automation, ending in a portfolio capstone. {NEXT_COHORT_STARTS}.</p></div>
            <Link className="button primary" href="/programs/applied-agentic-ai-certification">Explore this program</Link>
          </aside>
          <aside className="fde-catalog-callout">
            <div><span className="badge">5-MONTH EXECUTIVE PROGRAM</span><h2>Become a Forward Deployed AI Engineer</h2><p>Live online, hands-on learning across discovery, AI engineering, deployment and career support. {cohortFor("forward-deployed-ai-engineer").starts}{cohortFor("forward-deployed-ai-engineer").newYear ? ` · ${NEW_YEAR_BATCH.label}` : ""}.</p><p><Link href="/programs/forward-deployed-ai-engineer">Forward Deployed Engineer course for working engineers: 22 weeks live</Link></p></div>
            <Link className="button primary" href="/programs/forward-deployed-ai-engineer">Explore this program</Link>
          </aside>
          <div className="grid three">{filtered.map((program) => <article className="card" key={program.id}><span className="badge">{program.status.replaceAll("_", " ")}</span><h2>{program.title}</h2><p>{program.description}</p><p><strong>Technology:</strong> {program.category}</p><p><strong>Duration:</strong> {program.duration}</p><p><PlacementReadyChip slug={program.slug} /></p><p><strong>Level:</strong> {program.level}</p><p><strong>Format:</strong> {program.format}</p><p><strong>Next batch:</strong> {cohortFor(program.slug).long}{cohortFor(program.slug).newYear && <> · <NewYearBadge slug={program.slug} /></>}</p><Link className="button primary" href={`/programs/${program.slug}`}>View Program</Link></article>)}</div>
          {visibleNew.length > 0 && (
            <div className="intl-catalog">
              <h2>More live courses</h2>
              <p>Part-time, mentor-led and live online.</p>
              <div className="grid three">
                {visibleNew.map((course) => (
                  <article className="card" key={course.slug}>
                    <span className="badge">{course.tag}</span>
                    <h2>{course.fullTitle}</h2>
                    <p>{course.summary}</p>
                    <p><strong>Duration:</strong> {course.facts[0]} · {course.facts[1]}</p>
                    <p><PlacementReadyChip slug={course.slug} /></p>
                    <p><strong>Format:</strong> Part-time, live online</p>
                    <p><strong>Next batch:</strong> {cohortFor(course.slug).long}{cohortFor(course.slug).newYear && <> · <NewYearBadge slug={course.slug} /></>}</p>
                    <p><strong>Who it&apos;s for:</strong> {course.whoFor}</p>
                    <Link className="button primary" href={`/programs/${course.slug}`}>View Program</Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
