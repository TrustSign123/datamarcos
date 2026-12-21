import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { pressCoverage } from "@/config/press";
import { PressCards } from "@/components/ds/PressCoverage";
import "../home-preview/home-preview.css";

const TITLE = "Media Coverage | Datamarcos & Founder Deepesh Mishra in the News";
const DESCRIPTION = "News coverage of Datamarcos and founder Deepesh Mishra from ANI, The Tribune and Lokmat Times.";

export const metadata = pageMetadata({ path: "/media", title: TITLE, description: DESCRIPTION });

const mediaJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${site.url}/media`,
  about: { "@id": `${site.url}/#organization` },
  hasPart: pressCoverage.map((p) => ({
    "@type": "NewsArticle",
    headline: p.headline,
    url: p.url,
    datePublished: p.date,
    publisher: { "@type": "Organization", name: p.publisher }
  }))
};

export default function MediaPage() {
  return (
    <div className="hp dm-media-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mediaJsonLd) }} />
      <section className="hero-simple">
        <div className="container">
          <p className="eyebrow">Media coverage</p>
          <h1 className="section-title">Datamarcos in the news.</h1>
          <p className="section-copy">Coverage of Datamarcos and our founder, Deepesh Mishra, in national news outlets.</p>
        </div>
      </section>
      <section className="hp-sec" aria-labelledby="media-list-title">
        <div className="hp-wrap">
          <h2 id="media-list-title" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Press articles</h2>
          <PressCards headingLevel="h2" />
          <div className="dm-media-about" style={{ textAlign: "center" }}>
            <p className="section-copy">Learn more about <Link href="/about">Datamarcos and founder Deepesh Mishra</Link>, or <a href={`mailto:${site.email}`}>contact us</a> for media enquiries.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
