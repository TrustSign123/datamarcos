import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Blocks, Clock3, Download, Sparkles } from "lucide-react";
import { SectionHead } from "@/components/ds/Section";
import { homePrograms } from "@/config/home";
import { CLAUDE_COURSE, CLAUDE_COURSE_BROCHURE, CLAUDE_COURSE_PATH } from "@/config/lead";

/**
 * "For job seekers" homepage section (Deepesh, 30 Nov 2026). Featured: the new no-code Claude course.
 * Facts come from its course page / brochure only. No fees, no start date, no region names.
 * Siblings are the existing job-oriented flagship programs (facts from config/home.ts).
 */
const siblingSlugs = ["genai-agentic-ai-engineer", "forward-deployed-ai-engineer", "advance-data-engineering-genai"];

export function JobSeekersSection() {
  const siblings = siblingSlugs.map((slug) => homePrograms.find((p) => p.slug === slug)).filter((p): p is (typeof homePrograms)[number] => Boolean(p));
  return (
    <section className="ds-section js-sec" id="for-job-seekers" aria-labelledby="home-jobseekers-title">
      <div className="ds-wrap">
        <SectionHead id="home-jobseekers-title" eyebrow="For job seekers" title={<>Built for job seekers. <em>Skills, portfolio, career support.</em></>} sub="Programs that end with work you can show and help with your job search." />

        <article className="js-feature">
          <Link href={CLAUDE_COURSE_PATH} className="js-poster" aria-label="Explore the Applied Agentic AI with Claude program" data-cta="Home job seekers - poster">
            <Image src="/images/claude-course/learner-smile.webp" alt="" fill sizes="(max-width: 900px) 92vw, 560px" />
            <span className="js-poster-shade" aria-hidden="true" />
            <span className="js-poster-top">
              <span className="js-new">New</span>
              <span className="js-cos"><Sparkles size={13} aria-hidden="true" /> Career OS</span>
            </span>
            <span className="js-poster-body">
              <span className="js-poster-kicker">No-code · Claude-based</span>
              <span className="js-poster-title">Applied Agentic AI with Claude</span>
              <span className="js-poster-facts"><span>8 weeks</span><span>40 live hours</span><span>5 real builds</span></span>
            </span>
          </Link>
          <div className="js-feature-body">
            <p className="js-feature-tag">New program · Career OS</p>
            <h3>Build AI agents with Claude. <em>No coding required.</em></h3>
            <p className="js-feature-sub">Learn live, build five real AI workflows and agents, and get help with your resume, CV, LinkedIn and interviews, all in one Career OS.</p>
            <ul className="js-points">
              <li><Clock3 size={16} aria-hidden="true" /> 8 weeks · 40 live hours</li>
              <li><Blocks size={16} aria-hidden="true" /> 5 real builds for your portfolio</li>
              <li><BadgeCheck size={16} aria-hidden="true" /> Certificate + capstone</li>
              <li><Sparkles size={16} aria-hidden="true" /> No-code, Claude-based</li>
            </ul>
            <div className="js-actions">
              <Link className="ds-btn ds-btn-primary" href={CLAUDE_COURSE_PATH} data-cta="Home job seekers - Explore the program">Explore the program <ArrowRight size={16} aria-hidden="true" /></Link>
              <a className="ds-btn ds-btn-ghost" href={CLAUDE_COURSE_BROCHURE} data-course={CLAUDE_COURSE} data-cta="Home job seekers - Download brochure"><Download size={16} aria-hidden="true" /> Brochure</a>
            </div>
          </div>
        </article>

        <ul className="js-siblings" aria-label="More job-oriented programs">
          {siblings.map((p) => (
            <li key={p.slug}>
              <Link href={`/programs/${p.slug}`} className="js-sib" data-cta={`Home job seekers - ${p.title}`}>
                <span className="js-sib-img"><Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 760px) 30vw, 140px" /></span>
                <span className="js-sib-body">
                  <b>{p.title}</b>
                  <small>{p.facts.slice(0, 2).join(" · ")}</small>
                  <span className="js-sib-go">Explore <ArrowUpRight size={14} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="ds-fine ds-center">Placement support, not a job guarantee.</p>
      </div>
    </section>
  );
}
