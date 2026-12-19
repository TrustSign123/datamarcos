import { visibleFdeAdTrainers, type FdeAdTrainer } from "@/config/fde-ad-trainers";

/**
 * Trainers for the /home-preview instructors section.
 * Deepesh, Eshank and Anshu come unchanged from the /fde-ai-engineer trainers config
 * (config/fde-ad-trainers.ts). Anil's details are only those supplied for this preview.
 * To add a trainer, append an object here. No photo = initials avatar.
 */
export type PreviewTrainer = FdeAdTrainer & {
  stats?: { value: string; label: string }[];
  groups?: { label: string; items: string[] }[];
  topics?: string[];
};

const anil: PreviewTrainer = {
  id: "anil-kumar-s",
  name: "Anil Kumar S",
  tag: "Enterprise Architect",
  title: "Enterprise Architect (Cloud & AI)",
  lines: [
    "Ex-Associate Director, Cloud, Data & AI Consulting (Kyndryl/IBM). Earlier Technical Solutions Architect at IBM and Project Delivery Manager at Tech Mahindra."
  ],
  linkedin: "https://www.linkedin.com/in/askanilkumar",
  stats: [
    { value: "25+", label: "Years of corporate experience" },
    { value: "12+", label: "Years of training" },
    { value: "10,000+", label: "Learners trained" },
    { value: "50+", label: "Multinational clients" }
  ],
  topics: ["Gen AI applications (Claude, prompt engineering, RAG)", "Agentic systems & MCP", "Multi-cloud architecture", "Data engineering (Databricks, Snowflake, AWS)", "DevOps & FinOps"],
  groups: [
    { label: "Academic", items: ["Professor of Practice at VIT Vellore and GRTIET", "Mentor and instructor, Great Learning / UT Austin PGP in Cloud Computing with Gen AI", "Guest lectures at IIT Hyderabad, IIT Tirupati, VIT and Veltech"] },
    { label: "Education", items: ["MBA & Exec Alumni of IIM Calcutta", "PG Program in AI, IIM Calcutta", "Management program, Duke University"] },
    { label: "Certifications", items: ["AWS, Azure and Google Cloud certified", "IBM AI Associate Leader", "Certified FinOps for AI", "PMP"] },
    { label: "Training clients", items: ["DuPont", "Ericsson", "Coromandel International", "Sigmoid", "AstraZeneca", "IBM", "Kyndryl"] }
  ]
};

const emmanuel: PreviewTrainer = {
  // Source: public LinkedIn profile linkedin.com/in/emmanuel-mingle (search-indexed copy, Dec 2026). Photo pending.
  id: "emmanuel-mingle",
  name: "Emmanuel Mingle",
  tag: "Tech Educator",
  title: "Cloud Consultant / AWS Authorized Instructor (Freelance)",
  lines: ["Lead Trainer, Ghana Code Club"],
  linkedin: "https://www.linkedin.com/in/emmanuel-mingle",
  groups: [
    { label: "Background", items: ["Cloud Consultant / Champion, AWS Authorized Instructor, freelance (Jan 2023 to present)", "Lead Trainer, Ghana Code Club (Jan 2019 to present)", "Former Software Developer and DevOps roles; Teaching Operations (Trainer) at Azubi Africa"] },
    { label: "Certifications", items: ["AWS Certified Solutions Architect – Associate", "Aviatrix Certified Engineer – Multi-Cloud Network Associate", "NSE 3 Network Security Associate (Fortinet)"] }
  ]
};

const order = ["deepesh-kumar-mishra", "eshank-agarwal", "anshu-pandey"];
const base = visibleFdeAdTrainers();

export const previewTrainers: PreviewTrainer[] = [
  ...order.map((id) => base.find((t) => t.id === id)).filter((t): t is FdeAdTrainer => Boolean(t)),
  anil,
  emmanuel
];
