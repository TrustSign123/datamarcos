import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarDays, Check, Gift, Lock, Map, PhoneCall, Radio, Users } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { WEBINAR, webinarClosed } from "@/config/webinar";
import { pressCoverage } from "@/config/press";
import { WebinarApplyForm } from "@/components/webinar/WebinarApplyForm";
import { WebinarCountdown } from "@/components/webinar/WebinarCountdown";
import { WebinarVideo } from "@/components/webinar/WebinarVideo";
import "./webinar.css";

const TITLE = "AI Career Webinar + Exclusive Mentorship with Deepesh Mishra";
const DESCRIPTION = `Apply for a live online AI Career Webinar and exclusive mentorship session with Deepesh Mishra on ${WEBINAR.dateLabel.replace("Saturday, ", "")}, ${WEBINAR.timeLabel}.`;

export const metadata: Metadata = pageMetadata({ path: WEBINAR.path, title: TITLE, description: DESCRIPTION });

// Re-render at most once a minute so the closed state appears soon after the start time; the form and API also check the time.
export const revalidate = 60;

const inStore = [
  "Understand where the AI industry is heading",
  "Explore emerging AI & FDE career opportunities",
  "Discover the skills required to stay ahead in the AI ecosystem",
  "Understand how to leverage your existing experience for an AI career transition",
  "Interactive discussions and live Q&A",
  "Exclusive mentorship and career guidance from Deepesh"
];

const steps = [
  { n: "1", title: "Apply", body: "Submit your updated CV, LinkedIn profile and AI career aspirations." },
  { n: "2", title: "Profile review", body: "Your profile is evaluated and shared with the founder." },
  { n: "3", title: "Exclusive invitation", body: `Only ${WEBINAR.seats} shortlisted professionals receive an exclusive invitation.` }
];

const credentials = ["BITS Pilani Alumnus", "Esteemed Faculty, IIT Patna", "18+ Years of Teaching Experience"];

const companies = [
  { name: "Yahoo", src: "/logos/companies/yahoo.svg" },
  { name: "EY", src: "/logos/companies/ey.svg" },
  { name: "Deloitte", src: "/logos/companies/deloitte.svg" },
  { name: "Adobe", src: "/logos/companies/adobe.svg" },
  { name: "HSBC", src: "/logos/companies/hsbc.svg" }
];

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "AI Career Webinar + Exclusive Mentorship Session with Deepesh Mishra",
  description: DESCRIPTION,
  startDate: WEBINAR.startsAt,
  endDate: WEBINAR.endDate,
  image: [`${site.url}/images/advance-data-engineering-genai/classroom-workshop.jpg`],
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: `${site.url}${WEBINAR.path}` },
  organizer: { "@type": "Organization", name: site.name, url: site.url },
  performer: { "@type": "Person", name: "Deepesh Mishra", jobTitle: "Founder & CEO" },
  url: `${site.url}${WEBINAR.path}`
};

