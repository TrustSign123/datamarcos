import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, Building2, CalendarClock, ChevronDown, Clock3, GraduationCap,
  Hammer, MessageCircle, Play, RotateCcw, ShieldCheck, UsersRound
} from "lucide-react";
import { CareerOSJourney } from "@/components/ds/CareerOSJourney";
import { PLACEMENT_URL } from "@/config/placement";
import { TrainerCards } from "@/components/home-preview/TrainerCards";
import { VslPlayer } from "@/components/home-preview/VslPlayer";
import { HeroLeadForm } from "@/components/home-preview/HeroLeadForm";
import { MobileBar } from "@/components/home-preview/MobileBar";
import { LearnerVideoStrip } from "@/components/home/LearnerVideoStrip";
import { PressCoverage, PressLine } from "@/components/ds/PressCoverage";
import { ProgramCatalog } from "@/components/ds/ProgramCatalog";
import { LogoMarquee } from "@/components/ds/LogoMarquee";
import { StoryCard } from "@/components/ds/StoryCard";
import { catalogItems } from "@/config/catalog";
import { homeFaqs, learnerStories, learnerVideos, learnerFeedback } from "@/config/home";
import { PLACEMENTS_PATH } from "@/config/placements";
import { corporateProgrammes, programmeLabel } from "@/config/corporate";
import { faqsWithProgramFees } from "@/config/fees";
import { faqsForJsonLd, faqsForMarket } from "@/lib/geo";
import { getMarket } from "@/lib/geo-server";
import { env, site } from "@/config/site";
import { founderPersonJsonLd } from "@/lib/seo";
import { NEXT_COHORT_LONG, NEXT_COHORT_SHORT } from "@/config/cohort";
import { WEBINAR, webinarClosed } from "@/config/webinar";
import "./home-preview/home-preview.css";

const ogTitle = "4 Live Online AI & Data Engineering Courses with Deepesh Mishra | Datamarcos";
const ogDescription = "Forward Deployed AI Engineer, Generative AI & Agentic AI Engineer, Applied Agentic AI Certification and Advance Data Engineering with Applied GenAI & Agentic AI. Live online courses for students and working professionals, mentor-led by Deepesh Mishra.";

/** Organization JSON-LD: homepage only (moved out of the root layout). Facts come from config/site.ts. */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "EducationalOrganization", "LocalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/apple-icon.png`,
  foundingDate: "2021",
  image: `${site.url}/apple-icon.png`,
  description: "Datamarcos is a Noida-based technology learning company that runs four live, mentor-led online courses for students and working professionals: Forward Deployed AI Engineer, Generative AI & Agentic AI Engineer, Applied Agentic AI Certification, and Advance Data Engineering with Applied GenAI & Agentic AI. Founded by Deepesh Mishra, it has trained 25,000+ professionals across 200+ organizations in 10+ countries, and also offers technology training for teams.",
  email: site.email,
  telephone: "+91-88519-30644",
  address: { "@type": "PostalAddress", streetAddress: "Noida One, 303-304, Rasoolpur Nawada, Industrial Area, Sector 62", addressLocality: "Noida", addressRegion: "Uttar Pradesh", postalCode: "201309", addressCountry: "IN" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" }],
  areaServed: "IN",
  contactPoint: [{ "@type": "ContactPoint", contactType: "admissions", telephone: "+91-88519-30644", email: site.email, areaServed: "IN", availableLanguage: ["en", "hi"] }],
  founder: { "@id": `${site.url}/#deepesh-mishra` },
  sameAs: [
    "https://www.linkedin.com/company/datamarcos/",
    "https://www.linkedin.com/company/90980108/",
    "https://www.youtube.com/channel/UC9THirTqqPuvaLiuYfydCXw",
    "https://dev.to/datamarcos",
    "https://github.com/datamarcos-official",
    "https://huggingface.co/datamarcos",
    "https://www.instagram.com/datamarcos_official/",
    "https://www.quora.com/profile/Deepesh-Mishra-125",
    "https://www.slideshare.net/deepeshdatamarcos",
    "https://www.google.com/maps/place/Datamarcos/data=!4m2!3m1!1s0x0:0x748fc73adb2dbf52"
  ]
};

const founderSchema = founderPersonJsonLd();

