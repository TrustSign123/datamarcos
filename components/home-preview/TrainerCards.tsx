import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Linkedin } from "lucide-react";
import { previewTrainers } from "@/config/home-preview-trainers";

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

/**
 * Trainer highlight cards in the style of the /fde-ai-engineer trainer carousel (portrait photo with a
 * colour fade at the foot, uppercase name with LinkedIn icon, title, company logo row and profile details),
 * adapted to the blue/white system. Layout: 3 columns x 2 rows on desktop, 2 on tablet, stacked on mobile.
 */
export function TrainerCards() {
  return (
    <div className="hp-trainers">
      {previewTrainers.map((t) => {
        const profileHref = t.linkedin || t.companyLinkedIn;
        const hasMore = Boolean(t.stats?.length || t.groups?.length || t.topics?.length);
        return (
          <article className="hp-trainer" key={t.id}>
            <div className="hp-trainer-photo">
              {t.photo ? (
                <Image src={t.photo} alt={t.photoAlt || t.name} width={480} height={560} sizes="(max-width: 600px) 92vw, (max-width: 960px) 46vw, 360px" />
              ) : (
                <span className="hp-trainer-initials" aria-hidden="true">{initials(t.name)}</span>
              )}
              {t.tag && <span className="hp-trainer-tag">{t.tag}</span>}
            </div>
            <h3 className="hp-trainer-name">
              <span>{t.name}</span>
              {profileHref ? (
                <a href={profileHref} target="_blank" rel="noreferrer" aria-label={`${t.name} on LinkedIn`}><Linkedin size={16} aria-hidden="true" /></a>
              ) : null}
            </h3>
            <p className="hp-trainer-title">{t.title}</p>
            {t.lines?.map((line) => <p key={line} className="hp-trainer-line">{line}</p>)}
            {t.logoRows?.length ? (
              <div className="hp-trainer-logos">
                {t.logoRows.map((row) => (
                  <div className="hp-trainer-logo-row" key={row.label}>
                    <span className="hp-trainer-logo-label">{row.label}</span>
                    <div className="hp-trainer-logo-list">
                      {row.logos.map((logo) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={logo.name} src={logo.src} alt={logo.name} title={logo.name} loading="lazy" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
            {t.aboutHref ? <Link className="hp-trainer-about" href={t.aboutHref}>{t.aboutLabel || "About"} <ArrowUpRight size={13} aria-hidden="true" /></Link> : null}
            {hasMore && (
              <details className="hp-trainer-more">
                <summary>Profile details <ChevronDown size={15} aria-hidden="true" /></summary>
                {t.stats && (
                  <dl className="hp-trainer-stats">
                    {t.stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
                  </dl>
                )}
                {t.topics && (
                  <div className="hp-trainer-group"><b>Topics</b><ul className="hp-trainer-chips">{t.topics.map((x) => <li key={x}>{x}</li>)}</ul></div>
                )}
                {t.groups?.map((g) => (
                  <div className="hp-trainer-group" key={g.label}>
                    <b>{g.label}</b>
                    {g.label === "Training clients"
                      ? <ul className="hp-trainer-chips">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
                      : <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>}
                  </div>
                ))}
              </details>
            )}
          </article>
        );
      })}
    </div>
  );
}
