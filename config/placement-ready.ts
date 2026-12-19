import { NEXT_COHORT_SHORT } from "@/config/cohort";
import { PLACEMENT_DISCLAIMER } from "@/config/placement";

/**
 * Placement-ready roadmaps for every live program page.
 * Phases are derived from each program's existing curriculum only.
 * The closing phase restates career / placement support already on the pages
 * (weekly career track, CareerOS, mock interviews). It is not a new module
 * and describes placement support.
 */

export type PlacementReadyPhase = {
  when: string;
  title: string;
  body: string;
  final?: boolean;
};

export type PlacementReadyKind = "placement" | "workplace";

export type PlacementReadyProgram = {
  slug: string;
  /** Lead-sheet course value (stable). */
  course: string;
  durationLabel: string;
  kind: PlacementReadyKind;
  /** Large heading, e.g. "Be Placement-Ready in 18 weeks" */
  headline: string;
  /** Short assurance line under the heading. Readiness with placement support. */
  readiness: string;
  phases: PlacementReadyPhase[];
};

export const PLACEMENT_READY_EYEBROW = "Placement-ready roadmap";
export const PLACEMENT_READY_NOTE = "Placement support with CareerOS.";
export const PLACEMENT_READY_NOTE_LONG = PLACEMENT_DISCLAIMER;
export const PLACEMENT_READY_COHORT = `Next cohort starts ${NEXT_COHORT_SHORT}`;

/** Already-verified figures and program facts only. No placement counts or salary numbers. */
export const PLACEMENT_READY_BADGES = [
  "25,000+ learners",
  "18+ years",
  "Live mentor-led classes",
  "Real projects",
  "Certificate"
] as const;

const CAREER_CLOSE =
  "Interview prep, mock interviews, resume/LinkedIn review & placement support → job-ready";

