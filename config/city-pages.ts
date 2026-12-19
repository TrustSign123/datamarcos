import { fdePhases } from "@/config/fde";
import { genaiPhases } from "@/config/genai";
import { appliedPhases } from "@/config/applied";
import { adePhases } from "@/config/ade";
import { cyberModules } from "@/config/cyber-course";

/**
 * Course × city landing pages (preview, lead plan). 5 tracks × 5 cities = 25 pages under
 * /courses/<track>/<city>. All classes are live online; copy says "for learners in <city>" or
 * "live online from <city>", never a campus or centre. Fees are shown on the visible page only.
 */

export type CitySlug = "noida-delhi-ncr" | "bengaluru" | "hyderabad" | "pune" | "mumbai";
export type TrackSlug =
  | "forward-deployed-ai-engineer"
  | "applied-agentic-ai-certification"
  | "genai-agentic-ai-engineer"
  | "advance-data-engineering-genai"
  | "cybersecurity-with-ai";

export type Source = { label: string; url: string };

const STPI_GCC: Source = {
  label: "STPI, Accelerating the Growth of Global Capability Centres in India (2025), Figure 6",
  url: "https://stpi.c4k.in/sites/default/files/publication_files/STPI_GCC_Report_2025.pdf"
};
const UP_IT: Source = {
  label: "Invest UP, Uttar Pradesh IT & Data Center sector brief (2024)",
  url: "https://invest.up.gov.in/wp-content/uploads/2024/05/Invest-In-UP-IT-ITeS-Sector-12072024.pdf"
};
const MH_GCC: Source = {
  label: "Cyril Amarchand Mangaldas India Corporate Law, Maharashtra GCC Policy 2025 (Oct 2025)",
  url: "https://corporate.cyrilamarchandblogs.com/2025/10/maharashtra-pushes-toward-claiming-a-bigger-piece-of-the-gcc-pie-mh-gcc-policy-2025/"
};

export type City = {
  slug: CitySlug;
  name: string;
  short: string;
  /** Market context per track. Facts appear only with a linked source. */
  market: Record<TrackSlug, { text: string; sources: Source[] }>;
  angles: Record<TrackSlug, string>;
};

const gcc = (city: string, n: number) =>
  `The STPI GCC report (2025) counts 1,600+ Global Capability Centres in India, with ${n} in ${city}.`;

