import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pressCoverage } from "@/config/press";
import "./press.css";

/** Press card grid: publisher logo, headline, date and an outbound link. Used on the homepage and /media. */
export function PressCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="dm-press-grid">
      {pressCoverage.map((p) => (
        <li key={p.publisher}>
          <a className="dm-press-card" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.headline} (${p.publisher}, ${p.dateLabel})`}>
            <span className={`dm-press-logo dm-press-logo-${p.publisher.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt={`${p.publisher} logo`} width={p.logoWidth} height={p.logoHeight} loading="lazy" />
            </span>
            <H className="dm-press-headline">{p.headline}</H>
            <span className="dm-press-meta">
              <span>{p.publisher} · <time dateTime={p.date}>{p.dateLabel}</time></span>
              <span className="dm-press-read">Read on {p.publisher} <ArrowUpRight size={15} aria-hidden="true" /></span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Homepage "As seen in" band, placed right after the logo strip. */
export function PressCoverage() {
  return (
    <section className="dm-press" id="media" aria-labelledby="dm-press-title">
      <div className="hp-wrap">
        <div className="dm-press-head">
          <p className="hp-eyebrow">Media coverage</p>
          <h2 id="dm-press-title">As seen <em>in the news</em></h2>
          <p className="dm-press-sub">Coverage of Datamarcos and our founder, Deepesh Mishra.</p>
        </div>
        <PressCards />
        <p className="dm-press-more"><Link href="/media">See all media coverage <ArrowRight size={15} aria-hidden="true" /></Link></p>
      </div>
    </section>
  );
}

/** Slim "As featured in ANI · The Tribune · Lokmat Times" line, links to /media. */
export function PressLine({ className = "" }: { className?: string }) {
  return (
    <p className={`dm-press-line ${className}`.trim()}>
      <span className="dm-press-line-label">As featured in</span>
      {pressCoverage.map((p, i) => (
        <span key={p.publisher} className="dm-press-line-item">
          <a href={p.url} target="_blank" rel="noopener noreferrer">{p.publisher}</a>
          {i < pressCoverage.length - 1 && <span aria-hidden="true" className="dm-press-dot">·</span>}
        </span>
      ))}
      <Link className="dm-press-line-all" href="/media">Media coverage <ArrowRight size={13} aria-hidden="true" /></Link>
    </p>
  );
}
