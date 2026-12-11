import { CyberCareerOSPage } from "@/components/program/cyber/CyberCareerOSPage";
import { jsonLdFor } from "@/components/program/IntlCoursePage";
import { cybersecurityCourse } from "@/config/intl-course-data/cybersecurity";
import { faqsWithProgramFees, feeQuote } from "@/config/fees";
import { NEXT_COHORT_FAQ_ANSWER } from "@/config/cohort";
import { brochureHrefForMarket } from "@/config/lead";
import { faqsForJsonLd, isIndiaMarket } from "@/lib/geo";
import { getMarket } from "@/lib/geo-server";
import { pageMetadata } from "@/lib/seo";
import "../../applied-agentic-ai-with-claude/claude.css";
import "./cyber.css";

export const metadata = pageMetadata({
  path: cybersecurityCourse.path,
  title: cybersecurityCourse.metaTitle,
  description: cybersecurityCourse.metaDescription,
  image: cybersecurityCourse.image
});

const SLUG = "cybersecurity-with-ai" as const;

export default async function Page() {
  const course = cybersecurityCourse;
  const market = await getMarket();
  const startFaq = { q: "When does the next cohort start?", a: NEXT_COHORT_FAQ_ANSWER };
  const withStart = (list: typeof course.faqs) =>
    list.some((faq) => /when does the next (cohort|batch) start/i.test(faq.q)) ? list : [...list, startFaq];
  const faqs = withStart(faqsWithProgramFees(market, course.faqs, SLUG));
  /** JSON-LD stays fee-free: faqsForJsonLd swaps any answer with an amount for a fee-free pointer. */
  const jsonLd = jsonLdFor(course, faqsForJsonLd(withStart(faqsWithProgramFees("in", course.faqs, SLUG))));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CyberCareerOSPage course={course} faqs={faqs} brochureHref={brochureHrefForMarket(course.brochure, market)} india={isIndiaMarket(market)} quote={feeQuote(SLUG, market)} />
    </>
  );
}