export const placementReadyPrograms: Record<string, PlacementReadyProgram> = {
  "genai-agentic-ai-engineer": {
    slug: "genai-agentic-ai-engineer",
    course: "Generative AI & Agentic AI Engineer",
    durationLabel: "18 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 18 weeks",
    readiness: "Job-ready by week 18",
    phases: [
      { when: "Weeks 1–3", title: "Foundations", body: "LLMs, prompting, structured outputs and deployable GenAI APIs." },
      { when: "Weeks 4–7", title: "RAG Systems", body: "Retrieval, graphs, multimodal documents and evaluation, all measured." },
      { when: "Weeks 8–12", title: "Agentic AI", body: "Agents that use tools, work in teams and connect to enterprise systems." },
      { when: "Weeks 13–16", title: "Production & Security", body: "Secure, measure, govern and deploy AI systems enterprises will approve." },
      {
        when: "Weeks 17–18",
        title: CAREER_CLOSE,
        body: "Capstone, Demo Day, an interview-ready portfolio and the weekly career track already in this program.",
        final: true
      }
    ]
  },
  "advance-data-engineering-genai": {
    slug: "advance-data-engineering-genai",
    course: "Advance Data Engineering with Applied GenAI & Agentic AI",
    durationLabel: "4+ months",
    kind: "placement",
    headline: "Be Placement-Ready in 4+ months",
    readiness: "Job-ready after the foundation and advanced track",
    phases: [
      { when: "Months 1–2", title: "Foundations, pipelines & orchestration", body: "Python and SQL, cloud data lakes, PySpark and orchestrated pipelines." },
      { when: "Months 3–4", title: "Multi-cloud, streaming & foundation capstone", body: "Lakehouse patterns, Databricks, streaming, data quality, a foundation capstone and a GenAI introduction." },
      { when: "Advanced track", title: "Applied GenAI, RAG & agentic AI", body: "LLM workflows, grounded retrieval and multi-step agents on real data platforms." },
      {
        when: "Capstone & career",
        title: CAREER_CLOSE,
        body: "Enterprise AI platforms capstone, then interview prep and placement support already included with the program.",
        final: true
      }
    ]
  },
  "applied-agentic-ai-certification": {
    slug: "applied-agentic-ai-certification",
    course: "Applied Agentic AI",
    durationLabel: "8 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 8 weeks",
    readiness: "Job-ready by week 8",
    phases: [
      { when: "Weeks 1–4", title: "Foundations to RAG & agents", body: "Prompting, production RAG and your first tool-using agents." },
      { when: "Weeks 5–7", title: "Multi-agent systems & automation", body: "Orchestration, Model Context Protocol, voice and multimodal agents." },
      {
        when: "Week 8",
        title: CAREER_CLOSE,
        body: "Evaluation, reliability and your capstone, plus interview prep and placement support.",
        final: true
      }
    ]
  },
  "forward-deployed-ai-engineer": {
    slug: "forward-deployed-ai-engineer",
    course: "Forward Deployed AI Engineer",
    durationLabel: "22 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 22 weeks",
    readiness: "Job-ready by week 22",
    phases: [
      { when: "Weeks 1–4", title: "Foundation", body: "FDE craft, APIs, cloud networking, containers and CI/CD." },
      { when: "Weeks 5–9", title: "GenAI Systems", body: "LLM engineering, retrieval, graphs, multimodal documents and cost control." },
      { when: "Weeks 10–14", title: "Agents & Integration", body: "Agentic systems that connect safely to enterprise platforms, including Databricks and Snowflake." },
      { when: "Weeks 15–19", title: "Production & Security", body: "Operate, secure and hand over AI systems that regulated enterprises will approve." },
      {
        when: "Weeks 20–22",
        title: CAREER_CLOSE,
        body: "A full client-style engagement, Demo Day, FDE interview loops and the weekly career track.",
        final: true
      }
    ]
  },
  "data-analytics-with-ai": {
    slug: "data-analytics-with-ai",
    course: "Data Analytics with AI",
    durationLabel: "16 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 16 weeks",
    readiness: "Job-ready by week 16",
    phases: [
      { when: "Weeks 1–4", title: "Questions and spreadsheets", body: "Clear questions, clean data and honest descriptive statistics." },
      { when: "Weeks 5–8", title: "SQL for analysis", body: "Move the same questions into SQL so you can work with larger, relational tables." },
      { when: "Weeks 9–12", title: "Python for analysis", body: "Python and pandas for wrangling and charts that go beyond a single SQL result." },
      {
        when: "Weeks 13–16",
        title: CAREER_CLOSE,
        body: "A dashboard, AI as a checked assistant, your capstone, then interview prep and placement support.",
        final: true
      }
    ]
  },
  "data-science-ai-genai": {
    slug: "data-science-ai-genai",
    course: "Data Science & AI with GenAI",
    durationLabel: "24 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 24 weeks",
    readiness: "Job-ready by week 24",
    phases: [
      { when: "Weeks 1–6", title: "Python and data analysis", body: "Python, then clean, explore and chart real tabular data, including a first pass at SQL." },
      { when: "Weeks 7–10", title: "Statistics for data science", body: "Describe uncertainty, not only a headline number." },
      { when: "Weeks 11–16", title: "Machine learning", body: "Train and evaluate supervised and unsupervised models a decision-maker can trust." },
      { when: "Weeks 17–22", title: "Deep learning & practical GenAI", body: "An introductory neural network, then LLMs as a data-science tool: prompting, a simple RAG path and a simple agent." },
      {
        when: "Weeks 23–24",
        title: CAREER_CLOSE,
        body: "Your capstone (a question, analysis or model, and an optional GenAI component), then interview prep and placement support.",
        final: true
      }
    ]
  },
  "cybersecurity-with-ai": {
    slug: "cybersecurity-with-ai",
    course: "Cybersecurity with AI",
    durationLabel: "8 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 8 weeks",
    readiness: "Job-ready by week 8",
    phases: [
      { when: "Weeks 1–4", title: "AI in security operations", body: "Use AI as a checked assistant in detection and investigation, without unsupervised control." },
      { when: "Weeks 5–8", title: "Securing LLM and agent applications", body: "Threat-model and lightly red-team a chat, RAG or agent feature, then recommend controls." },
      {
        when: "Career close",
        title: CAREER_CLOSE,
        body: "Interview prep, profile review and placement support alongside the work you ship in this program.",
        final: true
      }
    ]
  },
  "ai-security-secops": {
    slug: "ai-security-secops",
    course: "AI Security & SecOps",
    durationLabel: "8 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 8 weeks",
    readiness: "Job-ready by week 8",
    phases: [
      { when: "Weeks 1–3", title: "Securing LLM and agent applications", body: "Map the attack surface, practise prompt injection in the lab, and design guardrails you can reuse." },
      { when: "Week 4", title: "AI governance basics", body: "Turn technical findings into logging, review and governance artefacts a team can keep current." },
      { when: "Weeks 5–7", title: "AI-powered SecOps", body: "Use AI as a checked assistant in detection and triage, then design SOAR-style automation with approvals." },
      {
        when: "Week 8",
        title: CAREER_CLOSE,
        body: "An LLM security assessment and SecOps playbook capstone, plus interview prep and placement support.",
        final: true
      }
    ]
  },
  "llmops-ai-evaluation": {
    slug: "llmops-ai-evaluation",
    course: "LLMOps & AI Evaluation",
    durationLabel: "8 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 8 weeks",
    readiness: "Job-ready by week 8",
    phases: [
      { when: "Weeks 1–3", title: "Evaluate before you scale", body: "Start from a working prototype and put a measurable evaluation and release bar around it." },
      { when: "Weeks 4–6", title: "Harden and retrieve well", body: "Control releases, evaluate retrieval, and add practical safety checks." },
      {
        when: "Weeks 7–8",
        title: CAREER_CLOSE,
        body: "Put the service behind an API, present the capstone, then interview prep and placement support.",
        final: true
      }
    ]
  },
  "ai-literacy-responsible-ai": {
    slug: "ai-literacy-responsible-ai",
    course: "AI Literacy & Responsible AI",
    durationLabel: "4 weeks",
    kind: "workplace",
    headline: "Be ready in 4 weeks",
    readiness: "A workplace-ready briefing, not a job-switch program",
    phases: [
      { when: "Weeks 1–2", title: "Foundations", body: "A shared, accurate picture of current AI tools, their limits, and the data and privacy questions they raise at work." },
      {
        when: "Weeks 3–4",
        title: "Practice, briefing & certificate",
        body: "Place the EU AI Act literacy duty in context and practise a responsible-use briefing you can take back to work.",
        final: true
      }
    ]
  },
  "ai-product-strategy-for-leaders": {
    slug: "ai-product-strategy-for-leaders",
    course: "AI Product & Strategy for Leaders",
    durationLabel: "6 weeks",
    kind: "workplace",
    headline: "Be ready in 6 weeks",
    readiness: "A workplace-ready strategy brief, not a job-switch program",
    phases: [
      { when: "Weeks 1–2", title: "Frame the opportunity", body: "Choose a real problem, write it clearly, and test whether AI is actually the right lever." },
      { when: "Weeks 3–4", title: "Shape the product", body: "Turn the idea into a product approach: workflow, evaluation and governance a team can run." },
      {
        when: "Weeks 5–6",
        title: "Plan delivery & a strategy brief",
        body: "Shape the team, the first release and a strategy brief you can take to work.",
        final: true
      }
    ]
  },
  "genai-at-work": {
    slug: "genai-at-work",
    course: "GenAI at Work",
    durationLabel: "6 weeks",
    kind: "workplace",
    headline: "Be ready in 6 weeks",
    readiness: "A workplace playbook you can use immediately",
    phases: [
      { when: "Weeks 1–3", title: "Daily AI workflows", body: "Get fluent with an AI assistant on the work you already do, with quality checks built in." },
      {
        when: "Weeks 4–6",
        title: "Automate, playbook & certificate",
        body: "Connect tools with no-code automation, set privacy rules, and finish a workplace playbook.",
        final: true
      }
    ]
  },
  "applied-agentic-ai-with-claude": {
    slug: "applied-agentic-ai-with-claude",
    course: "Applied Agentic AI with Claude (No-Code)",
    durationLabel: "8 weeks",
    kind: "placement",
    headline: "Be Placement-Ready in 8 weeks",
    readiness: "Job-ready by week 8",
    phases: [
      { when: "Weeks 1–4", title: "Foundations, Claude and prompting", body: "AI foundations for work, agentic AI, Claude essentials and a prompt library for your role." },
      { when: "Weeks 5–7", title: "Workflows and assistants", body: "A content workflow, office assistant and research assistant you can show in a portfolio." },
      {
        when: "Week 8",
        title: CAREER_CLOSE,
        body: "Capstone project and portfolio, plus resume, CV, LinkedIn, mock interviews and job-search support already in this program.",
        final: true
      }
    ]
  }
};

export function getPlacementReady(slug: string | undefined | null): PlacementReadyProgram | undefined {
  if (!slug) return undefined;
  return placementReadyPrograms[slug];
}

export const placementReadySlugs = Object.keys(placementReadyPrograms);
