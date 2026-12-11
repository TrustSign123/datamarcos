import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, PhoneCall, RotateCcw, ShieldCheck, UsersRound } from "lucide-react";
import { LearnerSpotlight, type SpotlightLearner } from "@/components/home/LearnerSpotlight";
import { LearnerVideoCard } from "@/components/home/LearnerVideoCard";
import { LearnerVideoStrip } from "@/components/home/LearnerVideoStrip";
import { ClaudeCertificate } from "@/components/program/claude/ClaudeCertificate";
import { FdeSectionNav, type FdeNavItem } from "@/components/program/fde/FdeSectionNav";
import { FeesEnrolment } from "@/components/program/FeesEnrolment";
import { ViewFeesLink } from "@/components/program/ViewFeesLink";
import { PlacementReadySection } from "@/components/ds/PlacementReady";
import { RiskStrip } from "@/components/ds/CourseTrust";
import { InlineLeadForm } from "@/components/lead/InlineLeadForm";
import { GatedBrochureFrame } from "@/components/lead/GatedBrochureFrame";
import { DEEPESH_LINKEDIN, learnerVideos, mikeHamataVideo } from "@/config/home";
import { APPLY_FEE_INTRO, type FeeQuote } from "@/config/fees";
import { NEXT_COHORT_LONG } from "@/config/cohort";
import { PLACEMENT_URL } from "@/config/placement";
import { site } from "@/config/site";
import { claudeAbout, claudeLogos, claudeMission, claudeStats, claudeWritten } from "@/config/claude-course";
import {
  cyberCapstone, cyberCertPoints, cyberEnroll4, cyberFeeCovers, cyberHeroChecks, cyberLive, cyberModules, cyberOs, cyberProjects,
  cyberProjectTags, cyberRoles, cyberServiceDetail, cyberServices, cyberTicker, cyberToolGroups, cyberWhy
} from "@/config/cyber-course";
import type { IntlCourse } from "@/config/intl-course-data/types";
import { faqsPointingToFees } from "@/lib/geo";

/**
 * Premium Career OS layout for the existing Cybersecurity with AI program (30 Nov 2026), same treatment as
 * /applied-agentic-ai-with-claude. Keeps the existing price block (FeesEnrolment), placement-ready roadmap,
 * 8-week AI security curriculum, single lead form and gated brochure. Stock photos are CC0 / public domain
 * (see /workspace/usuk-careeros/image-credits.md). No country naming in copy.
 */

const heroLearners: SpotlightLearner[] = [
  { name: "Richard Leclézio", role: "Professional learner", image: "/images/student-placements/richard-leclezio.jpeg", link: "https://www.linkedin.com/in/richard-leclezio/" },
  { name: "Mike Hamata", image: "/images/learner-feedback/poster-mike-hamata.webp", link: "https://www.linkedin.com/in/mikehamata" }
];

const PREFIX = "Cybersecurity with AI";
const videoOrder = ["hema-natarajan", "krishna-kumar", "ayushi-soni", "raghul-k"];

const nav: FdeNavItem[] = [
  { id: "why", label: "Why this" },
  { id: "tools", label: "Tools" },
  { id: "roles", label: "Who it's for" },
  { id: "curriculum", label: "Curriculum" },
  { id: "projects", label: "Projects" },
  { id: "certificate", label: "Certificate" },
  { id: "fees", label: "Fees" },
  { id: "enroll", label: "How to enroll" },
  { id: "faq", label: "FAQs" }
];

type Faq = { q: string; a: string; link?: { href: string; label: string } };

