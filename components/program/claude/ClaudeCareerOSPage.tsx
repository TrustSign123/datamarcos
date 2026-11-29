import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Download, Linkedin } from "lucide-react";
import { LearnerSpotlight, type SpotlightLearner } from "@/components/home/LearnerSpotlight";
import { LearnerVideoCard } from "@/components/home/LearnerVideoCard";
import { LearnerVideoStrip } from "@/components/home/LearnerVideoStrip";
import { ClaudeCertificate } from "@/components/program/claude/ClaudeCertificate";
import { DEEPESH_LINKEDIN, learnerVideos, mikeHamataVideo } from "@/config/home";
import { CLAUDE_COURSE, CLAUDE_COURSE_BROCHURE } from "@/config/lead";
import { PLACEMENT_URL } from "@/config/placement";
import { site } from "@/config/site";
import {
  claudeAbout, claudeEnroll, claudeFacts, claudeFaqs, claudeLogos, claudeMission, claudeOs, claudeServiceDetail,
  claudeServices, claudeStats, claudeWeeks, claudeWritten
} from "@/config/claude-course";

/**
 * US/UK landing page for the new Claude-powered, no-code Applied Agentic AI Certification (Nov 2026).
 * Facts: Deepesh's course brochure (29 Nov 2026) or copy already on datamarcos.com. No fees, no start date,
 * no placement figures. Stock photos are CC0 / CC BY (see /workspace/usuk-careeros/image-credits.md).
 */

/** Same entries and wording as the homepage hero spotlight (app/page.tsx). Mike: no role confirmed, so the chip reads "Datamarcos learner". */
const heroLearners: SpotlightLearner[] = [
  { name: "Richard Leclézio", role: "Professional learner", image: "/images/student-placements/richard-leclezio.jpeg", link: "https://www.linkedin.com/in/richard-leclezio/" },
  { name: "Mike Hamata", image: "/images/learner-feedback/poster-mike-hamata.webp", link: "https://www.linkedin.com/in/mikehamata" }
];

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

const videoOrder = ["hema-natarajan", "krishna-kumar", "ayushi-soni", "raghul-k"];