const HOME_TITLE = "FDE, GenAI, Agentic AI & Data Engineering Courses | Datamarcos";
const HOME_DESCRIPTION = "4 live online courses for students and working professionals: FDE, GenAI & Agentic AI, Applied Agentic AI and Data Engineering. Live online, learn from anywhere. Fees and EMI options shared on a counsellor call.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/og/datamarcos-home.jpg", width: 1200, height: 630, alt: "Datamarcos – live AI and data engineering programs with Deepesh Mishra" }]
  },
  twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: ["/og/datamarcos-home.jpg"] }
};

function faqSchemaFor(faqs: typeof homeFaqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.link ? `${item.a} ${site.url.replace(/\/$/, "")}${item.link.href}` : item.a }
    }))
  };
}

const CTA = "Book a free counselling call";

const heroStats = [
  { value: "25,000+", label: "Learners trained" },
  { value: "18+", label: "Years of experience" },
  { value: "200+", label: "Organizations trained" }
];

const pathFinder = [
  { who: "Java, backend or full-stack engineer (2+ years)", goal: "Ship AI inside real companies", slug: "forward-deployed-ai-engineer", title: "Forward Deployed AI Engineer" },
  { who: "Python developer, QA or DevOps engineer", goal: "Build LLM apps, RAG and agents", slug: "genai-agentic-ai-engineer", title: "Generative AI & Agentic AI Engineer" },
  { who: "Data, SQL or analytics professional", goal: "Become a modern data engineer", slug: "advance-data-engineering-genai", title: "Advance Data Engineering with Applied GenAI & Agentic AI" },
  { who: "Working professional, any role", goal: "Build practical AI workflows and agents", slug: "applied-agentic-ai-certification", title: "Applied Agentic AI Certification" }
];

/** Mirrors the homepage "How you learn" band (app/page.tsx). */
const howItWorks = [
  { icon: UsersRound, title: "Live, mentor-led classes", body: "Weekend and evening live batches. Ask questions as you learn." },
  { icon: Hammer, title: "Real projects and capstones", body: "Build systems you can show in an interview." },
  { icon: GraduationCap, title: "Career track", body: "Resume, LinkedIn, portfolio and mock interviews." },
  { icon: BadgeCheck, title: "Placement support", body: "Verified capstone, then CareerOS for live openings." }
];

type LearnerCard = {
  name: string;
  image: string;
  before?: string;
  trackLabel: string;
  role?: string;
  org?: string;
  logo?: { src: string; alt: string };
  href: string;
};

/** Real learners from config/placements.ts & config/home.ts. Only confirmed companies/roles/before states shown. */
const learnerCards: LearnerCard[] = [
  {
    name: "Pravince Kumar",
    image: "/images/student-placements/pravince-kumar.webp",
    trackLabel: "Learned with Datamarcos",
    role: "Product Manager",
    org: "Google (Google Maps & DeepMind)",
    logo: { src: "/logos/companies/google.svg", alt: "Google" },
    href: "https://www.linkedin.com/in/pravincesingh/"
  },
  {
    name: "Uphar Tandon",
    image: "/images/student-placements/uphar-tandon.webp",
    trackLabel: "Learned with Datamarcos",
    role: "Technology professional",
    org: "Microsoft",
    logo: { src: "/logos/companies/microsoft.svg", alt: "Microsoft" },
    href: "https://www.linkedin.com/in/uphar-tandon-2563a636/"
  },
  {
    name: "Lakshan S J",
    image: "/images/student-placements/lakshan-j.webp",
    trackLabel: "Trained with Deepesh",
    role: "Software Engineer",
    org: "Hexaware Technologies",
    logo: { src: "/logos/companies/hexaware.svg", alt: "Hexaware Technologies" },
    href: "https://www.linkedin.com/in/lakshan013/"
  },
  {
    name: "Joydip Dutta",
    image: "/images/student-placements/joydip-dutta.webp",
    trackLabel: "Learned with Datamarcos",
    role: "Project Associate, AOCTestbed",
    org: "IIT Madras",
    href: "https://www.linkedin.com/in/joydip-dutta-b1878816b/"
  },
  {
    name: "Raghul K",
    image: "/images/learner-feedback/poster-raghul-k.webp",
    before: "Data Engineering learner",
    trackLabel: "Learned with Datamarcos · Data Engineering",
    role: "Data Engineer",
    href: "/images/learner-feedback/raghul-k-chat.webp"
  },
  {
    name: "Krishna Kumar",
    image: "/images/learner-reels/krishna-kumar.webp",
    trackLabel: "Learned with Datamarcos · Data Engineering",
    role: "Senior Consultant",
    org: "InPhase Solutions (Norway)",
    href: "https://www.instagram.com/datamarcos_official/reel/DeHU1_zz5Ha/"
  },
  {
    name: "Richard Leclézio",
    image: "/images/student-placements/richard-leclezio.jpeg",
    trackLabel: "Datamarcos learner",
    href: "https://www.linkedin.com/in/richard-leclezio/"
  },
  {
    name: "Sharoz Farhan Afridi",
    image: "/images/student-placements/sharoz-farhan-afridi.jpeg",
    trackLabel: "Datamarcos learner",
    href: "https://www.linkedin.com/in/sharoz-farhan-afridi/"
  }
];

