export type GuideCtaTopic = "fde" | "genai" | "agentic" | "data" | "cyber" | "llmops" | "corporate";

type TopicCopy = { label: string; course: string; href: string; inline: string; mid: string; end: string; sticky: string; button: string };

/** Topic → matching program. `course` values are the stored lead-course names used by the LeadModal picker. */
export const GUIDE_CTA_TOPICS: Record<GuideCtaTopic, TopicCopy> = {
  fde: {
    label: "Forward Deployed AI Engineer", course: "Forward Deployed AI Engineer", href: "/programs/forward-deployed-ai-engineer",
    inline: "Want to practise FDE work on client-style engagements? Talk to an advisor about the 22-week Forward Deployed AI Engineer program.",
    mid: "See how the Forward Deployed AI Engineer program takes you from customer discovery to production handover, with placement support through CareerOS.",
    end: "Ready to move towards Forward Deployed AI Engineer roles? Book a free counselling call and get a plan for your background.",
    sticky: "Forward Deployed AI Engineer · free counselling call", button: "Book a free call"
  },
  genai: {
    label: "Generative AI & Agentic AI Engineer", course: "Generative AI & Agentic AI Engineer", href: "/programs/genai-agentic-ai-engineer",
    inline: "Learning GenAI? Ask an advisor how the 18-week Generative AI & Agentic AI Engineer program fits your experience.",
    mid: "Build LLM apps, production RAG and multi-agent systems live with mentors in the Generative AI & Agentic AI Engineer program.",
    end: "Want a structured path into GenAI engineering? Book a free counselling call to check fit, schedule and placement support.",
    sticky: "GenAI & Agentic AI Engineer · free counselling call", button: "Book a free call"
  },
  agentic: {
    label: "Applied Agentic AI Certification", course: "Applied Agentic AI", href: "/programs/applied-agentic-ai-certification",
    inline: "Want to build agents hands-on? Ask about the 8-week Applied Agentic AI Certification, with a project in every module.",
    mid: "The Applied Agentic AI Certification walks you through retrieval, tools, MCP and agent orchestration, live and mentor-led.",
    end: "Ready to build your own AI workflows and agents? Book a free counselling call with a program advisor.",
    sticky: "Applied Agentic AI · free counselling call", button: "Book a free call"
  },
  data: {
    label: "Advance Data Engineering with Applied GenAI & Agentic AI", course: "Advance Data Engineering with Applied GenAI & Agentic AI", href: "/programs/advance-data-engineering-genai",
    inline: "Moving into data engineering? Ask an advisor about Advance Data Engineering with Applied GenAI & Agentic AI.",
    mid: "Start with modern cloud data engineering, then add GenAI, production RAG and agents in one live program.",
    end: "Planning a data engineering career with GenAI? Book a free counselling call to map your path.",
    sticky: "Data Engineering with GenAI · free counselling call", button: "Book a free call"
  },
  cyber: {
    label: "Cybersecurity with AI", course: "Cybersecurity with AI", href: "/programs/cybersecurity-with-ai",
    inline: "Interested in AI and security? Ask an advisor about the live Cybersecurity with AI program.",
    mid: "Cybersecurity with AI covers security fundamentals, hands-on labs and securing LLM and agent applications.",
    end: "Want to work where security meets AI? Book a free counselling call about Cybersecurity with AI.",
    sticky: "Cybersecurity with AI · free counselling call", button: "Book a free call"
  },
  llmops: {
    label: "LLMOps & AI Evaluation", course: "LLMOps & AI Evaluation", href: "/programs/llmops-ai-evaluation",
    inline: "Taking an LLM prototype to production? Ask about the LLMOps & AI Evaluation program.",
    mid: "LLMOps & AI Evaluation covers evaluating, observing, deploying and hardening LLM applications.",
    end: "Want to run LLM apps reliably in production? Book a free counselling call about LLMOps & AI Evaluation.",
    sticky: "LLMOps & AI Evaluation · free counselling call", button: "Book a free call"
  },
  corporate: {
    label: "Corporate AI training", course: "", href: "/corporate-training",
    inline: "Planning AI training for your team? Talk to us about a corporate program built around your workflows.",
    mid: "Datamarcos runs live, hands-on corporate AI training for teams, tailored to your tools and goals.",
    end: "Want to upskill your team on AI? Book a call to discuss a corporate training plan.",
    sticky: "Corporate AI training · talk to our team", button: "Talk to our team"
  }
};

const SLUG_TOPIC: Record<string, GuideCtaTopic> = {
  "ai-agent-security": "cyber",
  "what-is-llmops": "llmops",
  "how-to-evaluate-llm-apps-and-ai-agents": "llmops",
  "how-to-deploy-llm-applications-in-production": "llmops",
  "corporate-ai-training-for-employees": "corporate"
};

export function guideCtaTopic(slug: string, cluster: string, relatedHref: string): GuideCtaTopic {
  if (SLUG_TOPIC[slug]) return SLUG_TOPIC[slug];
  if (cluster === "Forward Deployed Engineering") return "fde";
  if (cluster === "Data Engineering") return "data";
  if (cluster === "Generative AI") return "genai";
  if (relatedHref.includes("genai-agentic-ai-engineer")) return "genai";
  return "agentic";
}

