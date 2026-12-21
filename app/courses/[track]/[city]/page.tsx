import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, Laptop, MapPin } from "lucide-react";
import { CITIES, CITY_LOCAL, CITY_LOCAL_EXTRA, CITY_LOCAL_THIRD, TRACK_PORTFOLIO, TRACKS, cityPath, type City, type Track } from "@/config/city-pages";
import { NEXT_COHORT_LONG } from "@/config/cohort";
import { cohortFor, NEW_YEAR_BATCH } from "@/config/new-year-batch";
import { NewYearBanner } from "@/components/newyear/NewYearBatch";
import { PROGRAM_PRICE, type FeeSlug } from "@/config/fees";
import { PLACEMENT_URL } from "@/config/placement";
import { site } from "@/config/site";
import { approvedGuides } from "@/lib/guides";
import "./city.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRACKS.flatMap((t) => CITIES.map((c) => ({ track: t.slug, city: c.slug })));
}

function find(track: string, city: string): { t: Track; c: City; ti: number; ci: number } | null {
  const ti = TRACKS.findIndex((t) => t.slug === track);
  const ci = CITIES.findIndex((c) => c.slug === city);
  if (ti < 0 || ci < 0) return null;
  return { t: TRACKS[ti], c: CITIES[ci], ti, ci };
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export async function generateMetadata({ params }: { params: Promise<{ track: string; city: string }> }): Promise<Metadata> {
  const { track, city } = await params;
  const f = find(track, city);
  if (!f) return {};
  const path = cityPath(f.t.slug, f.c.slug);
  const titles = [
    `${f.t.name} Course for ${f.c.name} Learners | Live Online`,
    `Live Online ${f.t.name} for Learners in ${f.c.name} | Datamarcos`,
    `${f.t.name} Training, Live Online from ${f.c.name} | Datamarcos`
  ];
  const title = titles[(f.ti + f.ci) % titles.length];
  const description = `${f.t.name}: ${f.t.duration}, live online for learners in ${f.c.name}. Next cohort starts ${cohortFor(f.t.slug).long}${cohortFor(f.t.slug).newYear ? ` (${NEW_YEAR_BATCH.label})` : ""}. Mentor-led classes, projects and placement support.`;
  return {
    title,
    description,
    alternates: { canonical: `${site.url}${path}` },
    openGraph: { title, description, url: `${site.url}${path}`, type: "website" }
  };
}

/** Varied, city- and track-specific prose. Picks variants by (track, city) index so neighbouring pages read differently. */
function copy(t: Track, c: City, ti: number, ci: number) {
  const v = (ti * 2 + ci) % 5;
  const h1 = [
    `${t.name} for learners in ${c.name}`,
    `Learn ${t.name} live online from ${c.name}`,
    `${t.name}: live online classes for ${c.name}`,
    `${t.name} live online: a practical guide for learners in ${c.name}`,
    `Live online ${t.name} program for ${c.name}`
  ][v];
  const intro = [
    `If you live or work in ${c.name} and want to build job-ready skills in ${t.name}, you can join Datamarcos live online. Every class is taught live by mentors, so you ask questions in real time from home, the office or anywhere in ${c.short}. The next cohort starts on ${cohortFor(t.slug).long}.`,
    `Learners in ${c.name} join the same live online ${t.name} cohort as students across India. There is no commute and no classroom to travel to: you attend live sessions online, work on projects between classes and get mentor feedback. The program runs for ${t.duration}, and the next cohort starts on ${cohortFor(t.slug).long}.`,
    `Datamarcos runs ${t.name} as a live online program, which means professionals in ${c.name} can study without relocating or travelling across the city. Sessions are mentor-led and interactive. ${c.angles[t.slug]}`,
    `Looking for ${t.name} training while based in ${c.name}? Datamarcos teaches it live online, with mentors, labs and projects. It is built for ${t.audience}. The next cohort starts on ${cohortFor(t.slug).long}.`,
    `From ${c.name}, you can train for ${t.name} in live online classes with Datamarcos mentors. The format suits working professionals: ${t.timing.charAt(0).toLowerCase()}${t.timing.slice(1)} ${c.angles[t.slug]}`
  ][v];
  const why = [
    `Why learn live online from ${c.name}? You keep your job and routine, attend live sessions at scheduled times in IST, and still get the interaction of a classroom: live demos, Q&A and project reviews. Recordings help when a deadline or a late meeting gets in the way.`,
    `Many ${c.name} professionals balance long workdays with upskilling. A live online cohort gives you a fixed weekly rhythm, peers working on the same projects and mentors who review your work, without losing hours to travel.`,
    `Studying live online from ${c.name} means the quality of teaching does not depend on where you live. You get the same mentors, syllabus and projects as every other learner in the cohort, plus placement support after you build your portfolio.`,
    `For ${c.name} learners, the live online format removes the choice between a busy week and learning. Sessions are scheduled with working professionals in mind, and you can revisit recordings while you finish labs and projects.`,
    `A live online cohort also connects ${c.name} learners with peers in other cities, which widens the perspectives and project discussions you learn from.`
  ][(v + ci) % 5];
  const schedule = [
    `Batch timing for ${c.name} learners: ${t.timing} Because classes are online, learners across Indian time zones attend the same IST schedule.`,
    `How the week looks: ${t.timing} Your counsellor confirms the exact session days and times for the ${cohortFor(t.slug).long} cohort before you enrol.`,
    `Timings are planned in IST for working professionals. ${t.timing}`
  ][(ti + ci) % 3];
  return { h1, intro, why, schedule };
}

function faqs(t: Track, c: City, ti: number, ci: number) {
  const base = [
    { q: [`Can I join ${t.name} from ${c.name}?`, `Is ${t.name} available to learners living in ${c.name}?`, `How do ${c.name} learners attend ${t.name}?`, `Can I take ${t.name} while working in ${c.name}?`, `Do ${c.name} students get live access to ${t.name}?`][ci], a: `Yes. ${t.name} is live online, so learners in ${c.name} attend the same live sessions as learners elsewhere in India. You need a laptop and a stable internet connection.` },
    { q: [`What are the class timings for learners in ${c.name}?`, `When are live sessions held for the ${c.name} batch?`, `Are ${t.name} classes scheduled after work hours in ${c.name}?`, `What does a typical week look like for a learner in ${c.name}?`, `How are session times set for ${c.name} learners?`][(ci + ti) % 5], a: `${t.timing} All times are in IST, which is the local time in ${c.short}.` },
    { q: `Is there a Datamarcos classroom or centre in ${c.name}?`, a: `No. The program is delivered live online for learners in ${c.name}. Datamarcos is based in Noida, and classes, labs and mentor sessions all run online.` },
    { q: `When does the next ${t.name} cohort start?`, a: `The next cohort starts on ${cohortFor(t.slug).long}.` },
    { q: `What placement support do ${c.name} learners get?`, a: `Placement support includes portfolio projects, resume and LinkedIn reviews, mock interviews and CareerOS, which lists live AI and data openings and tracks your applications.` }
  ];
  const extra = [
    { q: `Do I get recordings if I miss a live class?`, a: `Recordings are shared for live sessions, so you can catch up if work or travel in ${c.name} keeps you away, and ask mentors about doubts in the next session.` },
    { q: `Who is ${t.name} meant for?`, a: `It is built for ${t.audience}. A counsellor can check fit for your background on a free call.` },
    { q: `How long is the program?`, a: `${t.name} runs for ${t.duration}, live online.` }
  ];
  const rot = (ti + ci) % extra.length;
  const all = [...base, extra[rot], extra[(rot + 1) % extra.length], ...CITY_LOCAL[c.slug].faqs];
  const co = cohortFor(t.slug);
  // Hand-written city FAQs name the shared cohort date; swap it for the New Year batch on the two courses.
  return co.newYear ? all.map((f) => ({ q: f.q, a: f.a.replaceAll(NEXT_COHORT_LONG, co.long) })) : all;
}

export default async function CityCoursePage({ params }: { params: Promise<{ track: string; city: string }> }) {
  const { track, city } = await params;
  const f = find(track, city);
  if (!f) notFound();
  const { t, c, ti, ci } = f;
  const path = cityPath(t.slug, c.slug);
  const url = `${site.url}${path}`;
  const text = copy(t, c, ti, ci);
  const faq = faqs(t, c, ti, ci);
  const price = PROGRAM_PRICE[t.feeSlug as FeeSlug];
  const market = c.market[t.slug];
  const source = `city-${t.slug}-${c.slug}`;
  const siblings = CITIES.filter((x) => x.slug !== c.slug);
  const otherTracks = TRACKS.filter((x) => x.slug !== t.slug);
  const guides = t.guides.map((slug) => approvedGuides.find((g) => g.slug === slug)).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const sectionOrder = (ti + ci) % 2 === 0 ? ["syllabus", "market"] : ["market", "syllabus"];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": `${url}#course`,
      name: `${t.name} (live online, for learners in ${c.name})`,
      description: `${t.name}: ${t.duration}, live online for learners in ${c.name}. Mentor-led classes, projects and placement support.`,
      url,
      provider: { "@type": "Organization", name: "Datamarcos", url: "https://www.datamarcos.com" },
      inLanguage: "en-IN",
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", startDate: cohortFor(t.slug).iso }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Programs", item: `${site.url}/programs` },
        { "@type": "ListItem", position: 3, name: t.name, item: `${site.url}${t.coursePath}` },
        { "@type": "ListItem", position: 4, name: c.name, item: url }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } }))
    }
  ];

  const syllabusSection = (
    <section key="syllabus" className="cp-section" aria-labelledby="cp-syllabus">
      <h2 id="cp-syllabus">Syllabus summary</h2>
      <ol className="cp-syllabus">
        {t.syllabus.map((s) => (
          <li key={s.title}><strong>{s.title}</strong><span>{s.detail}</span></li>
        ))}
      </ol>
      <p><Link href={t.coursePath}>See the full {t.name} syllabus and projects <ArrowRight size={14} aria-hidden="true" /></Link></p>
    </section>
  );
  const marketSection = (
    <section key="market" className="cp-section" aria-labelledby="cp-market">
      <h2 id="cp-market">{t.name} and the {c.name} tech job market</h2>
      <p>{market.text}</p>
      <p>{c.angles[t.slug]}</p>
      <p className="cp-sources">Source{market.sources.length > 1 ? "s" : ""}: {market.sources.map((s, i) => (
        <span key={s.url}>{i > 0 ? "; " : ""}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></span>
      ))}</p>
    </section>
  );

  return (
    <div className="cp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="cp-hero">
        <div className="container">
          <nav className="cp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/programs">Programs</Link></li>
              <li><Link href={t.coursePath}>{t.name}</Link></li>
              <li aria-current="page">{c.name}</li>
            </ol>
          </nav>
          <p className="cp-kicker"><MapPin size={14} aria-hidden="true" /> Live online · for learners in {c.name}</p>
          <h1>{text.h1}</h1>
          <p className="cp-intro">{text.intro}</p>
          <ul className="cp-facts">
            <li><Clock3 size={16} aria-hidden="true" /> {t.duration}</li>
            <li><Laptop size={16} aria-hidden="true" /> Live online</li>
            <li><CalendarDays size={16} aria-hidden="true" /> Next cohort: {cohortFor(t.slug).long}</li>
          </ul>
          <div className="cp-cta-row">
            <button type="button" className="cp-btn" data-dm-lead data-course={t.leadCourse} data-cta={source}>Book a free counselling call <ArrowRight size={16} aria-hidden="true" /></button>
            <Link className="cp-btn-ghost" href={t.coursePath}>View the full program</Link>
          </div>
        </div>
      </section>

      {cohortFor(t.slug).newYear && <div className="container ny-wrap"><NewYearBanner slug={t.slug} ctaCourse={t.leadCourse} source={`${source}-banner`} /></div>}

      <div className="container cp-body">
        <div className="cp-main">
          <section className="cp-section" aria-labelledby="cp-schedule">
            <h2 id="cp-schedule">Live batch timing and start date</h2>
            <p>{text.schedule}</p>
            <p>Next cohort starts: <strong>{cohortFor(t.slug).long}</strong>.</p>
          </section>

          <section className="cp-section" aria-labelledby="cp-why">
            <h2 id="cp-why">Learning {t.name} from {c.name}</h2>
            <p>{text.why}</p>
          </section>

          <section className="cp-section" aria-labelledby="cp-local">
            <h2 id="cp-local">Planning your study around work in {c.name}</h2>
            <p>{CITY_LOCAL[c.slug].study[t.slug]}</p>
            <p>{CITY_LOCAL_EXTRA[c.slug][t.slug]}</p>
            <p>{CITY_LOCAL_THIRD[c.slug][t.slug]}</p>
          </section>

          {sectionOrder.map((k) => (k === "syllabus" ? syllabusSection : marketSection))}

          <section className="cp-section" aria-labelledby="cp-fees">
            <h2 id="cp-fees">Fees</h2>
            <p>The {t.name} program fee is <strong>{inr(price.inr)}</strong> including GST for learners in India. EMI options are available; ask our counsellor.</p>
            <p><Link href={`${t.coursePath}#fees`}>See fees and enrolment options on the program page</Link></p>
          </section>

          <section className="cp-section cp-placement" aria-labelledby="cp-placement">
            <h2 id="cp-placement">Placement support</h2>
            <p>{TRACK_PORTFOLIO[t.slug]}</p>
            <p>Learners in {c.name} get placement support: portfolio projects, resume and LinkedIn reviews, mock interviews and <a href={PLACEMENT_URL} target="_blank" rel="noopener noreferrer">CareerOS</a>, with live AI and data openings, AI mock interviews and a job tracker.</p>
          </section>

          {c.slug === "noida-delhi-ncr" && (
            <section className="cp-section" aria-labelledby="cp-office">
              <h2 id="cp-office">Datamarcos office</h2>
              <p>{site.registeredAddress}. Classes are live online; counselling is available by phone, WhatsApp or video call.</p>
            </section>
          )}

          <section className="cp-section" aria-labelledby="cp-faq">
            <h2 id="cp-faq">{t.name} in {c.name}: FAQs</h2>
            {faq.map((x) => (
              <details key={x.q} className="cp-faq"><summary>{x.q}</summary><p>{x.a}</p></details>
            ))}
          </section>

          <section className="cp-section cp-final" aria-labelledby="cp-final">
            <h2 id="cp-final">Talk to an advisor about {t.name}</h2>
            <p>Book a free counselling call to check fit, timings and placement support for the {cohortFor(t.slug).long} cohort.</p>
            <button type="button" className="cp-btn" data-dm-lead data-course={t.leadCourse} data-cta={`${source}-end`}>Book a free counselling call <ArrowRight size={16} aria-hidden="true" /></button>
          </section>
        </div>

        <aside className="cp-side" aria-label="Related pages">
          <div className="cp-card">
            <p className="cp-card-title">{t.name} in other cities</p>
            <ul>{siblings.map((s) => <li key={s.slug}><Link href={cityPath(t.slug, s.slug)}>{t.name} for {s.name} learners</Link></li>)}</ul>
          </div>
          <div className="cp-card">
            <p className="cp-card-title">Other live programs for {c.name}</p>
            <ul>{otherTracks.map((o) => <li key={o.slug}><Link href={cityPath(o.slug, c.slug)}>{o.name} for {c.name} learners</Link></li>)}</ul>
          </div>
          {guides.length > 0 && (
            <div className="cp-card">
              <p className="cp-card-title">Related guides</p>
              <ul>{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.h1}</Link></li>)}</ul>
            </div>
          )}
          <div className="cp-card">
            <p className="cp-card-title">Main course page</p>
            <ul><li><Link href={t.coursePath}>{t.name}</Link></li><li><Link href="/programs">All programs</Link></li></ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
