import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Linkedin, PhoneCall, RotateCcw, ShieldCheck, UsersRound } from "lucide-react";
import { LearnerSpotlight, type SpotlightLearner } from "@/components/home/LearnerSpotlight";
import { LearnerVideoCard } from "@/components/home/LearnerVideoCard";
import { LearnerVideoStrip } from "@/components/home/LearnerVideoStrip";
import { ClaudeCertificate } from "@/components/program/claude/ClaudeCertificate";
import { FdeSectionNav, type FdeNavItem } from "@/components/program/fde/FdeSectionNav";
import { FdeCurriculum } from "@/components/program/fde/FdeCurriculum";
import { FeesEnrolment } from "@/components/program/FeesEnrolment";
import { ViewFeesLink } from "@/components/program/ViewFeesLink";
import { PlacementReadySection } from "@/components/ds/PlacementReady";
import { RiskStrip } from "@/components/ds/CourseTrust";
import { InlineLeadForm } from "@/components/lead/InlineLeadForm";
import { GatedBrochureFrame } from "@/components/lead/GatedBrochureFrame";
import { DEEPESH_LINKEDIN, learnerVideos, mikeHamataVideo } from "@/config/home";
import { APPLY_FEE_INTRO } from "@/config/fees";
import { NEXT_COHORT_LONG } from "@/config/cohort";
import { PLACEMENT_URL } from "@/config/placement";
import { site } from "@/config/site";
import { claudeAbout, claudeLogos, claudeMission, claudeStats, claudeWritten } from "@/config/claude-course";
import {
  cyberEnroll, cyberFacts, cyberModules, cyberOs, cyberProjects, cyberServiceDetail, cyberServices, cyberTools, cyberWho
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
  { id: "program", label: "Program" },
  { id: "roadmap", label: "Roadmap" },
  { id: "curriculum", label: "Curriculum" },
  { id: "projects", label: "Projects" },
  { id: "certificate", label: "Certificate" },
  { id: "feedback", label: "Learners" },
  { id: "career", label: "Career" },
  { id: "fees", label: "Fees" },
  { id: "faq", label: "FAQ" }
];

type Faq = { q: string; a: string; link?: { href: string; label: string } };