const corporatePhotos = [
  { src: "/images/claude-course/training-1.webp", alt: "Deepesh with learners at a live training session" },
  { src: "/images/claude-course/training-2.webp", alt: "A Datamarcos data engineering and GenAI session" },
  { src: "/images/claude-course/training-3.webp", alt: "Learners at a hands-on Datamarcos workshop" },
  { src: "/images/applied-agentic-ai/classroom-novartis.webp", alt: "Datamarcos corporate training session" },
  { src: "/images/claude-course/cohort-group.webp", alt: "A Datamarcos cohort group photo" }
];

const videoOrder = ["krishna-kumar", "hema-natarajan", "mike-hamata", "ayushi-soni", "raghul-k"];

function Head({ id, eyebrow, title, sub, align = "center", light = false }: { id: string; eyebrow: string; title: React.ReactNode; sub?: React.ReactNode; align?: "center" | "left"; light?: boolean }) {
  return (
    <header className={`hp-head hp-head-${align}${light ? " hp-head-light" : ""}`}>
      <p className="hp-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {sub && <p className="hp-sub">{sub}</p>}
    </header>
  );
}

export default async function Home() {
  const market = await getMarket();
  const faqs = faqsForMarket(market, faqsWithProgramFees(market, homeFaqs));
  const stories = learnerStories.filter((s) => s.kind !== "peer");
  const videos = videoOrder.map((id) => learnerVideos.find((v) => v.id === id)).filter((v): v is (typeof learnerVideos)[number] => Boolean(v));

  return (
    <div className="hp">
      {/* 1. HERO: centered headline & subhead across top; 55% video+3 stats left, 40% lead form card right */}
      <section className="hp-hero hp-hero-ik" aria-labelledby="hp-hero-title">
        <div className="hp-wrap">
          <div className="hp-hero-top">
            <h1 id="hp-hero-title">AI is changing tech jobs. <em>Be the one who builds it.</em></h1>
            <p className="hp-hero-sub">Live, mentor-led programs in Forward Deployed AI, GenAI &amp; Agentic AI, and Data Engineering.</p>
          </div>
          <div className="hp-hero-cols">
            <div className="hp-hero-left">
              <VslPlayer />
              <p className="hp-vsl-caption"><Play size={14} aria-hidden="true" /> Watch: Deepesh Mishra on why AI skills matter now · 2 min</p>
              <dl className="hp-hero-stats" aria-label="Datamarcos in numbers">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <dd>{s.value}</dd>
                    <dt>{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="hp-hero-right">
              <HeroLeadForm cohortShort={NEXT_COHORT_SHORT} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOGO STRIP (existing LogoMarquee, real organisations only) */}
      <section className="hp-logos" aria-label="Where our learners work and teams we've trained">
        <div className="hp-wrap"><LogoMarquee /></div>
      </section>

      {/* 3b. MEDIA COVERAGE (Deepesh, 22 Dec 2026): ANI, The Tribune, Lokmat Times */}
      <PressCoverage />

      {/* 4. STUDENTS: career transformation portrait cards */}
      <section className="hp-sec hp-students" id="learners" aria-labelledby="hp-students-title">
        <div className="hp-wrap">
          <Head id="hp-students-title" eyebrow="Learner journeys" title={<>Real learners. <em>Real career moves.</em></>} sub="From learning at Datamarcos to roles at Google, Microsoft, Hexaware, IIT Madras and more." />
          <ul className="hp-learners-grid">
            {learnerCards.map((c) => (
              <li key={c.name} className="hp-learner-card">
                <a className="hp-learner-photo" href={c.href} target="_blank" rel="noreferrer" aria-label={`${c.name} profile`}>
                  <Image src={c.image} alt={`${c.name}, Datamarcos learner`} width={480} height={580} sizes="(max-width: 680px) 78vw, (max-width: 1024px) 44vw, 280px" />
                  <span className="hp-learner-badge">{c.trackLabel}</span>
                </a>
                <div className="hp-learner-body">
                  <h3>
                    <a href={c.href} target="_blank" rel="noreferrer">{c.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
                  </h3>
                  {c.before && (
                    <div className="hp-learner-step hp-learner-before">
                      <small>Before Datamarcos</small>
                      <span>{c.before}</span>
                    </div>
                  )}
                  {(c.org || c.role) ? (
                    <div className="hp-learner-step hp-learner-now">
                      <small>{c.org ? "Now at" : "Now"}</small>
                      {c.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="hp-learner-logo" src={c.logo.src} alt={c.logo.alt} loading="lazy" />
                      ) : c.org ? (
                        <strong className="hp-learner-org">{c.org}</strong>
                      ) : null}
                      {c.role && <span className="hp-learner-role">{c.role}</span>}
                    </div>
                  ) : (
                    <p className="hp-learner-community">Datamarcos community learner</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="hp-fine hp-center">Current roles as shown on each learner’s public LinkedIn profile or shared story. CareerOS placement support for every learner.</p>
          <p className="hp-center"><Link className="hp-link" href={PLACEMENTS_PATH}>See learner outcomes <ArrowRight size={14} aria-hidden="true" /></Link></p>
        </div>
      </section>

      {/* 5. PROGRAMS */}
      <section className="hp-sec hp-soft" id="programs" aria-labelledby="hp-programs-title">
        <div className="hp-wrap">
          <Head id="hp-programs-title" eyebrow="Programs" title={<>Choose a learning path <em>that matches your goal.</em></>} sub="Start from your background. We’ll point you to the right AI program." />
          <ul className="hp-finder">
            {pathFinder.map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}`}>
                  <small>I am a</small>
                  <b>{p.who}</b>
                  <span>{p.goal}</span>
                  <em>{p.title} <ArrowRight size={14} aria-hidden="true" /></em>
                </Link>
              </li>
            ))}
          </ul>
          <ProgramCatalog items={catalogItems(market)} ctaPrefix="Homepage - program card" />
          <p className="hp-fine hp-center">Includes structured placement support via CareerOS.</p>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="hp-sec" aria-labelledby="hp-how-title">
        <div className="hp-wrap">
          <Head id="hp-how-title" eyebrow="How it works" title={<>From first class to <em>career-ready.</em></>} />
          <ol className="hp-steps">
            {howItWorks.map((s, i) => (
              <li key={s.title}>
                <span className="hp-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <s.icon size={22} aria-hidden="true" />
                <b>{s.title}</b>
                <span>{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. MID CTA */}
      <section className="hp-mid" aria-labelledby="hp-mid-title">
        <div className="hp-wrap hp-mid-card">
          <div>
            <h2 id="hp-mid-title">Not sure which program fits?</h2>
            <p>Book a free 15-minute counselling call. We’ll look at your background and goals and suggest the right track.</p>
          </div>
          <button type="button" className="ds-btn ds-btn-white ds-btn-lg" data-dm-lead data-cta={`Homepage - mid - ${CTA}`}>{CTA} <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </section>

      {/* 8. INSTRUCTORS */}
      <section className="hp-sec hp-soft" aria-labelledby="hp-mentor-title">
        <div className="hp-wrap">
          <Head id="hp-mentor-title" eyebrow="Instructors & mentors" title={<>Learn from <em>practitioners.</em></>} />
          <PressLine />
          <TrainerCards />
          {!webinarClosed() && (
            <p className="hp-webinar-note">
              Planning a move into AI? Apply for Deepesh Mishra&apos;s <Link href={WEBINAR.path}>AI Career Webinar and exclusive mentorship session</Link> on {WEBINAR.dateLabel} at {WEBINAR.timeLabel}. Live online, for {WEBINAR.seats} shortlisted professionals.
            </p>
          )}
        </div>
      </section>

      {/* 9. LEARNER VIDEO TESTIMONIALS + WRITTEN STORIES */}
      <section className="hp-sec" id="learner-videos" aria-labelledby="hp-videos-title">
        <div className="hp-wrap">
          <Head id="hp-videos-title" eyebrow="Learner stories" title={<>Hear it from <em>our learners.</em></>} sub="Real Datamarcos learners on the live classes and what they built. Tap a video to play." />
          <LearnerVideoStrip videos={videos} />
          <div className="hp-stories">
            {stories.slice(0, 3).map((s) => <StoryCard key={s.id} story={s} />)}
          </div>
          <ul className="hp-quotes">
            {learnerFeedback.map((f) => (
              <li key={f.id}><blockquote>“{f.quote}”</blockquote><b>{f.name}</b><span>{f.role} · {f.source}</span></li>
            ))}
          </ul>
          <p className="hp-fine hp-center">Shared by the learners themselves. Every learner’s story is their own.</p>
        </div>
      </section>

      {/* 10. CORPORATE TRAINING PROOF */}
      <section className="hp-sec hp-soft" aria-labelledby="hp-corp-title">
        <div className="hp-wrap">
          <Head id="hp-corp-title" eyebrow="Trusted by teams" title={<>Teams we’ve <em>trained.</em></>} sub="Our founder-led team has trained teams across 200+ organizations, including:" />
          <div className="hp-corp-photos">
            {corporatePhotos.map((p, i) => (
              <div key={p.src} className={i === 0 ? "hp-corp-big" : undefined}><Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 50vw, 380px" /></div>
            ))}
          </div>
          <ul className="hp-chips">{corporateProgrammes.filter((p) => p.strip).map((p) => <li key={p.org}><Building2 size={14} aria-hidden="true" /> {programmeLabel(p)}</li>)}</ul>
          <p className="hp-center"><Link className="hp-link" href="/corporate-training">Corporate training for your team <ArrowRight size={14} aria-hidden="true" /></Link></p>
        </div>
      </section>

      {/* 11. FAQ */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaFor(faqsForJsonLd(faqs))) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
      <section className="hp-sec" id="faq" aria-labelledby="hp-faq-title">
        <div className="hp-wrap hp-faq-grid">
          <div>
            <Head id="hp-faq-title" eyebrow="Before you join" title={<>Questions, <em>answered.</em></>} align="left" />
            <ul className="hp-trust">
              <li><ShieldCheck size={18} aria-hidden="true" /> Structured placement support via CareerOS</li>
              <li><RotateCcw size={18} aria-hidden="true" /> <Link href="/refund-policy">7-day refund policy</Link></li>
              <li><CalendarClock size={18} aria-hidden="true" /> All batches start {NEXT_COHORT_LONG}</li>
              <li><Clock3 size={18} aria-hidden="true" /> Live online, weekend &amp; evening batches</li>
            </ul>
            <a className="ds-btn ds-btn-ghost" href={env.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp</a>
          </div>
          <div className="hp-faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary><span>{item.q}</span><ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{item.a}</p>
                {item.link && <p><Link href={item.link.href}>{item.link.label} <ArrowRight size={14} aria-hidden="true" /></Link></p>}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. CAREEROS: dedicated placement-support section (existing CareerOSJourney with real career.datamarcos.com screenshots) */}
      <div className="hp-cos">
        <CareerOSJourney id="careeros" ctaPrefix="Homepage - CareerOS" hideDisclaimer />
        <div className="hp-wrap hp-cos-cta">
          <a className="ds-btn ds-btn-primary ds-btn-lg" href={PLACEMENT_URL} target="_blank" rel="noopener noreferrer">Explore CareerOS at career.datamarcos.com <ArrowUpRight size={18} aria-hidden="true" /></a>
          <span>Structured placement support across portfolio, mock interviews and referrals.</span>
        </div>
      </div>

      {/* 12. FINAL CTA */}
      <section className="hp-final" aria-labelledby="hp-final-title">
        <div className="hp-wrap hp-final-card">
          <p className="hp-eyebrow hp-eyebrow-light">Next step</p>
          <h2 id="hp-final-title">Ready to build with AI?</h2>
          <p>Talk to a counsellor about your background and goals, and find the right program.</p>
          <div className="hp-actions hp-center-actions">
            <button type="button" className="ds-btn ds-btn-white ds-btn-lg" data-dm-lead data-cta={`Homepage - final - ${CTA}`}>{CTA} <ArrowRight size={18} aria-hidden="true" /></button>
            <a className="ds-btn ds-btn-outline-light ds-btn-lg" href={env.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp</a>
          </div>
          <ul className="hp-final-assure">
            <li><Briefcase size={15} aria-hidden="true" /> CareerOS placement support</li>
            <li><RotateCcw size={15} aria-hidden="true" /> 7-day refund policy</li>
            <li><CalendarClock size={15} aria-hidden="true" /> Starts {NEXT_COHORT_LONG}</li>
          </ul>
        </div>
      </section>

      <MobileBar whatsappUrl={env.whatsappUrl} cta={CTA} />
    </div>
  );
}
