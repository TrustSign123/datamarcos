import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { approvedGuides, formatGuideDate, GUIDE_CLUSTERS } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { WEBINAR, webinarClosed } from "@/config/webinar";

export const metadata: Metadata = pageMetadata({
  path: "/guides",
  title: "Guides: Agentic AI, GenAI, Data Engineering & FDE | Datamarcos",
  description: "Practical, sourced guides from Datamarcos on agentic AI, generative AI, data engineering and forward deployed engineering careers in India."
});

export default function GuidesIndex() {
  // The index only exists while at least one guide is approved.
  if (approvedGuides.length === 0) notFound();
  // FDE guides are pinned first on the hub (FDE best-in-class brief, 31 Oct 2026); the cluster order elsewhere is unchanged.
  const PINNED = "Forward Deployed Engineering" as const;
  const order = [PINNED, ...GUIDE_CLUSTERS.filter((c) => c !== PINNED)];
  const groups = order.map((c) => ({ cluster: c, guides: approvedGuides.filter((g) => g.cluster === c || g.alsoInClusters?.includes(c)) })).filter((g) => g.guides.length);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` }
    ]
  };

  return (
    <div className="guide-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="guide-hero">
        <div className="container">
          <nav className="guide-crumbs" aria-label="Breadcrumb">
            <ol><li><Link href="/">Home</Link></li><li aria-current="page">Guides</li></ol>
          </nav>
          <h1>Guides</h1>
          <p className="guide-lede">Practical, sourced guides on agentic AI, generative AI, data engineering and forward deployed engineering, written for working engineers in India.</p>
        </div>
      </section>
      <div className="container guide-index">
        {groups.map(({ cluster, guides }) => (
          <section key={cluster} aria-labelledby={`cluster-${cluster}`}>
            <h2 id={`cluster-${cluster}`}>{cluster}</h2>
            {cluster === PINNED && !webinarClosed() && (
              <p className="guide-cluster-note">Thinking about an AI or Forward Deployed Engineer career? Apply for <Link href={WEBINAR.path} style={{ color: "#1557E5", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Deepesh Mishra&apos;s AI Career Webinar and exclusive mentorship session</Link> on {WEBINAR.dateLabel} at {WEBINAR.timeLabel}.</p>
            )}
            {cluster === "Agentic AI" && (
              <p className="guide-cluster-note">Want a structured, live cohort? Compare live and self-paced options in <Link href="/guides/agentic-ai-courses-india-compared-2026">agentic AI courses in India compared</Link>.</p>
            )}
            <div className="guide-cards">
              {guides.map((g) => (
                <Link key={g.slug} className="guide-card" href={`/guides/${g.slug}`}>
                  <strong>{g.h1}</strong>
                  <span>{g.description}</span>
                  <small>Last reviewed {formatGuideDate(g.lastReviewed)} <ArrowRight size={14} aria-hidden="true" /></small>
                </Link>
              ))}
              {cluster === PINNED && (
                <Link className="guide-card guide-card-course" href="/programs/forward-deployed-ai-engineer">
                  <strong>Forward Deployed AI Engineer program</strong>
                  <span>Our 22-week live online FDE course: four client-style engagements, from customer discovery to production handover.</span>
                  <small>See the FDE course <ArrowRight size={14} aria-hidden="true" /></small>
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