export const CITIES: City[] = [
  {
    slug: "noida-delhi-ncr",
    name: "Noida / Delhi NCR",
    short: "Noida",
    market: {
      "forward-deployed-ai-engineer": {
        text: `${gcc("NCR", 259)} GCCs build and run technology for their parent companies, which is the kind of environment where engineers work directly with business stakeholders on deployed systems. From Noida you join the same live online cohort as learners across India.`,
        sources: [STPI_GCC]
      },
      "applied-agentic-ai-certification": {
        text: `Uttar Pradesh's investment agency describes Gautam Buddha Nagar, the district that includes Noida, as being on its way to becoming a global emerging technology and data centre hub, with an established IT ecosystem of large companies and centres of excellence. That mix of IT services, product teams and infrastructure work is where practical AI automation skills are increasingly useful.`,
        sources: [UP_IT]
      },
      "genai-agentic-ai-engineer": {
        text: `${gcc("NCR", 259)} For engineers in Noida, Gurugram and the wider NCR, GenAI and agent work increasingly sits inside these enterprise technology teams, and a portfolio of deployed projects helps you show that you can do it.`,
        sources: [STPI_GCC]
      },
      "advance-data-engineering-genai": {
        text: `Uttar Pradesh's investment agency notes that Gautam Buddha Nagar is on its way to becoming a global emerging technology and data centre hub. Data centre and cloud growth raises demand for people who can move, model and govern data, and then build GenAI on top of it.`,
        sources: [UP_IT]
      },
      "cybersecurity-with-ai": {
        text: `Noida and Greater Noida have attracted data centre investment, and Uttar Pradesh's investment agency describes Gautam Buddha Nagar as an emerging technology and data centre hub. More digital infrastructure means more systems that need securing, including newer LLM and agent applications.`,
        sources: [UP_IT]
      }
    },
    angles: {
      "forward-deployed-ai-engineer": "Datamarcos is based in Noida, so NCR learners can meet the team on a counselling call and still attend every class live online.",
      "applied-agentic-ai-certification": "If you work in Noida's IT parks or commute across the NCR, live online evening and weekend sessions save the travel.",
      "genai-agentic-ai-engineer": "Learners across Delhi, Gurugram, Ghaziabad and Noida join one live online batch, so location never limits who you learn with.",
      "advance-data-engineering-genai": "NCR professionals moving from analytics, testing or support roles into data engineering can study live online without relocating.",
      "cybersecurity-with-ai": "Security and IT professionals in the NCR can build AI security skills live online alongside their current job."
    }
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    short: "Bengaluru",
    market: {
      "forward-deployed-ai-engineer": {
        text: `${gcc("Bengaluru", 546)} That is the largest share of any city in the report. Many of these centres do product and engineering work for global teams, and forward deployed roles sit close to that customer-facing engineering.`,
        sources: [STPI_GCC]
      },
      "applied-agentic-ai-certification": {
        text: `${gcc("Bengaluru", 546)} With that concentration of product and engineering teams, practical agent-building skills are a useful way to stand out, whether you are an engineer or moving in from another tech role.`,
        sources: [STPI_GCC]
      },
      "genai-agentic-ai-engineer": {
        text: `${gcc("Bengaluru", 546)} Bengaluru's density of product companies and GCCs makes it a competitive market, so demonstrable GenAI projects, evaluation and deployment skills matter more than course completion alone.`,
        sources: [STPI_GCC]
      },
      "advance-data-engineering-genai": {
        text: `${gcc("Bengaluru", 546)} Data platforms are core to how these centres serve global businesses, and adding GenAI and agent skills on top of solid data engineering widens the roles you can target.`,
        sources: [STPI_GCC]
      },
      "cybersecurity-with-ai": {
        text: `${gcc("Bengaluru", 546)} Large technology estates need security operations, application security and, increasingly, people who understand the risks of LLM and agent applications.`,
        sources: [STPI_GCC]
      }
    },
    angles: {
      "forward-deployed-ai-engineer": "Bengaluru's traffic makes commuting to a classroom costly; live online sessions let you learn from home or office.",
      "applied-agentic-ai-certification": "Bengaluru learners can fit the certification around product-company work hours with live online classes.",
      "genai-agentic-ai-engineer": "From Whitefield to Electronic City, you join the same live online cohort, with recordings if you miss a session.",
      "advance-data-engineering-genai": "Bengaluru data professionals can add GenAI and agentic skills without pausing their careers.",
      "cybersecurity-with-ai": "Bengaluru security analysts and engineers can learn live online and practise in labs at their own pace between sessions."
    }
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    short: "Hyderabad",
    market: {
      "forward-deployed-ai-engineer": {
        text: `${gcc("Hyderabad", 178)} These centres often combine engineering with business operations, which suits engineers who like working close to stakeholders and production systems.`,
        sources: [STPI_GCC]
      },
      "applied-agentic-ai-certification": {
        text: `${gcc("Hyderabad", 178)} Enterprise teams in the city are exploring AI automation, and building real agents and workflows is a practical way to take part in that shift.`,
        sources: [STPI_GCC]
      },
      "genai-agentic-ai-engineer": {
        text: `${gcc("Hyderabad", 178)} HITEC City and the Financial District host many technology and enterprise teams; engineers there can use a GenAI portfolio to move towards AI engineering roles.`,
        sources: [STPI_GCC]
      },
      "advance-data-engineering-genai": {
        text: `${gcc("Hyderabad", 178)} Data engineering remains a foundation for analytics and AI work in these organisations, and GenAI skills on top help data professionals grow into newer roles.`,
        sources: [STPI_GCC]
      },
      "cybersecurity-with-ai": {
        text: `${gcc("Hyderabad", 178)} Enterprise and financial-services technology teams rely on security operations, and AI is changing both how threats are detected and how applications must be secured.`,
        sources: [STPI_GCC]
      }
    },
    angles: {
      "forward-deployed-ai-engineer": "Hyderabad learners attend live online, so shift timings and travel across the city don't stop you from learning.",
      "applied-agentic-ai-certification": "An 8-week live online certification suits Hyderabad professionals who want a focused, project-led start with agents.",
      "genai-agentic-ai-engineer": "Hyderabad engineers can learn live online with mentors and build three client-style projects plus a capstone.",
      "advance-data-engineering-genai": "From a SQL or analytics background in Hyderabad, the foundation track builds cloud data engineering step by step.",
      "cybersecurity-with-ai": "Hyderabad IT professionals can move towards security roles through live online labs and projects."
    }
  },
  {
    slug: "pune",
    name: "Pune",
    short: "Pune",
    market: {
      "forward-deployed-ai-engineer": {
        text: `${gcc("Pune", 194)} Maharashtra's GCC plans also highlight training in AI, cybersecurity and data engineering for GCC workforces, a sign of where enterprise skills demand is heading.`,
        sources: [STPI_GCC, MH_GCC]
      },
      "applied-agentic-ai-certification": {
        text: `${gcc("Pune", 194)} Pune combines IT services, product engineering and automotive and manufacturing technology teams, where workflow automation with AI agents is a practical skill.`,
        sources: [STPI_GCC]
      },
      "genai-agentic-ai-engineer": {
        text: `${gcc("Pune", 194)} With services and product companies both present, Pune engineers who can build and deploy GenAI systems have more ways to position themselves.`,
        sources: [STPI_GCC]
      },
      "advance-data-engineering-genai": {
        text: `${gcc("Pune", 194)} Maharashtra's 2025 GCC policy names data engineering among the skills for structured training and reskilling, which reflects demand from enterprise technology teams.`,
        sources: [STPI_GCC, MH_GCC]
      },
      "cybersecurity-with-ai": {
        text: `${gcc("Pune", 194)} Maharashtra's 2025 GCC policy names cybersecurity among the skills for structured training and reskilling, alongside AI and data engineering.`,
        sources: [STPI_GCC, MH_GCC]
      }
    },
    angles: {
      "forward-deployed-ai-engineer": "Pune engineers in services or product roles can prepare for customer-facing AI engineering live online.",
      "applied-agentic-ai-certification": "Pune learners get a project in every module, built live online with mentor support.",
      "genai-agentic-ai-engineer": "From Hinjewadi to Kharadi, Pune learners join live online and keep their commute time for projects.",
      "advance-data-engineering-genai": "Pune professionals from testing, support or analytics roles can move into data engineering live online.",
      "cybersecurity-with-ai": "Pune IT and security staff can add AI security skills live online alongside work."
    }
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    short: "Mumbai",
    market: {
      "forward-deployed-ai-engineer": {
        text: `${gcc("Mumbai", 211)} Mumbai is India's financial and corporate centre, and many of its technology teams serve banking, financial services and insurance, where deploying AI safely with stakeholders matters.`,
        sources: [STPI_GCC]
      },
      "applied-agentic-ai-certification": {
        text: `${gcc("Mumbai", 211)} In a city shaped by finance and business services, automating document-heavy and workflow-heavy processes with AI agents is a practical skill for both engineers and analysts.`,
        sources: [STPI_GCC]
      },
      "genai-agentic-ai-engineer": {
        text: `${gcc("Mumbai", 211)} Maharashtra's GCC playbook highlights BFSI, automotive and IT focus sectors for Mumbai and Pune, and GenAI engineering skills apply across these enterprise teams.`,
        sources: [STPI_GCC, MH_GCC]
      },
      "advance-data-engineering-genai": {
        text: `${gcc("Mumbai", 211)} Financial and enterprise businesses run on data pipelines, and engineers who can build them and add GenAI on top are useful across these teams.`,
        sources: [STPI_GCC]
      },
      "cybersecurity-with-ai": {
        text: `${gcc("Mumbai", 211)} As India's financial centre, Mumbai's banks, insurers and fintech teams treat security as core infrastructure, and AI is now part of both defence and the systems being defended.`,
        sources: [STPI_GCC]
      }
    },
    angles: {
      "forward-deployed-ai-engineer": "Mumbai's long local-train commutes make live online learning from home a practical choice.",
      "applied-agentic-ai-certification": "Mumbai professionals can learn agents live online in the evenings and weekends without crossing the city.",
      "genai-agentic-ai-engineer": "From South Mumbai to Navi Mumbai and Thane, learners join the same live online batch.",
      "advance-data-engineering-genai": "Mumbai analysts and developers can build data engineering and GenAI skills live online after work.",
      "cybersecurity-with-ai": "Mumbai security and IT professionals can study live online with labs, without travelling to a classroom."
    }
  }
];