export function CyberCareerOSPage({ course, faqs, brochureHref, india }: { course: IntlCourse; faqs: Faq[]; brochureHref: string; india: boolean }) {
  const videos = videoOrder.map((id) => learnerVideos.find((v) => v.id === id)).filter((v): v is (typeof learnerVideos)[number] => Boolean(v));
  const Apply = ({ cta, label = "Apply now", ghost = false }: { cta: string; label?: string; ghost?: boolean }) => (
    <button type="button" className={`cl-btn ${ghost ? "cl-btn-ghost" : "cl-btn-primary"}`} data-dm-lead data-course={course.course} data-cta={`${PREFIX} - ${cta}`}>
      {label} <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
  const Brochure = ({ cta, dark = false }: { cta: string; dark?: boolean }) => (
    <a className={`cl-btn ${dark ? "cl-btn-ondark" : "cl-btn-ghost"}`} href={brochureHref} data-dm-download data-file={brochureHref} data-course={course.course} data-cta={`${PREFIX} - ${cta}`}>
      <ArrowDownToLine size={17} aria-hidden="true" /> Download brochure
    </a>
  );

  return (
    <main className="cl cy">
      {/* HERO */}
      <section className="cl-hero cy-hero" id="top" aria-labelledby="cy-hero-title">
        <Image className="cl-hero-bg" src="/images/cyber-course/matrix-screen.webp" alt="" fill priority sizes="100vw" />
        <div className="cl-hero-grid" aria-hidden="true" />
        <div className="cl-wrap cl-hero-inner">
          <div className="cl-hero-copy">
            <nav className="cy-crumbs" aria-label="Breadcrumb">
              <ol><li><Link href="/">Home</Link></li><li><Link href="/programs">Programs</Link></li><li aria-current="page">{course.fullTitle}</li></ol>
            </nav>
            <p className="cl-kicker"><span>Live</span> Cybersecurity with AI</p>
            <h1 id="cy-hero-title">Defend systems. Secure AI. <em>Launch a security career.</em></h1>
            <p className="cl-hero-sub">Eight weeks, live and mentor-led. Core cybersecurity, AI in security operations and LLM security, with 25+ hands-on labs.</p>
            <div className="cl-actions">
              <Apply cta="Hero apply" />
              <Brochure cta="Hero brochure" dark />
            </div>
            <div className="cy-hero-links"><ViewFeesLink /><span>Next cohort starts {NEXT_COHORT_LONG}</span></div>
            <ul className="cl-facts" aria-label="Program at a glance">
              {cyberFacts.map((f) => <li key={f.k}><b>{f.k}</b><span>{f.v}</span></li>)}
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

      <FdeSectionNav items={nav} course={course.course} brand={<>Cybersecurity·AI</>} ctaPrefix={PREFIX} />

      {/* STATS */}
      <section className="cl-stats" aria-label="Datamarcos in numbers">
        <ul className="cl-wrap">
          {claudeStats.map((s) => <li key={s.v}><b>{s.k}</b><span>{s.v}</span></li>)}
        </ul>
      </section>

      {/* CAREER OS */}
      <section className="cl-sec" id="career-os" aria-labelledby="cy-os-title">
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

      {/* PROGRAM CARD */}
      <section className="cl-sec cl-sec-tint" id="program" aria-labelledby="cy-prog-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">The program</p>
          <h2 id="cy-prog-title">Eight weeks. <em>Eleven modules. Six projects.</em></h2>
          <article className="cl-course">
            <div className="cl-course-head">
              <Image className="cl-course-bg" src="/images/cyber-course/server-rack.webp" alt="" fill sizes="(max-width: 1120px) 100vw, 1120px" />
              <div className="cl-course-headcopy">
                <p className="cl-course-tag">Core security · AI in SecOps · LLM security</p>
                <h3>Cybersecurity with AI</h3>
                <p className="cl-course-sub">Learn to recognize vulnerabilities, stop attacks and respond quickly to incidents, then use AI carefully in security work.</p>
              </div>
              <dl className="cl-course-meta">
                <div><dt>Duration</dt><dd>{course.durationLabel}</dd></div>
                <div><dt>Live training</dt><dd>45+ hours</dd></div>
                <div><dt>Hands-on labs</dt><dd>25+</dd></div>
                <div><dt>Real-time projects</dt><dd>6</dd></div>
              </dl>
            </div>
            <div className="cy-who">
              <p className="cl-phase">Who can apply</p>
              <ul>{cyberWho.map((w) => <li key={w.title}><b>{w.title}</b><span>{w.body}</span></li>)}</ul>
            </div>
            <div className="cl-course-foot">
              <p>{course.hoursPerWeek} · {course.formatLabel} · Recordings shared if you miss a session.</p>
              <div className="cl-actions"><Apply cta="Program card apply" /><Brochure cta="Program card brochure" /></div>
            </div>
          </article>
        </div>
      </section>

      {/* EXISTING PLACEMENT-READY ROADMAP (PR #72) */}
      <PlacementReadySection slug="cybersecurity-with-ai" course={course.course} ctaPrefix={PREFIX} />

      {/* CURRICULUM: 11 core modules + the existing 8-week AI security track */}
      <section className="cl-sec" id="curriculum" aria-labelledby="cy-curr-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Curriculum</p>
          <h2 id="cy-curr-title">Core security, <em>then AI security.</em></h2>
          <p className="cl-lede">Eleven core modules with hands-on labs, plus a week-by-week AI security track. Open any module.</p>
          <div className="cy-modules">
            {cyberModules.map((m, i) => (
              <details key={m.n} open={i === 0}>
                <summary><span className="cy-mod-n">Module {m.n}</span><b>{m.title}</b></summary>
                <ul>{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                {m.handsOn && <p className="cy-hands"><b>Hands-on:</b> {m.handsOn.join(" · ")}</p>}
              </details>
            ))}
          </div>
          <h3 className="cy-track-title">AI security track, <em>week by week</em></h3>
          <div className="ds-curr cy-curr"><FdeCurriculum phases={course.phases} /></div>
          <div className="cl-actions cl-actions-center"><Brochure cta="Curriculum brochure" /></div>
        </div>
      </section>

      {/* PROJECTS + TOOLS */}
      <section className="cl-sec cl-dark cy-proj" id="projects" aria-labelledby="cy-proj-title">
        <Image className="cy-proj-bg" src="/images/cyber-course/code-lines.webp" alt="" fill sizes="100vw" />
        <div className="cl-wrap">
          <p className="cl-eyebrow cl-eyebrow-dark">Real-time live projects</p>
          <h2 id="cy-proj-title">Six projects. <em>Real tools.</em></h2>
          <ul className="cy-projects">
            {cyberProjects.map((p, i) => <li key={p.title}><span>P{String(i + 1).padStart(2, "0")}</span><h3>{p.title}</h3><p>{p.body}</p></li>)}
          </ul>
          <p className="cy-capstone"><b>Plus the AI security capstone:</b> {course.projects.map((p) => p.title).join(" · ")}.</p>
          <h3 className="cy-tools-title">Tools you learn</h3>
          <ul className="cy-tools">{cyberTools.map((t) => <li key={t}>{t}</li>)}{course.toolGroups?.flatMap((g) => g.tools).filter((t) => !cyberTools.includes(t)).map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {/* CERTIFICATE */}
      <section className="cl-sec" id="certificate" aria-labelledby="cy-cert-title">
        <div className="cl-wrap cl-cert">
          <div>
            <p className="cl-eyebrow">Certification</p>
            <h2 id="cy-cert-title">Proof you can <em>show employers.</em></h2>
            <p className="cl-lede">Complete 45+ hours of live training, your 6 real-time projects and the AI security capstone to earn the Datamarcos certificate of completion.</p>
            <ul className="cl-checks">
              <li><Check size={18} aria-hidden="true" /> Present your capstone to your mentor</li>
              <li><Check size={18} aria-hidden="true" /> Add it to LinkedIn and your resume</li>
            </ul>
            <p className="cy-fine">A Datamarcos certificate of completion, not an official CompTIA, SANS or (ISC)² certification.</p>
          </div>
          <ClaudeCertificate
            program="Cybersecurity with AI"
            body="for successfully completing 45+ hours of live, instructor-led training, 6 real-time live projects and the AI security capstone."
            certNo="DM-CSA-XXXXX"
          />
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="cl-sec cl-sec-tint" id="feedback" aria-labelledby="cy-fb-title">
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

      {/* LOGO WALL */}
      <section className="cl-logos" aria-labelledby="cy-logos-title">
        <div className="cl-wrap">
          <p id="cy-logos-title" className="cl-logos-title">Teams our mentor has trained</p>
          <ul>
            {claudeLogos.map((l) => <li key={l.name}><Image src={l.src} alt={l.name} width={l.w} height={l.h} unoptimized /></li>)}
            <li className="cl-logos-more">and 200+ more</li>
          </ul>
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

      {/* FEES (existing price block, unchanged) */}
      <RiskStrip course={course.course} ctaPrefix={PREFIX} india={india} />
      <FeesEnrolment slug="cybersecurity-with-ai" />

      {/* LEARN LIVE FROM ANYWHERE */}
      <section className="cl-sec" id="live" aria-labelledby="cy-live-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">Learn live, from anywhere</p>
          <h2 id="cy-live-title">Your time zone. <em>Your schedule.</em></h2>
          <p className="cl-lede">Mentor-led online cohorts with evening and weekend options. Admissions confirms upcoming batch times.</p>
          <figure className="cy-world">
            <Image src="/images/cyber-course/earth-city-lights.webp" alt="A map of the world at night, lit by city lights" fill sizes="(max-width: 1120px) 92vw, 1120px" />
            <figcaption><span><b>Live online</b>Join from anywhere</span><span><b>Evenings &amp; weekends</b>Batch options across time zones</span><span><b>Recordings</b>Shared if you miss a session</span></figcaption>
          </figure>
        </div>
      </section>

      {/* HOW TO ENROLL */}
      <section className="cl-sec cl-sec-tint" id="enroll" aria-labelledby="cy-enroll-title">
        <div className="cl-wrap">
          <p className="cl-eyebrow">How to enroll</p>
          <h2 id="cy-enroll-title">Three steps <em>to start.</em></h2>
          <ol className="cl-steps">
            {cyberEnroll.map((s, i) => <li key={s}><span>0{i + 1}</span><p>{s}</p></li>)}
          </ol>
          <div className="cl-actions"><Apply cta="Enroll steps apply" label="Apply or book a call" /></div>
        </div>
      </section>

      {/* MENTOR + ABOUT */}
      <section className="cl-sec" id="mentor" aria-labelledby="cy-mentor-title">
        <div className="cl-wrap cl-mentor">
          <Image className="cl-mentor-img" src={site.founder.image} alt={site.founder.imageAlt} width={620} height={691} sizes="(max-width: 760px) 70vw, 340px" />
          <div>
            <p className="cl-eyebrow">Meet your lead mentor</p>
            <h2 id="cy-mentor-title">Deepesh <em>Mishra.</em></h2>
            <p className="cl-mentor-role">Founder, Datamarcos · Solution architect · M.Tech, BITS Pilani</p>
            <p className="cl-lede">Solution architect and corporate trainer with 18+ years of experience. He has trained 25,000+ professionals across 200+ organizations.</p>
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
      <section className="cl-sec cl-sec-tint" id="faq" aria-labelledby="cy-faq-title">
        <div className="cl-wrap cl-faq-wrap">
          <div>
            <p className="cl-eyebrow">FAQ</p>
            <h2 id="cy-faq-title">Good <em>questions.</em></h2>
          </div>
          <div className="cl-faq">
            {faqsPointingToFees(faqs).map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}{f.link && <> <a href={f.link.href}>{f.link.label}</a></>}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* GATED BROCHURE */}
      <section className="cl-sec" id="brochure" aria-labelledby="cy-bro-title">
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
            <h2 id="cy-final-title">Your security career <em>starts with one call.</em></h2>
            <p>Talk to admissions about your goals, background and preferred batch time.</p>
            <ul className="cy-apply-list">
              <li><UsersRound size={17} aria-hidden="true" /> Live, mentor-led sessions with Deepesh Mishra</li>
              <li><ShieldCheck size={17} aria-hidden="true" /> Placement support, not a job guarantee</li>
              <li><RotateCcw size={17} aria-hidden="true" /> <span><Link href="/refund-policy">7-day refund policy</Link>: ask within 7 days for a refund.</span></li>
              <li><PhoneCall size={17} aria-hidden="true" /> Next cohort starts {NEXT_COHORT_LONG}</li>
            </ul>
            <div className="cl-actions"><Brochure cta="Final brochure" dark /></div>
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
