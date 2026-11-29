import type { Metadata } from "next";
import { ClaudeCareerOSPage } from "@/components/program/claude/ClaudeCareerOSPage";
import { claudeFaqs } from "@/config/claude-course";
import { CLAUDE_COURSE_PATH } from "@/config/lead";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import "./claude.css";

const TITLE = "Applied Agentic AI with Claude: No-Code Certification | Datamarcos";
const DESCRIPTION =
  "Build AI agents with Claude in 8 live weeks. No coding required. 40 hours of mentor-led training for US and UK learners, five real builds, a certificate and career support.";

export const metadata: Metadata = pageMetadata({ path: CLAUDE_COURSE_PATH, title: TITLE, description: DESCRIPTION });

/** Fee-free structured data: no offers/price and no start date (cohort dates are confirmed by admissions). */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Applied Agentic AI Certification (Claude, No-Code)",
    description: DESCRIPTION,
    url: `${site.url}${CLAUDE_COURSE_PATH}`,
    inLanguage: "en-US",
    timeRequired: "P8W",
    educationalLevel: "Beginner",
    provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: "Datamarcos", url: site.url },
    educationalCredentialAwarded: "Datamarcos Certificate of Completion",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT40H",
      instructor: { "@type": "Person", "@id": `${site.url}/#deepesh-mishra`, name: site.founder.name }
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: claudeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  }
];

export default function AppliedAgenticAiWithClaudePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ClaudeCareerOSPage />
    </>
  );
}