export type Track = {
  slug: TrackSlug;
  name: string;
  leadCourse: string;
  coursePath: string;
  feeSlug: string;
  duration: string;
  timing: string;
  audience: string;
  syllabus: { title: string; detail: string }[];
  guides: string[];
};

export const TRACKS: Track[] = [
  {
    slug: "forward-deployed-ai-engineer",
    name: "Forward Deployed AI Engineer",
    leadCourse: "Forward Deployed AI Engineer",
    coursePath: "/programs/forward-deployed-ai-engineer",
    feeSlug: "forward-deployed-ai-engineer",
    duration: "22 weeks",
    timing: "Two live weekend sessions and a weekday evening lab each week (about 10 to 14 hours including project work), all in IST.",
    audience: "engineers comfortable in Python with 2+ years of experience, or strong shipped projects",
    syllabus: fdePhases.map((p) => ({ title: `${p.title} (${p.weeks})`, detail: p.summary })),
    guides: ["what-is-a-forward-deployed-engineer", "how-to-become-a-forward-deployed-engineer", "forward-deployed-engineer-interview-questions"]
  },
  {
    slug: "applied-agentic-ai-certification",
    name: "Applied Agentic AI Certification",
    leadCourse: "Applied Agentic AI",
    coursePath: "/programs/applied-agentic-ai-certification",
    feeSlug: "applied-agentic-ai-certification",
    duration: "8 weeks",
    timing: "Small-batch, interactive live online sessions led by mentors, with real-time Q&A. Exact session days and times are confirmed on a counsellor call.",
    audience: "professionals who want to move beyond prompts and build real AI workflows and agents",
    syllabus: appliedPhases.map((p) => ({ title: `${p.title} (${p.weeks})`, detail: p.summary })),
    guides: ["what-is-agentic-ai", "agentic-ai-roadmap", "how-to-build-an-ai-agent"]
  },
  {
    slug: "genai-agentic-ai-engineer",
    name: "Generative AI & Agentic AI Engineer",
    leadCourse: "Generative AI & Agentic AI Engineer",
    coursePath: "/programs/genai-agentic-ai-engineer",
    feeSlug: "genai-agentic-ai-engineer",
    duration: "18 weeks",
    timing: "Two live sessions each week, plus weekly delivery labs, a project studio and scheduled 1:1 mentorship, all in IST.",
    audience: "developers, data/ML, QA and DevOps engineers, and career switchers with coding basics",
    syllabus: genaiPhases.map((p) => ({ title: `${p.title} (${p.weeks})`, detail: p.summary })),
    guides: ["generative-ai-engineer-roadmap", "how-to-build-a-rag-pipeline", "generative-ai-courses-india-compared-2026"]
  },
  {
    slug: "advance-data-engineering-genai",
    name: "Advance Data Engineering with Applied GenAI & Agentic AI",
    leadCourse: "Advance Data Engineering with Applied GenAI & Agentic AI",
    coursePath: "/programs/advance-data-engineering-genai",
    feeSlug: "advance-data-engineering-genai",
    duration: "4-month foundation plus an advanced AI track",
    timing: "Live, mentor-led online sessions on weekends or evenings (IST).",
    audience: "people working with data, or moving from analytics, software or database roles (SQL required)",
    syllabus: adePhases.map((p) => ({ title: `${p.title} (${p.weeks})`, detail: p.summary })),
    guides: ["data-engineering-roadmap", "data-engineer-vs-ai-engineer", "azure-data-engineering-roadmap"]
  },
  {
    slug: "cybersecurity-with-ai",
    name: "Cybersecurity with AI",
    leadCourse: "Cybersecurity with AI",
    coursePath: "/programs/cybersecurity-with-ai",
    feeSlug: "cybersecurity-with-ai",
    duration: "8 weeks",
    timing: "Part-time, live online, with evening and weekend batch options. Recordings are shared if you miss a live session; exact times are confirmed on a counsellor call.",
    audience: "security, SOC and IT professionals, and engineers who need to secure LLM or agent applications",
    syllabus: cyberModules.map((m) => ({ title: `Module ${m.n}: ${m.title}`, detail: m.topics.slice(0, 3).join("; ") })),
    guides: ["ai-agent-security", "data-governance-and-privacy-for-ai-systems", "what-is-llmops"]
  }
];

