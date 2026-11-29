import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { LearnerVideoStrip } from "@/components/home/LearnerVideoStrip";
import { DEEPESH_LINKEDIN, learnerVideos } from "@/config/home";
import { CLAUDE_COURSE, CLAUDE_COURSE_BROCHURE } from "@/config/lead";
import { PLACEMENT_URL } from "@/config/placement";
import { site } from "@/config/site";
import { claudeFaqs, claudeFacts, claudeOs, claudeWeeks, claudeSupport } from "@/config/claude-course";

/**
 * US/UK landing page for the new Claude-powered, no-code Applied Agentic AI Certification (Nov 2026).
 * Every fact comes from Deepesh's course brochure (29 Nov 2026) or copy already on datamarcos.com.
 * No fees, no start date (the brochure says to confirm cohort dates with admissions), no placement figures.
 */

function Apply({ cta, label = "Apply now", ghost = false }: { cta: string; label?: string; ghost?: boolean }) {
  return (
    <button type="button" className={`cl-btn ${ghost ? "cl-btn-ghost" : "cl-btn-primary"}`} data-dm-lead data-course={CLAUDE_COURSE} data-cta={`Claude US-UK - ${cta}`}>
      {label} <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
}

function Brochure({ cta, dark = false }: { cta: string; dark?: boolean }) {
  return (
    <a className={`cl-btn ${dark ? "cl-btn-ondark" : "cl-btn-ghost"}`} href={CLAUDE_COURSE_BROCHURE} data-course={CLAUDE_COURSE} data-cta={`Claude US-UK - ${cta}`}>
      <Download size={17} aria-hidden="true" /> Download brochure
    </a>
  );
}

const videoOrder = ["hema-natarajan", "krishna-kumar", "mike-hamata", "ayushi-soni", "raghul-k"];

export function ClaudeCareerOSPage() {
  const videos = videoOrder.map((id) => learnerVideos.find((v) => v.id === id)).filter((v): v is (typeof learnerVideos)[number] => Boolean(v));
  return (
    <main className="cl" id="top">
      {/* HERO */}
      <section className="cl-hero" aria-labelledby="cl-hero-title">
        <div className="cl-hero-grid" aria-hidden="true" />
        <div className="cl-wrap cl-hero-inner">
          <p className="cl-kicker"><span>New</span> Applied Agentic AI Certification</p>
          <h1 id="cl-hero-title">Build AI agents with Claude. <em>Launch an AI career.</em></h1>
          <p className="cl-hero-sub">Eight weeks, live. No coding. Built for learners in the US and UK.</p>
          <div className="cl-actions">
            <Apply cta="Hero apply" />
            <Brochure cta="Hero brochure" dark />
          </div>
          <ul className="cl-facts" aria-label="Program at a glance">
            {claudeFacts.map((f) => <li key={f.k}><b>{f.k}</b><span>{f.v}</span></li>)}
          </ul>
        </div>
      </section>

      {/* CAREER OS */}
      <section className="cl-sec" id="career-os" aria-labelledby="cl-os-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">The Career OS</p>
          <h2 id="cl-os-title">Not just a course. <em>A career system.</em></h2>
          <p className="cl-lede">One system, from your first prompt to your job search.</p>
          <ol className="cl-os">
            {claudeOs.map((o, i) => (
              <li key={o.title}><span className="cl-os-n">0{i + 1} · {o.tag}</span><h3>{o.title}</h3><p>{o.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* COURSE CARD + ROADMAP */}
      <section className="cl-sec cl-sec-tint" id="program" aria-labelledby="cl-prog-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">The program</p>
          <h2 id="cl-prog-title">Eight weeks. <em>Five real builds.</em></h2>
          <article className="cl-course">
            <div className="cl-course-head">
              <div>
                <p className="cl-course-tag">Claude-powered · No coding required</p>
                <h3>Applied Agentic AI Certification</h3>
                <p className="cl-course-sub">From AI basics to agents, automations and complete workflows that real teams use today.</p>
              </div>
              <dl className="cl-course-meta">
                <div><dt>Duration</dt><dd>8 weeks</dd></div>
                <div><dt>Live training</dt><dd>40 hours</dd></div>
                <div><dt>Format</dt><dd>Live online</dd></div>
                <div><dt>Schedule</dt><dd>US &amp; UK time zones</dd></div>
              </dl>
            </div>
            <div className="cl-road">
              {[0, 1].map((half) => (
                <div key={half} className="cl-road-col">
                  <p className="cl-phase">{half === 0 ? "Weeks 1–4 · Foundations" : "Weeks 5–8 · Real builds"}</p>
                  <ol>
                    {claudeWeeks.slice(half * 4, half * 4 + 4).map((w) => (
                      <li key={w.week}><span className="cl-wk">Week {w.week}</span><div><h4>{w.title}</h4><p>Build: {w.build}</p></div></li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <div className="cl-course-foot">
              <p>Tools: Claude (chat and Projects), Claude Cowork, Google Workspace or Microsoft 365, no-code automation.</p>
              <div className="cl-actions"><Apply cta="Program card apply" /><Brochure cta="Program card brochure" /></div>
            </div>
          </article>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="cl-sec" id="feedback" aria-labelledby="cl-fb-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Learner feedback</p>
          <h2 id="cl-fb-title">In their <em>own words.</em></h2>
          <p className="cl-lede">From learners in Deepesh&rsquo;s live programs. Tap to play.</p>
          <div className="cl-videos"><LearnerVideoStrip videos={videos} /></div>
        </div>
      </section>

      {/* CAREER SUPPORT */}
      <section className="cl-sec cl-dark" id="career" aria-labelledby="cl-career-title">
        <div className="cl-wrap cl-career">
          <div>
            <p className="cl-eyebrow cl-eyebrow-dark">Career support</p>
            <h2 id="cl-career-title">Ready for the <em>US and UK job market.</em></h2>
            <ul className="cl-support">
              {claudeSupport.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
            </ul>
            <p className="cl-disclaimer">Placement support, not a job guarantee.</p>
          </div>
          <a className="cl-cos-shot" href={PLACEMENT_URL} target="_blank" rel="noopener noreferrer">
            <Image src="/images/careeros/cos-hero-desktop.webp" alt="CareerOS, the Datamarcos career platform" width={1200} height={750} sizes="(max-width: 900px) 92vw, 520px" />
            <span>CareerOS: job matching, AI mock interviews and an application tracker <ArrowUpRight size={15} aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      {/* TRAINER */}
      <section className="cl-sec" id="mentor" aria-labelledby="cl-mentor-title">
        <div className="cl-wrap cl-mentor">
          <Image className="cl-mentor-img" src={site.founder.image} alt={site.founder.imageAlt} width={620} height={691} sizes="(max-width: 760px) 70vw, 340px" />
          <div>
            <p className="cl-eyebrow">Your lead mentor</p>
            <h2 id="cl-mentor-title">Deepesh <em>Mishra.</em></h2>
            <p className="cl-mentor-role">Founder, Datamarcos · Solution architect · M.Tech, BITS Pilani</p>
            <p className="cl-lede">18+ years in technology. He has trained 25,000+ professionals across 200+ organizations and delivers GenAI programs for enterprise teams.</p>
            <ul className="cl-figs">
              <li><b>25,000+</b><span>Learners</span></li>
              <li><b>18+</b><span>Years</span></li>
              <li><b>10+</b><span>Countries</span></li>
              <li><b>200+</b><span>Organizations</span></li>
            </ul>
            <a className="cl-link" href={DEEPESH_LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cl-sec cl-sec-tint" id="faq" aria-labelledby="cl-faq-title">
        <div className="cl-wrap cl-faq-wrap">
          <div>
            <p className="cl-eyebrow">FAQ</p>
            <h2 id="cl-faq-title">Good <em>questions.</em></h2>
          </div>
          <div className="cl-faq">
            {claudeFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cl-final" aria-labelledby="cl-final-title">
        <div className="cl-wrap">
          <h2 id="cl-final-title">Your AI career <em>starts with one call.</em></h2>
          <p>Talk to admissions about your goals, background and time zone.</p>
          <div className="cl-actions cl-actions-center"><Apply cta="Final apply" label="Apply or book a call" /><Brochure cta="Final brochure" dark /></div>
          <p className="cl-other">Looking for something else? <Link href="/programs">See all programs</Link></p>
        </div>
      </section>

      {/* Sticky mobile CTA */}
      <div className="cl-sticky" role="region" aria-label="Apply">
        <span><b>Applied Agentic AI</b>8 weeks · Live · No coding</span>
        <Apply cta="Sticky mobile apply" />
      </div>
    </main>
  );
}
