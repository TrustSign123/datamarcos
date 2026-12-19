"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { GUIDE_CTA_TOPICS, type GuideCtaTopic } from "@/components/guides/guide-cta-topics";
import { NEXT_COHORT_SHORT } from "@/config/cohort";

export function GuideCtaBlock({ slug, topic, placement }: { slug: string; topic: GuideCtaTopic; placement: "inline" | "mid" | "end" }) {
  const t = GUIDE_CTA_TOPICS[topic];
  const text = placement === "inline" ? t.inline : placement === "mid" ? t.mid : t.end;
  return (
    <aside className={`gcta gcta-${placement}`} aria-label={`${t.label}: free counselling call`}>
      <div className="gcta-copy">
        <p className="gcta-kicker">{placement === "end" ? "Next step" : t.label}</p>
        <p className="gcta-text">{text}</p>
      </div>
      <div className="gcta-actions">
        <button type="button" className="gcta-btn" data-dm-lead data-course={t.course || undefined} data-cta={`guide-${slug}-${placement}`}>
          {t.button} <ArrowRight size={16} aria-hidden="true" />
        </button>
        <Link className="gcta-link" href={t.href}>View program</Link>
      </div>
    </aside>
  );
}

export function GuideStickyCta({ slug, topic }: { slug: string; topic: GuideCtaTopic }) {
  const t = GUIDE_CTA_TOPICS[topic];
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (closed) return null;
  return (
    <div className={`gcta-sticky${visible ? " is-visible" : ""}`} role="region" aria-label="Free counselling call" aria-hidden={!visible}>
      <span className="gcta-sticky-text"><CalendarCheck size={16} aria-hidden="true" /> {t.sticky} · Next cohort {NEXT_COHORT_SHORT}</span>
      <button type="button" className="gcta-btn gcta-btn-sm" data-dm-lead data-course={t.course || undefined} data-cta={`guide-${slug}-sticky`} tabIndex={visible ? 0 : -1}>
        {t.button}
      </button>
      <button type="button" className="gcta-close" aria-label="Dismiss" onClick={() => setClosed(true)} tabIndex={visible ? 0 : -1}><X size={16} /></button>
    </div>
  );
}
