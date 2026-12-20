import { catalogItems } from "@/config/catalog";
import { cohortFor } from "@/config/new-year-batch";
import { site } from "@/config/site";

/**
 * /programs structured data: an ItemList of Course items built from the program catalog
 * (config/catalog.ts). Deliberately fee-free: no offers, price or fees anywhere in the JSON-LD.
 * The shared next cohort start (config/cohort.ts) is attached only where the course's own config
 * uses it. Applied Agentic AI with Claude confirms cohort dates through admissions, so it gets an
 * online CourseInstance without a start date.
 */
const NO_SHARED_START = new Set(["applied-agentic-ai-with-claude"]);

export function programsItemListJsonLd() {
  const items = catalogItems("in");
  const provider = { "@type": "Organization", "@id": `${site.url}/#organization`, name: "Datamarcos", url: "https://www.datamarcos.com" };
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/programs#courses`,
    name: "Datamarcos live online programs",
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: items.map((item, i) => {
      const url = `${site.url}${item.href ?? `/programs/${item.slug}`}`;
      return {
        "@type": "ListItem",
        position: i + 1,
        url,
        item: {
          "@type": "Course",
          "@id": `${url}#course`,
          name: item.title,
          description: item.summary,
          url,
          provider,
          inLanguage: "en-IN",
          educationalLevel: item.level,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            ...(NO_SHARED_START.has(item.slug) ? {} : { startDate: cohortFor(item.slug).iso })
          }
        }
      };
    })
  };
}