export function CyberCareerOSPage({ course, faqs, brochureHref, india, quote }: { course: IntlCourse; faqs: Faq[]; brochureHref: string; india: boolean; quote: FeeQuote }) {
  const videos = videoOrder.map((id) => learnerVideos.find((v) => v.id === id)).filter((v): v is (typeof learnerVideos)[number] => Boolean(v));
  const Apply = ({ cta, label = "Apply now", ghost = false }: { cta: string; label?: string; ghost?: boolean }) => (
    <button type="button" className={`cl-btn ${ghost ? "cl-btn-ghost" : "cl-btn-primary"}`} data-dm-lead data-course={course.course} data-cta={`${PREFIX} - ${cta}`}>
      {label} <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
  const Brochure = ({ cta, dark = false }: { cta: string; dark?: boolean }) => (
    <a className={`cl-btn ${dark ? "cl-btn-ondark" : "cl-btn-ghost"}`} href={brochureHref} data-dm-download data-file={brochureHref} data-course={course.course} data-cta={`${PREFIX} - ${cta}`}>
      <ArrowDownToLine size={17} aria-hidden="true" /> Download curriculum
    </a>
  );
  const enrollBodies = cyberEnroll4.map((e, i) => (i === 2 && quote.seatAvailable ? { ...e, body: `Reserve with the flat ${quote.seatFormatted} seat amount, adjusted against the program fee, or pay in full.` } : e));
  const tools = cyberToolGroups;

  return (
    <main className="cl cy cx">
      {/* TICKER */}
      <div className="cx-ticker" role="note" aria-label="Program highlights">
        <ul>{[0, 1].map((k) => cyberTicker.map((t) => <li key={`${k}-${t}`} aria-hidden={k === 1}>{t}</li>))}</ul>
      </div>

      {/* HERO: pill, two-tone title, checks, CTAs, key facts, visual card */}
      <section className="cx-hero" id="top" aria-labelledby="cy-hero-title">
        <div className="cl-wrap cx-hero-grid">
          <div className="cx-hero-copy">
            <nav className="cx-crumbs" aria-label="Breadcrumb">
              <ol><li><Link href="/">Home</Link></li><li><Link href="/programs">Programs</Link></li><li aria-current="page">{course.fullTitle}</li></ol>
            </nav>
            <p className="cx-pill"><span aria-hidden="true" /> 8-week live program · Starts {NEXT_COHORT_LONG}</p>
            <h1 id="cy-hero-title"><span className="cx-h1a">Cybersecurity</span> <span className="cx-h1b">with AI</span></h1>
            <p className="cx-deck">Defend systems. Secure AI. Launch a security career.</p>
            <ul className="cx-checks">{cyberHeroChecks.map((c) => <li key={c}><Check size={16} aria-hidden="true" /> {c}</li>)}</ul>
            <div className="cl-actions">
              <Apply cta="Hero apply" />
              <Brochure cta="Hero curriculum" />
            </div>
            <dl className="cx-facts" aria-label="Program at a glance">
              <div><dt>{course.durationLabel}</dt><dd>Live, mentor-led</dd></div>
              <div><dt>45+ hrs</dt><dd>Live training</dd></div>
              <div><dt>25+ labs</dt><dd>Hands-on practice</dd></div>
              <div className="cx-fact-price"><dt>{quote.feeFormatted}</dt><dd>Program fee · EMI from {quote.emiFormatted}/month</dd></div>
            </dl>
            <p className="cx-hero-note"><ViewFeesLink /> <span>Seat reservation {quote.seatFormatted}, adjusted against the fee.</span></p>
          </div>
          <div className="cx-visual">
            <Image className="cx-visual-bg" src="/images/cyber-course/matrix-screen.webp" alt="" fill priority sizes="(max-width: 960px) 92vw, 520px" />
            <div className="cx-visual-spot"><LearnerSpotlight learners={heroLearners} /></div>
            <div className="cx-visual-cap">
              <b>Datamarcos certificate of completion</b>
              <span>Live online sessions, recorded access if you miss one, and mentor feedback on your capstone.</span>
            </div>
          </div>
        </div>
        <div className="cl-wrap">
          <div className="cx-trusted" aria-label="Teams our mentor has trained">
            <p>Teams our mentor has trained</p>
            <ul>{claudeLogos.map((l) => <li key={l.name}><Image src={l.src} alt={l.name} width={l.w} height={l.h} unoptimized /></li>)}</ul>
          </div>
        </div>
      </section>

      <FdeSectionNav items={nav} course={course.course} brand={<>Cybersecurity·AI</>} ctaPrefix={PREFIX} />

      {/* WHY THIS PROGRAM: 4 image cards */}
      <section className="cl-sec cx-why" id="why" aria-labelledby="cy-why-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">Why this program</p>
              <h2 id="cy-why-title">Attackers already use AI. <em>Learn to defend.</em></h2>
            </div>
            <p className="cl-lede">Core cybersecurity first, then AI in security operations and securing LLM and agent applications. Live, hands-on and mentor-led.</p>
          </div>
          <ul className="cx-why-grid">
            {cyberWhy.map((w) => (
              <li key={w.title}>
                <Image src={w.image} alt="" fill sizes="(max-width: 760px) 92vw, 260px" />
                <div><h3>{w.title}</h3><p>{w.body}</p></div>
              </li>
            ))}
          </ul>
          <ul className="cl-stats-inline" aria-label="Datamarcos in numbers">
            {claudeStats.map((s) => <li key={s.v}><b>{s.k}</b><span>{s.v}</span></li>)}
          </ul>
        </div>
      </section>

      {/* CAREER OS */}
      <section className="cl-sec cl-sec-tint" id="career-os" aria-labelledby="cy-os-title">
        <div className="cl-wrap cl-split">
          <div>
            <p className="cl-eyebrow">The Career OS</p>
            <h2 id="cy-os-title">Not just a course. <em>A career system.</em></h2>
            <p className="cl-lede">One system, from your first lab to your job search.</p>
            <ol className="cl-os">
              {cyberOs.map((o, i) => (
                <li key={o.title}><span className="cl-os-n">0{i + 1} · {o.tag}</span><h3>{o.title}</h3><p>{o.body}</p></li>
              ))}
            </ol>
          </div>
          <div className="cl-photo cl-photo-tall">
            <Image src="/images/cyber-course/code-monitor.webp" alt="Code and logs on a monitor in a dark room" fill sizes="(max-width: 960px) 92vw, 460px" />
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="cl-sec" id="tools" aria-labelledby="cy-tools-title">
        <div className="cl-wrap">
          <div className="cx-head cx-head-center">
            <p className="cl-eyebrow">The toolchain</p>
            <h2 id="cy-tools-title">Tools you&rsquo;ll learn <em>and apply.</em></h2>
            <p className="cl-lede">Scanners, attack labs, monitoring platforms and AI assistants, practiced hands-on in a safe lab.</p>
          </div>
          <div className="cx-tools">
            {tools.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul>{g.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="cy-fine cx-center">Tools may be updated as the threat landscape evolves. Hands-on work runs in safe lab environments.</p>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="cl-sec cl-sec-tint" id="roles" aria-labelledby="cy-roles-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">Who this is for</p>
              <h2 id="cy-roles-title">Built for these roles. <em>Find yours.</em></h2>
            </div>
            <p className="cl-lede">{course.level}. Basic computer skills are enough to start; some exposure to IT, networks or logs helps.</p>
          </div>
          <ul className="cx-roles">
            {cyberRoles.map((r, i) => <li key={r.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{r.title}</h3><p>{r.body}</p></li>)}
          </ul>
        </div>
      </section>

      {/* EXISTING PLACEMENT-READY ROADMAP (PR #72) */}
      <PlacementReadySection slug="cybersecurity-with-ai" course={course.course} ctaPrefix={PREFIX} />

      {/* CURRICULUM */}
      <section className="cl-sec" id="curriculum" aria-labelledby="cy-curr-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">Curriculum · {course.durationLabel}</p>
              <h2 id="cy-curr-title">Eleven core modules, <em>then AI security.</em></h2>
            </div>
            <ul className="cx-curr-stats" aria-label="Curriculum at a glance">
              <li><b>45+</b><span>Live hours</span></li>
              <li><b>8</b><span>Weeks</span></li>
              <li><b>11</b><span>Core modules</span></li>
            </ul>
          </div>
          <p className="cx-part">Part 1 · Core cybersecurity</p>
          <div className="cx-mods">
            {cyberModules.map((m, i) => (
              <details key={m.n} open={i === 0}>
                <summary><span className="cx-mod-n">Module {String(m.n).padStart(2, "0")}</span><b>{m.title}</b><i aria-hidden="true" /></summary>
                <div className="cx-mod-body">
                  <p className="cx-mod-h">What you&rsquo;ll learn</p>
                  <ul>{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                  {m.handsOn && <div className="cx-mod-goal"><b>Hands-on</b><p>{m.handsOn.join(" · ")}</p></div>}
                </div>
              </details>
            ))}
          </div>
          <p className="cx-part cx-part-2">Part 2 · AI security track, week by week</p>
          <div className="cx-mods">
            {course.phases.flatMap((ph) => ph.items.map((w) => ({ ph, w }))).map(({ ph, w }) => (
              <details key={w.week}>
                <summary><span className="cx-mod-n">Week {w.week} · {ph.title}</span><b>{w.title}</b><i aria-hidden="true" /></summary>
                <div className="cx-mod-body">
                  <p className="cx-mod-h">What you&rsquo;ll learn</p>
                  <ul>{w.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                  {w.lab && <div className="cx-mod-goal"><b>Lab</b><p>{w.lab}</p></div>}
                  {w.ship && <div className="cx-mod-goal cx-mod-ship"><b>You ship</b><p>{w.ship}</p></div>}
                </div>
              </details>
            ))}
          </div>
          <div className="cl-actions cl-actions-center"><Brochure cta="Curriculum brochure" /><Apply cta="Curriculum apply" ghost /></div>
        </div>
      </section>

      {/* MENTOR */}
      <section className="cl-sec cl-dark cx-mentor-sec" id="mentor" aria-labelledby="cy-mentor-title">
        <div className="cl-wrap">
          <div className="cx-head cx-head-center">
            <p className="cl-eyebrow cl-eyebrow-dark">Your mentor</p>
            <h2 id="cy-mentor-title">Taught by a practitioner <em>who builds.</em></h2>
          </div>
          <div className="cx-mentor">
            <Image className="cx-mentor-img" src={site.founder.image} alt={site.founder.imageAlt} width={620} height={691} sizes="(max-width: 760px) 70vw, 300px" />
            <div>
              <h3>Deepesh Mishra</h3>
              <p className="cx-mentor-role">Founder, Datamarcos · Solution architect · M.Tech, BITS Pilani</p>
              <p>Solution architect and corporate trainer with 18+ years of experience. He has trained 25,000+ professionals across 200+ organizations.</p>
              <ul className="cx-mentor-stats">{claudeStats.map((s) => <li key={s.v}><b>{s.k}</b><span>{s.v}</span></li>)}</ul>
              <a className="cl-link cx-link-dark" href={DEEPESH_LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU'LL BUILD */}
      <section className="cl-sec" id="projects" aria-labelledby="cy-proj-title">
        <div className="cl-wrap">
          <div className="cx-head cx-head-center">
            <p className="cl-eyebrow">What you&rsquo;ll build</p>
            <h2 id="cy-proj-title">Six real-time projects. <em>All yours to keep.</em></h2>
          </div>
          <ul className="cx-projects">
            {cyberProjects.map((p, i) => (
              <li key={p.title}>
                <div className="cx-proj-img"><Image src={["/images/cyber-course/code-lines.webp", "/images/cyber-course/matrix-screen.webp", "/images/cyber-course/server-rack.webp"][i % 3]} alt="" fill sizes="(max-width: 760px) 92vw, 360px" /><span>P{String(i + 1).padStart(2, "0")}</span></div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="cx-tags">{cyberProjectTags[i].map((t) => <em key={t}>{t}</em>)}</div>
              </li>
            ))}
          </ul>
          <div className="cx-capstone">
            <div>
              <p className="cx-cap-tag">Capstone ✦ AI security</p>
              <h3>Brief, threat model <em>and controls.</em></h3>
              <p>You finish with an AI security capstone you present to your mentor. It is coursework, not an official penetration-testing or vendor certification.</p>
            </div>
            <ul>{cyberCapstone.map((c) => <li key={c.title}><b>{c.title}</b><span>{c.body}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {/* CERTIFICATE */}
      <section className="cl-sec cl-sec-tint" id="certificate" aria-labelledby="cy-cert-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">The credential</p>
              <h2 id="cy-cert-title">A certificate you can <em>show employers.</em></h2>
            </div>
            <p className="cl-lede">Complete 45+ hours of live training, your 6 real-time projects and the AI security capstone to earn the Datamarcos certificate of completion.</p>
          </div>
          <div className="cx-cert">
            <ClaudeCertificate
              program="Cybersecurity with AI"
              body="for successfully completing 45+ hours of live, instructor-led training, 6 real-time live projects and the AI security capstone."
              certNo="DM-CSA-XXXXX"
            />
            <ul>{cyberCertPoints.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.body}</p></li>)}</ul>
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="cl-sec" id="feedback" aria-labelledby="cy-fb-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Learner feedback</p>
          <h2 id="cy-fb-title">In their <em>own words.</em></h2>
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

      {/* CAREER SERVICES */}
      <section className="cl-sec cl-dark" id="career" aria-labelledby="cy-career-title">
        <div className="cl-wrap">
          <div className="cl-career">
            <div>
              <p className="cl-eyebrow cl-eyebrow-dark">Career services</p>
              <h2 id="cy-career-title">Ready for the <em>security job market.</em></h2>
              <ul className="cl-support">
                {cyberServices.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
              </ul>
            </div>
            <a className="cl-cos-shot" href={PLACEMENT_URL} target="_blank" rel="noopener noreferrer">
              <Image src="/images/careeros/cos-hero-desktop.webp" alt="CareerOS, the Datamarcos career platform" width={1200} height={750} sizes="(max-width: 900px) 92vw, 520px" />
              <span>CareerOS: job matching, AI mock interviews and an application tracker <ArrowUpRight size={15} aria-hidden="true" /></span>
            </a>
          </div>
          <h3 className="cl-detail-title">Career services in detail</h3>
          <ul className="cl-detail">
            {cyberServiceDetail.map((d) => (
              <li key={d.title}><h4>{d.title}</h4><ul>{d.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
            ))}
          </ul>
          <p className="cl-disclaimer">Placement support, not a job guarantee.</p>
          <p className="cl-disclaimer-sub">Career services are support, not a placement guarantee. Ask admissions which services are included in your enrollment.</p>
        </div>
      </section>

      {/* PROGRAM FEE */}
      <section className="cl-sec cx-fee" aria-labelledby="cy-fee-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">Program fee</p>
              <h2 id="cy-fee-title">One clear fee. <em>Here is what it covers.</em></h2>
            </div>
            <p className="cl-lede">Program fee {quote.feeFormatted}. Reserve a seat for {quote.seatFormatted}, adjusted against the fee, or choose EMI from {quote.emiFormatted}/month, subject to approval.</p>
          </div>
          <div className="cx-fee-grid">
            <div className="cx-fee-covers">
              <h3>What the fee covers</h3>
              <ul>{cyberFeeCovers.map((c) => <li key={c}><Check size={17} aria-hidden="true" /> {c}</li>)}</ul>
            </div>
            <div className="cx-fee-price">
              <p>Program fee</p>
              <b>{quote.feeFormatted}</b>
              <span>{quote.india ? "incl. GST · " : ""}{course.durationLabel} · Live online</span>
              <ul>
                <li><RotateCcw size={16} aria-hidden="true" /> <span><Link href="/refund-policy">7-day refund policy</Link></span></li>
                <li><PhoneCall size={16} aria-hidden="true" /> Next cohort starts {NEXT_COHORT_LONG}</li>
                <li><ShieldCheck size={16} aria-hidden="true" /> Placement support, not a job guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <RiskStrip course={course.course} ctaPrefix={PREFIX} india={india} />
      <FeesEnrolment slug="cybersecurity-with-ai" />

      {/* HOW TO ENROLL */}
      <section className="cl-sec cl-sec-tint" id="enroll" aria-labelledby="cy-enroll-title">
        <div className="cl-wrap">
          <div className="cx-head cx-head-center">
            <p className="cl-eyebrow">How to enroll</p>
            <h2 id="cy-enroll-title">Four steps <em>to start.</em></h2>
          </div>
          <ol className="cx-steps">
            {enrollBodies.map((s, i) => <li key={s.title}><span>{i + 1}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}
          </ol>
          <div className="cl-actions cl-actions-center"><Apply cta="Enroll steps apply" label="Apply or book a call" /></div>
        </div>
      </section>

      {/* LEARN LIVE FROM ANYWHERE */}
      <section className="cl-sec" id="live" aria-labelledby="cy-live-title">
        <div className="cl-wrap">
          <div className="cx-head">
            <div>
              <p className="cl-eyebrow">Learn live, from anywhere</p>
              <h2 id="cy-live-title">Your time zone. <em>Your schedule.</em></h2>
            </div>
            <p className="cl-lede">Mentor-led online cohorts with evening and weekend options. Admissions confirms upcoming batch times.</p>
          </div>
          <figure className="cy-world">
            <Image src="/images/cyber-course/earth-city-lights.webp" alt="A map of the world at night, lit by city lights" fill sizes="(max-width: 1120px) 92vw, 1120px" />
          </figure>
          <ul className="cx-live">{cyberLive.map((l) => <li key={l.title}><h3>{l.title}</h3><p>{l.body}</p></li>)}</ul>
        </div>
      </section>

      {/* ABOUT */}
      <section className="cl-sec cl-sec-tint" aria-labelledby="cy-about-title">
        <div className="cl-wrap cl-about">
          <div className="cl-photo"><Image src="/images/claude-course/professional-laptop.webp" alt="A professional working on a laptop in a bright office" fill sizes="(max-width: 760px) 92vw, 520px" /></div>
          <div>
            <p className="cl-eyebrow" id="cy-about-title">About Datamarcos</p>
            <p className="cl-about-text">{claudeAbout}</p>
            <p className="cl-eyebrow" style={{ marginTop: 28 }}>Our mission</p>
            <p className="cl-mission"><em>{claudeMission}</em></p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cl-sec" id="faq" aria-labelledby="cy-faq-title">
        <div className="cl-wrap cl-faq-wrap">
          <div>
            <p className="cl-eyebrow">FAQs</p>
            <h2 id="cy-faq-title">The questions <em>we get asked most.</em></h2>
            <div className="cx-faq-side">
              <b>Still deciding?</b>
              <span>Talk to a counsellor before you apply.</span>
              <Apply cta="FAQ counsellor" label="Talk to a counsellor" ghost />
            </div>
          </div>
          <div className="cl-faq">
            {faqsPointingToFees(faqs).map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}{f.link && <> <a href={f.link.href}>{f.link.label}</a></>}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* GATED BROCHURE */}
      <section className="cl-sec cl-sec-tint" id="brochure" aria-labelledby="cy-bro-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">The full program guide</p>
          <h2 id="cy-bro-title">Read the <em>brochure.</em></h2>
          <p className="cl-lede">Modules, projects, tools, certificate and career services in one PDF.</p>
          <div className="ds-pdf cy-pdf"><GatedBrochureFrame src={course.brochure} title={`${course.fullTitle} brochure`} course={course.course} cover="/images/cyber-course/brochure-cover.webp" /></div>
        </div>
      </section>

      {/* FINAL CTA + THE SINGLE LEAD FORM */}
      <section className="cl-final cy-final" id="apply" aria-labelledby="cy-final-title">
        <Image className="cl-final-bg" src="/images/cyber-course/code-lines.webp" alt="" fill sizes="100vw" />
        <div className="cl-wrap cy-apply">
          <div>
            <h2 id="cy-final-title">Rebuild your security skills <em>with AI in the loop.</em></h2>
            <p>Eight weeks, live. Talk to admissions about your goals, background and preferred batch time.</p>
            <ul className="cy-apply-list">
              <li><UsersRound size={17} aria-hidden="true" /> Live, mentor-led sessions with Deepesh Mishra</li>
              <li><ShieldCheck size={17} aria-hidden="true" /> Placement support, not a job guarantee</li>
              <li><RotateCcw size={17} aria-hidden="true" /> <span><Link href="/refund-policy">7-day refund policy</Link>: ask within 7 days for a refund.</span></li>
              <li><PhoneCall size={17} aria-hidden="true" /> Next cohort starts {NEXT_COHORT_LONG}</li>
            </ul>
            <div className="cl-actions"><Brochure cta="Final curriculum" dark /></div>
            <p className="cl-other">Looking for something else? <Link href="/programs">See all programs</Link></p>
          </div>
          <InlineLeadForm
            idPrefix="cybersecurity-with-ai-apply"
            course={course.course}
            lockCourse
            cta={`${PREFIX} inline form (apply section)`}
            eyebrow={course.fullTitle}
            title="Request a call back."
            intro={APPLY_FEE_INTRO}
            submitLabel="Request my call"
            trust={course.trust}
            successTitle="Thanks{first}! Request received."
            successBody={course.successBody}
            successLinks={[{ label: "Download the brochure", href: brochureHref, download: true }]}
            minHeight={560}
          />
        </div>
        <div className="cl-wrap">
          <p className="cl-credits">Photos: code, server and laptop images CC0 via Unsplash/Wikimedia Commons; world city lights map: NASA (public domain).</p>
        </div>
      </section>
    </main>
  );
}