export default function AiCareerWebinarPage() {
  const closed = webinarClosed();
  return (
    <div className="wb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />

      {/* HERO + FORM */}
      <section className="wb-hero" aria-labelledby="wb-title">
        <div className="wb-wrap wb-hero-grid">
          <div className="wb-hero-copy">
            <p className="wb-badge"><Lock size={14} aria-hidden="true" /> AI Career Webinar + Exclusive Mentorship Session with Deepesh Mishra</p>
            <h1 id="wb-title">Your current skills got you here. <em>What will take you to the next level?</em></h1>
            <p className="wb-sub">The next phase of the tech industry belongs to professionals who can combine their existing expertise with AI.</p>
            <ul className="wb-meta" aria-label="Webinar details">
              <li><CalendarDays size={17} aria-hidden="true" /> {WEBINAR.dateLabel}</li>
              <li><Radio size={17} aria-hidden="true" /> {WEBINAR.timeLabel} · Live online</li>
              <li><Users size={17} aria-hidden="true" /> Only {WEBINAR.seats} professionals</li>
            </ul>
            <WebinarCountdown />
            <p className="wb-open">
              {closed ? "Applications closed." : <><span className="wb-dot" aria-hidden="true" /> Applications open, only {WEBINAR.seats} professionals will be shortlisted.</>}
            </p>
            <a className="wb-btn wb-hero-cta" href="#apply">Apply for consideration <ArrowRight size={18} aria-hidden="true" /></a>
            <aside className="wb-perks" aria-labelledby="wb-perks-title">
              <p className="wb-perks-kicker"><Gift size={15} aria-hidden="true" /> For shortlisted professionals</p>
              <h2 id="wb-perks-title">Shortlisted? Here&apos;s what you get, free.</h2>
              <ul>
                <li><span className="wb-perk-ic"><PhoneCall size={18} aria-hidden="true" /></span><span><b>Free 1:1 career counselling call</b> <em className="wb-perk-worth">worth ₹3,000</em>, for eligible professionals.</span></li>
                <li><span className="wb-perk-ic"><Map size={18} aria-hidden="true" /></span><span><b>Free AI / Forward Deployed Engineer career blueprint</b>, shared after the session.</span></li>
                <li><span className="wb-perk-ic"><Check size={18} aria-hidden="true" /></span><span><b>A step-by-step learning roadmap</b> from where you are to an FDE role, shared after the session.</span></li>
              </ul>
              <p className="wb-perks-note">Only for the {WEBINAR.seats} shortlisted professionals. Applying does not mean you are selected.</p>
            </aside>
          </div>
          <div className="wb-hero-form" id="apply">
            <WebinarApplyForm initialClosed={closed} />
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="wb-sec wb-video-sec" aria-labelledby="wb-video-title">
        <div className="wb-wrap wb-narrow">
          <h2 id="wb-video-title" className="wb-h2">Hear from <em>Deepesh Mishra</em></h2>
          <WebinarVideo />
        </div>
      </section>

      {/* WHAT'S IN STORE */}
      <section className="wb-sec wb-soft" aria-labelledby="wb-store-title">
        <div className="wb-wrap wb-store-grid">
          <div>
            <p className="wb-eyebrow">What&apos;s in store</p>
            <h2 id="wb-store-title" className="wb-h2">One focused session on <em>your next career move in AI</em></h2>
            <ul className="wb-list">
              {inStore.map((item) => <li key={item}><Check size={18} aria-hidden="true" /> <span>{item}</span></li>)}
            </ul>
          </div>
          <figure className="wb-photo">
            <Image src="/images/advance-data-engineering-genai/classroom-workshop.jpg" alt="Deepesh Mishra with learners at an in-person Datamarcos training workshop" width={2304} height={1028} sizes="(max-width: 900px) 92vw, 520px" />
          </figure>
        </div>
      </section>

      {/* HOW SELECTION WORKS */}
      <section className="wb-sec" aria-labelledby="wb-steps-title">
        <div className="wb-wrap">
          <p className="wb-eyebrow wb-center">How selection works</p>
          <h2 id="wb-steps-title" className="wb-h2 wb-center">This isn&apos;t an open-registration webinar.</h2>
          <ol className="wb-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="wb-step-n" aria-hidden="true">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* MENTOR */}
      <section className="wb-sec wb-mentor-sec" aria-labelledby="wb-mentor-title">
        <div className="wb-wrap wb-mentor">
          <div className="wb-mentor-photo">
            <Image src={site.founder.image} alt={site.founder.imageAlt} width={620} height={691} sizes="(max-width: 700px) 60vw, 280px" />
          </div>
          <div className="wb-mentor-copy">
            <p className="wb-eyebrow">Your mentor</p>
            <h2 id="wb-mentor-title" className="wb-h2">Deepesh Mishra</h2>
            <p className="wb-mentor-role">Founder &amp; CEO, Datamarcos</p>
            <ul className="wb-creds">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
            <div className="wb-logos" aria-label="Companies Deepesh has worked with">
              <span>Worked with</span>
              {companies.map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.name} src={c.src} alt={c.name} loading="lazy" />
              ))}
            </div>
            <p className="wb-featured">
              <span>As featured in</span>
              {pressCoverage.map((p, i) => (
                <span key={p.publisher}>{i > 0 && <span aria-hidden="true"> · </span>}<a href={p.url} target="_blank" rel="noopener noreferrer">{p.publisher}</a></span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="wb-close" aria-labelledby="wb-close-title">
        <div className="wb-wrap wb-narrow">
          <h2 id="wb-close-title">Don&apos;t just watch the AI revolution unfold. <em>Position yourself to be part of it.</em></h2>
          <p>{WEBINAR.seats} professionals. One exclusive mentorship experience. Your next career move starts here.</p>
          <p className="wb-close-perks">Shortlisted professionals get a free counselling call worth ₹3,000, the career blueprint and a step-by-step learning roadmap.</p>
          <a className="wb-btn wb-btn-light" href="#apply">{closed ? "Applications closed" : "Apply for consideration"} <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      {!closed && (
        <div className="wb-sticky">
          <span>{WEBINAR.dateLabel.replace("Saturday, ", "Sat, ")} · {WEBINAR.timeLabel}</span>
          <a className="wb-btn" href="#apply">Apply now</a>
        </div>
      )}
    </div>
  );
}