export function ClaudeCareerOSPage() {
  const videos = videoOrder.map((id) => learnerVideos.find((v) => v.id === id)).filter((v): v is (typeof learnerVideos)[number] => Boolean(v));
  return (
    <main className="cl" id="top">
      {/* HERO */}
      <section className="cl-hero" aria-labelledby="cl-hero-title">
        <Image className="cl-hero-bg" src="/images/claude-course/nyc-sunset.webp" alt="" fill priority sizes="100vw" />
        <div className="cl-hero-grid" aria-hidden="true" />
        <div className="cl-wrap cl-hero-inner">
          <div className="cl-hero-copy">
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
          <div className="cl-hero-visual">
            <LearnerSpotlight learners={heroLearners} />
            <a className="ds-hero-proof cl-proof" href={DEEPESH_LINKEDIN} target="_blank" rel="noreferrer">
              <span className="ds-hero-proof-icon" aria-hidden="true"><Linkedin size={18} /></span>
              <span><b>Learner recommendations</b><small>Read them on LinkedIn</small></span>
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="cl-stats" aria-label="Datamarcos in numbers">
        <ul className="cl-wrap">
          {claudeStats.map((s) => <li key={s.v}><b>{s.k}</b><span>{s.v}</span></li>)}
        </ul>
      </section>

      {/* CAREER OS */}
      <section className="cl-sec" id="career-os" aria-labelledby="cl-os-title">
        <div className="cl-wrap cl-split">
          <div>
            <p className="cl-eyebrow">The Career OS</p>
            <h2 id="cl-os-title">Not just a course. <em>A career system.</em></h2>
            <p className="cl-lede">One system, from your first prompt to your job search.</p>
            <ol className="cl-os">
              {claudeOs.map((o, i) => (
                <li key={o.title}><span className="cl-os-n">0{i + 1} · {o.tag}</span><h3>{o.title}</h3><p>{o.body}</p></li>
              ))}
            </ol>
          </div>
          <div className="cl-photo cl-photo-tall">
            <Image src="/images/claude-course/learner-smile.webp" alt="A learner smiling at her laptop in a modern workspace" fill sizes="(max-width: 960px) 92vw, 460px" />
          </div>
        </div>
      </section>

      {/* COURSE CARD + ROADMAP */}
      <section className="cl-sec cl-sec-tint" id="program" aria-labelledby="cl-prog-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">The program</p>
          <h2 id="cl-prog-title">Eight weeks. <em>Five real builds.</em></h2>
          <article className="cl-course">
            <div className="cl-course-head">
              <Image className="cl-course-bg" src="/images/claude-course/modern-office.webp" alt="" fill sizes="(max-width: 1120px) 100vw, 1120px" />
              <div className="cl-course-headcopy">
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

      {/* CERTIFICATE */}
      <section className="cl-sec" id="certificate" aria-labelledby="cl-cert-title">
        <div className="cl-wrap cl-cert">
          <div>
            <p className="cl-eyebrow">Certification</p>
            <h2 id="cl-cert-title">Proof you can <em>show employers.</em></h2>
            <p className="cl-lede">Complete 40 live hours and your end-to-end capstone to earn the Datamarcos certificate of completion.</p>
            <ul className="cl-checks">
              <li><Check size={18} aria-hidden="true" /> Present your capstone to your mentor</li>
              <li><Check size={18} aria-hidden="true" /> Add it to LinkedIn and your resume or CV</li>
            </ul>
          </div>
          <ClaudeCertificate />
        </div>
      </section>

      {/* MIKE HAMATA + FEEDBACK */}
      <section className="cl-sec cl-sec-tint" id="feedback" aria-labelledby="cl-fb-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Learner feedback</p>
          <h2 id="cl-fb-title">In their <em>own words.</em></h2>
          <div className="cl-mike">
            <div className="cl-mike-card"><LearnerVideoCard video={mikeHamataVideo} /></div>
            <div>
              <p className="cl-mike-tag">Featured learner</p>
              <h3>Mike Hamata</h3>
              <p className="cl-mike-role">Live class · video feedback</p>
              <p className="cl-lede">Hear it from Mike, straight from a live class. Tap the video to play.</p>
              <a className="cl-link" href="https://www.linkedin.com/in/mikehamata" target="_blank" rel="noopener noreferrer">View on LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="cl-videos"><LearnerVideoStrip videos={videos} /></div>
          <ul className="cl-written">
            {claudeWritten.map((t) => (
              <li key={t.name}><blockquote>&ldquo;{t.quote}&rdquo;</blockquote><p><b>{t.name}</b><span>{t.role}</span></p></li>
            ))}
          </ul>
          <div className="cl-collage" aria-label="Datamarcos learners and live sessions">
            <div className="cl-col-a"><Image src="/images/claude-course/success-sigmoid.webp" alt="Datamarcos learner success story: now a full-time engineer at Sigmoid" fill sizes="(max-width: 760px) 92vw, 380px" /></div>
            <div><Image src="/images/claude-course/training-1.webp" alt="Deepesh with learners at a live training session" fill sizes="(max-width: 760px) 46vw, 300px" /></div>
            <div><Image src="/images/claude-course/training-2.webp" alt="A Datamarcos data engineering and GenAI session" fill sizes="(max-width: 760px) 46vw, 300px" /></div>
            <div><Image src="/images/claude-course/training-3.webp" alt="Learners at a hands-on Datamarcos workshop" fill sizes="(max-width: 760px) 46vw, 300px" /></div>
            <div className="cl-col-wide"><Image src="/images/claude-course/cohort-group.webp" alt="A Datamarcos cohort group photo" fill sizes="(max-width: 760px) 92vw, 620px" /></div>
          </div>
          <p className="cl-note">Feedback from learners across Deepesh&rsquo;s data, GenAI and AI programs. Our learners now work across data, cloud and AI teams at organizations such as PwC, Hexaware, Sigmoid and Microsoft.</p>
        </div>
      </section>

      {/* LOGO WALL */}
      <section className="cl-logos" aria-labelledby="cl-logos-title">
        <div className="cl-wrap">
          <p id="cl-logos-title" className="cl-logos-title">Teams our mentor has trained</p>
          <ul>
            {claudeLogos.map((l) => <li key={l.name}><Image src={l.src} alt={l.name} width={l.w} height={l.h} unoptimized /></li>)}
            <li className="cl-logos-more">and 200+ more</li>
          </ul>
        </div>
      </section>

      {/* CAREER SERVICES */}
      <section className="cl-sec cl-dark" id="career" aria-labelledby="cl-career-title">
        <div className="cl-wrap">
          <div className="cl-career">
            <div>
              <p className="cl-eyebrow cl-eyebrow-dark">Career services</p>
              <h2 id="cl-career-title">Ready for the <em>US and UK job market.</em></h2>
              <ul className="cl-support">
                {claudeServices.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
              </ul>
            </div>
            <a className="cl-cos-shot" href={PLACEMENT_URL} target="_blank" rel="noopener noreferrer">
              <Image src="/images/careeros/cos-hero-desktop.webp" alt="CareerOS, the Datamarcos career platform" width={1200} height={750} sizes="(max-width: 900px) 92vw, 520px" />
              <span>CareerOS: job matching, AI mock interviews and an application tracker <ArrowUpRight size={15} aria-hidden="true" /></span>
            </a>
          </div>
          <h3 className="cl-detail-title">Career services in detail</h3>
          <ul className="cl-detail">
            {claudeServiceDetail.map((d) => (
              <li key={d.title}><h4>{d.title}</h4><ul>{d.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
            ))}
          </ul>
          <p className="cl-disclaimer">Placement support, not a job guarantee.</p>
          <p className="cl-disclaimer-sub">Career services are support, not a placement guarantee. Ask admissions which services are included in your enrollment.</p>
        </div>
      </section>

      {/* LEARN LIVE FROM ANYWHERE */}
      <section className="cl-sec" id="live" aria-labelledby="cl-live-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Learn live, from anywhere</p>
          <h2 id="cl-live-title">Your time zone. <em>Your schedule.</em></h2>
          <p className="cl-lede">Mentor-led online cohorts with evening and weekend options. Admissions confirms upcoming cohort dates and time zones.</p>
          <div className="cl-cities">
            <figure><Image src="/images/claude-course/nyc-sunset.webp" alt="New York City skyline at sunset" fill sizes="(max-width: 760px) 92vw, 550px" /><figcaption><b>United States</b>Eastern to Pacific</figcaption></figure>
            <figure><Image src="/images/claude-course/london-skyline.webp" alt="The City of London skyline across the Thames" fill sizes="(max-width: 760px) 92vw, 550px" /><figcaption><b>United Kingdom</b>GMT / BST</figcaption></figure>
          </div>
        </div>
      </section>

      {/* HOW TO ENROLL */}
      <section className="cl-sec cl-sec-tint" id="enroll" aria-labelledby="cl-enroll-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">How to enroll</p>
          <h2 id="cl-enroll-title">Three steps <em>to start.</em></h2>
          <ol className="cl-steps">
            {claudeEnroll.map((s, i) => <li key={s}><span>0{i + 1}</span><p>{s}</p></li>)}
          </ol>
          <div className="cl-actions"><Apply cta="Enroll steps apply" label="Apply or book a call" /></div>
        </div>
      </section>

      {/* MENTOR + ABOUT */}
      <section className="cl-sec" id="mentor" aria-labelledby="cl-mentor-title">
        <div className="cl-wrap cl-mentor">
          <Image className="cl-mentor-img" src={site.founder.image} alt={site.founder.imageAlt} width={620} height={691} sizes="(max-width: 760px) 70vw, 340px" />
          <div>
            <p className="cl-eyebrow">Meet your lead mentor</p>
            <h2 id="cl-mentor-title">Deepesh <em>Mishra.</em></h2>
            <p className="cl-mentor-role">Founder, Datamarcos · Solution architect · M.Tech, BITS Pilani</p>
            <p className="cl-lede">Solution architect and corporate trainer with 18+ years of experience. He has trained 25,000+ professionals across 200+ organizations and delivers GenAI programs for enterprise teams.</p>
            <a className="cl-link" href={DEEPESH_LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="cl-wrap cl-about">
          <div className="cl-photo"><Image src="/images/claude-course/professional-laptop.webp" alt="A professional working on a laptop in a bright office" fill sizes="(max-width: 760px) 92vw, 520px" /></div>
          <div>
            <p className="cl-eyebrow">About Datamarcos</p>
            <p className="cl-about-text">{claudeAbout}</p>
            <p className="cl-eyebrow" style={{ marginTop: 28 }}>Our mission</p>
            <p className="cl-mission"><em>{claudeMission}</em></p>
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
        <Image className="cl-final-bg" src="/images/claude-course/london-skyline.webp" alt="" fill sizes="100vw" />
        <div className="cl-wrap">
          <h2 id="cl-final-title">Your AI career <em>starts with one call.</em></h2>
          <p>Talk to admissions about your goals, background and time zone.</p>
          <div className="cl-actions cl-actions-center"><Apply cta="Final apply" label="Apply or book a call" /><Brochure cta="Final brochure" dark /></div>
          <p className="cl-other">Looking for something else? <Link href="/programs">See all programs</Link></p>
          <p className="cl-credits">Photos: London skyline by &ldquo;It&rsquo;s No Game&rdquo; (CC BY 2.0, via Wikimedia Commons); other stock photos CC0 via Unsplash/Wikimedia Commons.</p>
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