export const cityPath = (track: TrackSlug, city: CitySlug) => `/courses/${track}/${city}`;

/**
 * Hand-varied local sections: for each city, one paragraph per track about planning study around
 * work in that city, plus two city FAQs. No statistics, employers, alumni or addresses are claimed.
 */
export const CITY_LOCAL: Record<CitySlug, { study: Record<TrackSlug, string>; faqs: { q: string; a: string }[] }> = {
  "noida-delhi-ncr": {
    study: {
      "forward-deployed-ai-engineer": "Many NCR engineers split their week between office days in Noida or Gurugram and long drives across the region. Weekend live sessions keep the main teaching outside office hours, and the weekday evening lab is where you build and debug. Keep a notebook of questions from the lab and bring them to the weekend sessions.",
      "applied-agentic-ai-certification": "Eight weeks goes quickly if you treat each module project as the week's main task. NCR learners often work in IT services or product support roles; pick a workflow from your own job, such as ticket triage or report drafting, and rebuild it as an agent for your capstone.",
      "genai-agentic-ai-engineer": "Plan your 18 weeks around delivery cycles at work. Use the weekly delivery labs to finish the hands-on part while the session is fresh, and use scheduled 1:1 mentorship to review your projects before Demo Day.",
      "advance-data-engineering-genai": "If you are moving from analytics or support into data engineering in the NCR, start by getting comfortable with SQL again, since it is required. The four-month foundation is paced for evenings and weekends, and the advanced GenAI track builds on the pipelines you create there.",
      "cybersecurity-with-ai": "Security work often involves on-call duties. Because recordings are shared when you miss a live session, an incident at work does not mean falling behind; watch the recording and complete the lab before the next class."
    },
    faqs: [
      { q: "I work in Gurugram or Ghaziabad. Is this page relevant to me?", a: "Yes. This page covers learners across Noida and Delhi NCR, including Delhi, Gurugram, Ghaziabad and Greater Noida. All classes are live online, so your part of the NCR does not change how you attend." },
      { q: "Can I visit the Datamarcos office in Noida?", a: "Datamarcos is based at KLJ NOIDA ONE, Noida. Classes themselves are live online. For counselling, you can talk to an advisor by phone, WhatsApp or video call." }
    ]
  },
  bengaluru: {
    study: {
      "forward-deployed-ai-engineer": "Bengaluru product teams often run reviews and releases late in the week. Put the weekday evening lab in your calendar as a fixed appointment, and use weekends for the two live sessions and project work. The four client-style engagements reward steady weekly progress more than last-minute pushes.",
      "applied-agentic-ai-certification": "Bengaluru has a strong meet-up and developer community, but courses still need a routine. Block two or three evenings a week for the module project, and use mentor sessions to get feedback on design choices such as tool selection and evaluation.",
      "genai-agentic-ai-engineer": "Competition for AI engineering roles in Bengaluru is strong, so treat the three client-style projects and capstone as portfolio pieces from day one: write clear READMEs, record short demos and note the evaluation results.",
      "advance-data-engineering-genai": "Data engineers in Bengaluru often work with cloud platforms already. Use the foundation months to fill gaps in orchestration, streaming and data quality, then use the advanced track to connect those pipelines to RAG and agents.",
      "cybersecurity-with-ai": "If you are in a SOC or IT role in Bengaluru, relate each lab to alerts you see at work, without using confidential data. The six real-time projects give you material you can describe in interviews."
    },
    faqs: [
      { q: "Will Bengaluru traffic affect my attendance?", a: "No. Classes are live online, so you join from home or your office. If you are travelling, recordings let you catch up afterwards." },
      { q: "Are sessions scheduled in Indian time for Bengaluru learners?", a: "Yes. Session times are set in IST, which is Bengaluru's local time." }
    ]
  },
  hyderabad: {
    study: {
      "forward-deployed-ai-engineer": "Hyderabad engineers in enterprise and GCC teams often work with stakeholders in other countries. The program's discovery and handover phases practise exactly that communication, so write up each engagement as if you were presenting to a client.",
      "applied-agentic-ai-certification": "Start with a small, well-defined workflow and add tools step by step. Hyderabad learners who already code in Python or Java can move faster through the foundations and spend more time on multi-agent orchestration and MCP.",
      "genai-agentic-ai-engineer": "Use the project studio to go beyond the minimum brief: add evaluation, logging or a simple security check. These extras are what make a GenAI portfolio convincing.",
      "advance-data-engineering-genai": "If your current Hyderabad role involves reports or ETL maintenance, map each foundation month to a task you already do, and rebuild it with cloud pipelines, orchestration and quality checks.",
      "cybersecurity-with-ai": "Hyderabad's enterprise technology teams include many support and infrastructure roles. The early modules on Linux, networks and cryptography build the base before the AI-assisted detection work later in the course."
    },
    faqs: [
      { q: "I work night shifts supporting overseas teams from Hyderabad. Can I still attend?", a: "Tell the counsellor about your shift pattern on the free call. They will confirm session days and times for your batch, and recordings are available for sessions you cannot attend live." },
      { q: "Do I need to be in Hyderabad to join?", a: "No. The program is live online, so you can join from Hyderabad or anywhere else with a laptop and internet connection." }
    ]
  },
  pune: {
    study: {
      "forward-deployed-ai-engineer": "Pune engineers moving from services delivery to product-style work can use the client-style engagements to practise owning an outcome end to end, from understanding the customer's problem to handing over a working system.",
      "applied-agentic-ai-certification": "Pune has many engineers in services, automotive software and product companies. Choose capstone ideas from your domain, such as document extraction for engineering reports, so the project is relevant to the roles you want.",
      "genai-agentic-ai-engineer": "Plan for steady weekly effort across 18 weeks. Finish labs during the week, use weekends for project work, and book 1:1 mentorship when you are stuck rather than losing days to one bug.",
      "advance-data-engineering-genai": "Pune professionals from testing or support backgrounds should focus on Python and SQL in month one. From there, the foundation moves through cloud data lakes, pipelines and streaming before the GenAI track.",
      "cybersecurity-with-ai": "Practise every lab yourself rather than watching. Tools such as Wireshark, Burp Suite and Wazuh appear in hands-on work, and being able to explain what you found matters in interviews."
    },
    faqs: [
      { q: "Are weekend batches available for Pune learners?", a: "Batch options depend on the program. Cybersecurity with AI offers evening and weekend batch options, and Advance Data Engineering runs on weekends or evenings. The counsellor confirms the options for the 23 January 2027 cohort." },
      { q: "Is the course only for people working in Pune IT parks?", a: "No. It is open to learners in Pune and anywhere else, including students and career switchers who meet the program's prerequisites." }
    ]
  },
  mumbai: {
    study: {
      "forward-deployed-ai-engineer": "Mumbai's finance and enterprise teams care about security, governance and clear handovers. The production and security phase of the program covers governance and regulated industries, which is useful preparation for customer-facing AI work in these sectors.",
      "applied-agentic-ai-certification": "If you work in banking, insurance or business services in Mumbai, look for repetitive document and review tasks you could support with an agent, and use them as inspiration for your module projects.",
      "genai-agentic-ai-engineer": "Long commutes in Mumbai can eat into study time. Some learners use travel time for reading and revision, then save focused laptop time at home for labs and projects.",
      "advance-data-engineering-genai": "Analysts in Mumbai's finance sector often know SQL well. That is a good starting point: the foundation adds cloud data engineering, and the advanced track adds RAG, agents and a capstone.",
      "cybersecurity-with-ai": "Security teams in Mumbai's financial sector handle sensitive data and strict controls. The identity, access management and cryptography modules connect directly to that work, and the AI modules add LLM and agent security."
    },
    faqs: [
      { q: "Can I attend from Navi Mumbai or Thane?", a: "Yes. Classes are live online, so learners across the Mumbai Metropolitan Region, including Navi Mumbai and Thane, join the same sessions." },
      { q: "How much weekly time should Mumbai working professionals plan for?", a: "It depends on the program. For example, Forward Deployed AI Engineer suggests about 10 to 14 hours a week including project work. A counsellor can help you plan around your schedule." }
    ]
  }
};

