import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { GuideBody, Inline } from "@/components/guides/GuideBody";
import { approvedGuides, formatGuideDate, getApprovedGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { GuideCtaBlock, GuideStickyCta } from "@/components/guides/GuideCta";
import { guideCtaTopic } from "@/components/guides/guide-cta-topics";
import "@/components/guides/guide-cta.css";

// Publish gate: only approved guides are pre-rendered; any other slug (including drafts) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return approvedGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getApprovedGuide(slug);
  if (!guide) return {};
  const meta = pageMetadata({
    path: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    image: guide.ogImage
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: guide.datePublished, modifiedTime: guide.dateModified }
  };
}

const ORG_ID = `${site.url}/#organization`;

/** FAQ answers may contain **bold** / [label](href); schema text must be plain. */
function plain(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getApprovedGuide(slug);
  if (!guide) notFound();
  const url = `${site.url}/guides/${guide.slug}`;
  const org = { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url };
  const author = guide.authorPerson
    ? {
        "@type": "Person", "@id": `${site.url}/#deepesh-mishra`, name: guide.authorPerson.name,
        // Batches 12-13: spell out the author Person (jobTitle, worksFor) on the guides added in those batches.
        ...(["how-to-become-a-forward-deployed-engineer", "agentic-ai-in-data-engineering", "vector-databases-for-rag", "data-engineer-interview-questions", "ai-agent-security", "generative-ai-engineer-roadmap", "how-to-build-an-ai-agent", "multi-agent-system-architecture", "langchain-vs-langgraph", "what-is-llmops", "generative-ai-interview-questions", "corporate-ai-training-for-employees", "pyspark-for-data-engineers", "mcp-vs-api-vs-rag", "langgraph-vs-google-adk", "how-to-learn-databricks"].includes(guide.slug)
          ? { jobTitle: guide.authorPerson.jobTitle, worksFor: { "@type": "Organization", "@id": ORG_ID, name: site.name } }
          : {})
      }
    : org;
  const ctaTopic = guideCtaTopic(guide.slug, guide.cluster, guide.relatedProgram.href);
  // Inline CTA after the intro, mid-article CTA before the middle H2. Guide text itself is unchanged.
  const h2Idx = guide.body.map((b, i) => (b.type === "h2" ? i : -1)).filter((i) => i >= 0);
  const firstPara = guide.body.findIndex((b) => b.type === "p");
  const ctaInserts: Record<number, React.ReactNode> = {};
  if (firstPara >= 0) ctaInserts[firstPara] = <GuideCtaBlock slug={guide.slug} topic={ctaTopic} placement="inline" />;
  if (h2Idx.length >= 2) {
    const midAt = h2Idx[Math.floor(h2Idx.length / 2)] - 1;
    if (midAt >= 0 && !(midAt in ctaInserts)) ctaInserts[midAt] = <GuideCtaBlock slug={guide.slug} topic={ctaTopic} placement="mid" />;
  }
  const articleImage = `${site.url}${guide.ogImage || "/og/datamarcos-home.jpg"}`;

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.h1,
      description: guide.description,
      url,
      mainEntityOfPage: url,
      image: articleImage,
      inLanguage: "en-IN",
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      author,
      publisher: org,
      articleSection: guide.cluster
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
        { "@type": "ListItem", position: 3, name: guide.h1, item: url }
      ]
    }
  ];
  if (guide.faqs.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } }))
    });
  }
  if (guide.howTo) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: guide.h1,
      description: guide.description,
      url,
      image: articleImage,
      step: guide.howTo.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text
      }))
    });
  }

  return (
    <article className="guide guide-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="guide-hero">
        <div className="container guide-narrow">
          <nav className="guide-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/guides">Guides</Link></li>
              <li aria-current="page">{guide.h1}</li>
            </ol>
          </nav>
          <p className="eyebrow">{guide.cluster}</p>
          <h1>{guide.h1}</h1>
          <p className="guide-lede">{guide.description}</p>
          <p className="guide-byline">By <strong>{guide.author}</strong> · Last reviewed <time dateTime={guide.lastReviewed}>{formatGuideDate(guide.lastReviewed)}</time></p>
        </div>
      </header>

      <div className="container guide-narrow guide-content">
        {guide.disclosure && <aside className="guide-disclosure" aria-label="Disclosure"><strong>Disclosure:</strong> <Inline text={guide.disclosure} /></aside>}
        <GuideBody blocks={guide.body} inserts={ctaInserts} />

        {guide.faqs.length > 0 && (
          <section className="guide-faq" aria-labelledby="faq">
            <h2 id="faq">FAQ</h2>
            {guide.faqs.map((f) => (
              <details key={f.q}>
                <summary><Inline text={f.q} /></summary>
                <p><Inline text={f.a} /></p>
                {f.after && <p><Inline text={f.after} /></p>}
              </details>
            ))}
          </section>
        )}

        {guide.authorBox && (
          <aside className="guide-author" aria-label="About the author">
            {guide.authorBox.image && (
              <Image
                src={guide.authorBox.image}
                alt={
                  guide.authorBox.imageAlt
                  || (guide.authorBox.image.includes("deepesh-mishra-founder")
                    ? "Deepesh Mishra, Founder & CEO of Datamarcos"
                    : guide.authorBox.name)
                }
                width={72}
                height={72}
                sizes="72px"
              />
            )}
            <div>
              <p className="guide-author-name"><strong>{guide.authorBox.name}</strong> · {guide.authorBox.role}</p>
              <p>{guide.authorBox.bio}</p>
              <p className="guide-author-meta">Reviewed on <time dateTime={guide.authorBox.reviewedOn}>{formatGuideDate(guide.authorBox.reviewedOn)}</time>{guide.authorBox.profileUrl && <> · <a href={guide.authorBox.profileUrl} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></>}</p>
            </div>
          </aside>
        )}

        <section className="guide-program" aria-label="Related program">
          <p className="eyebrow">Related program</p>
          <h2>{guide.relatedProgram.title}</h2>
          <p>{guide.relatedProgram.summary}</p>
          <div className="guide-program-actions">
            <Link className="button primary" href={guide.relatedProgram.href}>{guide.relatedProgram.cta} <ArrowRight size={17} aria-hidden="true" /></Link>
            <button type="button" className="button secondary" data-dm-lead data-cta={`Guide ${guide.slug} - Talk to a counsellor`}>Talk to a counsellor</button>
          </div>
        </section>

        <GuideCtaBlock slug={guide.slug} topic={ctaTopic} placement="end" />

        <section className="guide-sources" aria-labelledby="sources">
          <h2 id="sources">Sources</h2>
          <p>Accessed {formatGuideDate(guide.lastReviewed)}.</p>
          <ul>{guide.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
        </section>
      </div>
      <GuideStickyCta slug={guide.slug} topic={ctaTopic} />
    </article>
  );
}