/** Extra hand-written paragraphs so every page carries its own city × track angle. */
export const CITY_LOCAL_EXTRA: Record<CitySlug, Record<TrackSlug, string>> = {
  "noida-delhi-ncr": {
    "forward-deployed-ai-engineer": "A good way to prepare for FDE interviews from Noida is to practise explaining technical decisions to non-engineers. Pick one engagement from the program and write a one-page handover note in plain language; mentors can review it with you.",
    "applied-agentic-ai-certification": "NCR learners who are new to AI should not worry about starting small. The certification begins with LLM foundations and prompting before moving to retrieval and agents, and every module ends with something you build.",
    "genai-agentic-ai-engineer": "Across the NCR, many developers work in Java, .NET or testing roles. If that is you, revise Python basics before the cohort starts so the first weeks on LLM APIs and structured outputs feel manageable.",
    "advance-data-engineering-genai": "Noida's mix of IT services and business teams means data roles vary widely. Keep a list of the data problems you see at work, and check each one against the syllabus as you progress; it helps you choose a capstone that reflects real work.",
    "cybersecurity-with-ai": "For NCR learners considering a move into security, the certificate and AI security capstone give you something concrete to present. Pair it with notes from each lab so you can describe your process clearly."
  },
  bengaluru: {
    "forward-deployed-ai-engineer": "Bengaluru learners often already ship production software. The program builds on that by adding customer discovery, deployment in enterprise environments, security reviews and handover, which are the parts of FDE work that pure coding practice misses.",
    "applied-agentic-ai-certification": "If you already use AI coding assistants in Bengaluru, the certification helps you move from using tools to building them: agents that call APIs, query databases through MCP and coordinate multiple steps.",
    "genai-agentic-ai-engineer": "Bengaluru teams often expect engineers to reason about reliability. The program covers securing and deploying GenAI systems, so your projects can show not just that a demo works but how it behaves with real data.",
    "advance-data-engineering-genai": "Weekend and evening sessions suit Bengaluru professionals who work standard weekday hours. Use the time between sessions for the pipeline exercises, since hands-on repetition is what builds confidence with cloud tools.",
    "cybersecurity-with-ai": "Bengaluru learners who want to specialise further can look at AI Security & SecOps afterwards, the advanced counterpart for security operations. Start with Cybersecurity with AI to build the fundamentals."
  },
  hyderabad: {
    "forward-deployed-ai-engineer": "Hyderabad learners can prepare for the program by revisiting APIs, containers and basic cloud networking, which appear in the foundation weeks. Arriving comfortable with these lets you focus on the customer-facing parts of FDE work.",
    "applied-agentic-ai-certification": "Because the certification is short, consistency matters more than long study sessions. Hyderabad learners can set a fixed slot on two evenings and one weekend day, and keep project notes so mentor feedback is easy to apply.",
    "genai-agentic-ai-engineer": "Hyderabad professionals in QA or DevOps can bring useful habits to GenAI work, such as testing, monitoring and release discipline. The program's deployment and security topics connect well with those backgrounds.",
    "advance-data-engineering-genai": "Hyderabad learners who use SQL daily can move quickly through the refresher and spend more time on PySpark, orchestration and streaming, which are often the bigger gaps when moving into data engineering.",
    "cybersecurity-with-ai": "Set up a safe practice environment before the first lab and keep it separate from work machines. Hyderabad learners can then repeat labs after class until each step is familiar."
  },
  pune: {
    "forward-deployed-ai-engineer": "Pune learners from services companies may be used to working to a specification. FDE work starts earlier, with understanding the customer's problem, so use the discovery exercises to practise asking questions before proposing a solution.",
    "applied-agentic-ai-certification": "Pune's student and early-career community includes many people exploring AI for the first time. The certification does not require prior AI experience, but being open to learning basic Python helps.",
    "genai-agentic-ai-engineer": "For Pune learners, a strong capstone is one you can demo live. Plan it early, choose a problem from your own domain, and iterate with mentor feedback through the project studio.",
    "advance-data-engineering-genai": "Pune professionals balancing work and study can use recordings to revisit complex topics such as Spark Structured Streaming, then bring questions to the next live session.",
    "cybersecurity-with-ai": "Pune learners aiming for SOC roles should keep a short write-up of each investigation lab: what you saw, what the AI assistant suggested, and what you verified. Those notes become interview stories."
  },
  mumbai: {
    "forward-deployed-ai-engineer": "Mumbai learners who work with business stakeholders can use that experience in the program's discovery and handover phases. Explaining trade-offs clearly is a core FDE skill, and it is practised throughout the client-style engagements.",
    "applied-agentic-ai-certification": "Mumbai learners can fit the certification around busy weeks by finishing each module project before the next live session, and by using mentor support early when a design choice is unclear.",
    "genai-agentic-ai-engineer": "If you work in Mumbai's financial sector, think about data privacy when choosing project data. Use public or synthetic data for your GenAI projects, and note how you handled sensitive fields.",
    "advance-data-engineering-genai": "Mumbai learners who travel for work can rely on recordings for missed sessions. Keep a weekly checklist of labs so catching up stays manageable.",
    "cybersecurity-with-ai": "Mumbai professionals in audit, risk or IT compliance roles can use the governance and security architecture topics to connect technical controls with the policies their organisations follow."
  }
};

export const TRACK_PORTFOLIO: Record<TrackSlug, string> = {
  "forward-deployed-ai-engineer": "By the end you have four deployed, client-style engagements in your portfolio, each documented from discovery to handover, which gives you concrete work to discuss in FDE interviews.",
  "applied-agentic-ai-certification": "You finish with a project from every module and an integrated agentic AI capstone, which you can show to demonstrate practical agent-building skills.",
  "genai-agentic-ai-engineer": "Three client-style projects and a capstone give you a portfolio of LLM apps, RAG systems and agents that you built, secured and deployed.",
  "advance-data-engineering-genai": "Your portfolio includes cloud data pipelines, a production-style RAG assistant, a tool-using agent and an integrated capstone that brings data engineering and GenAI together.",
  "cybersecurity-with-ai": "Six real-time projects and an AI security capstone give you hands-on work to present, from network and web security labs to AI-assisted investigation."
};

export const CITY_LOCAL_THIRD: Record<CitySlug, Record<TrackSlug, string>> = {
  "noida-delhi-ncr": {
    "forward-deployed-ai-engineer": "Before the NCR counselling call, list two or three projects you have shipped and the users or teams who depended on them. That helps the advisor judge fit and helps you see where FDE skills would add the most.",
    "applied-agentic-ai-certification": "Keep your capstone scope realistic for eight weeks. A working agent that handles one workflow well, with clear notes on its limits, is more convincing than an unfinished system that tries to do everything.",
    "genai-agentic-ai-engineer": "NCR learners can form a small study routine with peers from the live cohort: compare project approaches after each phase review and learn from how others solved the same problem.",
    "advance-data-engineering-genai": "Write down what you want to be doing a year after the program, such as building pipelines, platform work or GenAI data applications. The foundation and advanced track then become a checklist you can follow.",
    "cybersecurity-with-ai": "If you are new to security in the NCR, start with the fundamentals modules and do not skip Linux and networking labs; later modules on vulnerability analysis and AI-assisted detection build directly on them."
  },
  bengaluru: {
    "forward-deployed-ai-engineer": "Use Demo Day as a rehearsal for real customer presentations. Bengaluru learners can ask mentors for feedback on storytelling as well as code, because FDE interviews often test both.",
    "applied-agentic-ai-certification": "Document each module project with a short README and a diagram of the agent flow. Bengaluru hiring conversations often go straight to what you built, so clear documentation saves time.",
    "genai-agentic-ai-engineer": "Add an evaluation note to each project: what you tested, what failed and how you improved it. This habit is useful in Bengaluru teams that care about production reliability.",
    "advance-data-engineering-genai": "Bengaluru learners can pick a capstone dataset from a domain they know, such as e-commerce, payments or logistics, so the data questions feel familiar while you learn new tools.",
    "cybersecurity-with-ai": "Keep your lab notes organised by module. When you prepare your CV in Bengaluru, these notes help you describe specific tools and findings rather than listing course names."
  },
  hyderabad: {
    "forward-deployed-ai-engineer": "Hyderabad learners can practise discovery interviews with a colleague or friend who plays the customer. Recording yourself and reviewing the questions you asked is a simple way to improve.",
    "applied-agentic-ai-certification": "Try to connect the course to your current work in Hyderabad: if your team handles support tickets, documents or reports, sketch how an agent could help, then build a simplified version as a project.",
    "genai-agentic-ai-engineer": "Hyderabad learners should plan their capstone around a clear user. Knowing who uses the system and what success looks like makes design decisions easier throughout the build.",
    "advance-data-engineering-genai": "Keep a personal glossary of cloud and data terms as you go. Hyderabad learners from analytics backgrounds often find this helps when moving between Azure, AWS and Databricks in the foundation months.",
    "cybersecurity-with-ai": "Hyderabad learners can set a weekly review slot to revisit earlier labs. Security concepts build on each other, and spaced review helps before the capstone."
  },
  pune: {
    "forward-deployed-ai-engineer": "Pune learners can use the weekly career track to refine their CV around outcomes: what problem you solved, how you deployed it and what changed for the user.",
    "applied-agentic-ai-certification": "If you are switching into AI from another Pune tech role, use the first month to build confidence with prompting and retrieval before tackling multi-agent designs.",
    "genai-agentic-ai-engineer": "Pune learners can share progress with the cohort during project studio sessions. Explaining your design to peers is good practice for interviews and code reviews.",
    "advance-data-engineering-genai": "Track the pipelines you build in a personal repository with clear commit messages. Pune learners can then show reviewers how their work evolved across the foundation months.",
    "cybersecurity-with-ai": "Pune learners should read each lab's goal before starting and write down what success looks like. This keeps hands-on sessions focused, especially for longer labs."
  },
  mumbai: {
    "forward-deployed-ai-engineer": "Mumbai learners can prepare short demos of each engagement that run in a few minutes. Concise demos are useful in interviews and in stakeholder meetings alike.",
    "applied-agentic-ai-certification": "Mumbai professionals in finance or operations can focus on agents that summarise, classify or route information, and describe the checks a human would still perform.",
    "genai-agentic-ai-engineer": "Set a weekly target for Mumbai study sessions, for example one lab and one project milestone. Small, regular targets are easier to keep during busy periods.",
    "advance-data-engineering-genai": "Mumbai learners can pair up with a cohort peer for capstone reviews. Explaining your pipeline design to someone else quickly shows which parts you understand well.",
    "cybersecurity-with-ai": "Mumbai learners interested in governance can connect the course's security architecture topics to frameworks their organisations use, and note the overlaps in their study notes."
  }
};
