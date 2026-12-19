import { visibleFdeAdTrainers, type FdeAdTrainer } from "@/config/fde-ad-trainers";

export type CompanyLogo = { name: string; src: string };
export type LogoRow = { label: string; logos: CompanyLogo[] };

export type PreviewTrainer = FdeAdTrainer & {
  stats?: { value: string; label: string }[];
  groups?: { label: string; items: string[] }[];
  topics?: string[];
  logoRows?: LogoRow[];
};

const anil: PreviewTrainer = {
  // Facts supplied by Deepesh for the /home-preview concept. Photo: Online Manipal author profile.
  id: "anil-kumar-s",
  name: "Anil Kumar S",
  tag: "Enterprise Architect",
  title: "Enterprise Architect (Cloud & AI)",
  photo: "/images/trainers/anil-kumar-s.webp",
  photoAlt: "Anil Kumar S",
  lines: [
    "Ex-Associate Director, Cloud, Data & AI Consulting (Kyndryl/IBM). Earlier Technical Solutions Architect at IBM and Project Delivery Manager at Tech Mahindra."
  ],
  linkedin: "https://www.linkedin.com/in/askanilkumar",
  logoRows: [
    {
      label: "Previously at",
      logos: [
        { name: "IBM", src: "/logos/companies/ibm.svg" },
        { name: "Kyndryl", src: "/logos/companies/kyndryl.svg" },
        { name: "Tech Mahindra", src: "/logos/companies/tech-mahindra.svg" }
      ]
    },
    {
      label: "Trained teams at",
      logos: [
        { name: "Ericsson", src: "/logos/companies/ericsson.svg" },
        { name: "DuPont", src: "/logos/companies/dupont.svg" },
        { name: "AstraZeneca", src: "/logos/companies/astrazeneca.svg" }
      ]
    }
  ],
  stats: [
    { value: "25+", label: "Years corporate" },
    { value: "12+", label: "Years training" },
    { value: "10,000+", label: "Learners trained" },
    { value: "50+", label: "Multinational clients" }
  ],
  topics: ["Gen AI (Claude, RAG)", "Agentic systems & MCP", "Multi-cloud architecture", "Data engineering (Databricks, Snowflake, AWS)", "DevOps & FinOps"],
  groups: [
    { label: "Academic", items: ["Professor of Practice at VIT Vellore and GRTIET", "Mentor & instructor for Great Learning / UT Austin PGP in Cloud Computing with Gen AI", "Guest lectures at IIT Hyderabad, IIT Tirupati, VIT and Veltech"] },
    { label: "Education", items: ["MBA & Exec Alumni, IIM Calcutta", "PG Program in AI, IIM Calcutta", "Management program, Duke University"] },
    { label: "Certifications", items: ["AWS, Azure and Google Cloud certified", "IBM AI Associate Leader", "Certified FinOps for AI · PMP"] },
    { label: "Training clients", items: ["DuPont", "Ericsson", "Coromandel International", "Sigmoid", "AstraZeneca", "IBM", "Kyndryl"] }
  ]
};

const emmanuel: PreviewTrainer = {
  // Source: public LinkedIn profile linkedin.com/in/emmanuel-mingle (Dec 2026). Photo: AWS Builder Center (@mingleemma).
  id: "emmanuel-mingle",
  name: "Emmanuel Mingle",
  tag: "Tech Educator",
  title: "Cloud Consultant / AWS Authorized Instructor (Freelance)",
  photo: "/images/trainers/emmanuel-mingle.webp",
  photoAlt: "Emmanuel Mingle",
  lines: ["Lead Trainer, Ghana Code Club"],
  linkedin: "https://www.linkedin.com/in/emmanuel-mingle",
  logoRows: [
    {
      label: "Authorized instructor",
      logos: [{ name: "AWS", src: "/logos/companies/aws.svg" }]
    }
  ],
  groups: [
    { label: "Background", items: ["Cloud Consultant / Champion, AWS Authorized Instructor, freelance (Jan 2023 to present)", "Lead Trainer, Ghana Code Club (Jan 2019 to present)", "Former Software Developer and DevOps roles; Teaching Operations (Trainer) at Azubi Africa"] },
    { label: "Certifications", items: ["AWS Certified Solutions Architect – Associate", "Aviatrix Certified Engineer – Multi-Cloud Network Associate", "NSE 3 Network Security Associate (Fortinet)"] }
  ]
};

const yvonne: PreviewTrainer = {
  // Sources: Neueda instructor page (neueda.com/about-us/instructors/yvonne-gamble/), Financial Edge Training, LinkedIn (yvonne-gamble-6963a196).
  id: "yvonne-gamble",
  name: "Yvonne Gamble",
  tag: "Senior Technical Instructor",
  title: "Senior Technical Instructor, Neueda",
  photo: "/images/trainers/yvonne-gamble.webp",
  photoAlt: "Yvonne Gamble",
  lines: ["20+ years in digital skills training, mentoring and consultancy. Specialises in Data Analysis & Visualisation: Excel, Power BI and Tableau."],
  linkedin: "https://www.linkedin.com/in/yvonne-gamble-6963a196",
  logoRows: [
    {
      label: "Instructor & worked with",
      logos: [
        { name: "Neueda", src: "/logos/companies/neueda.svg" },
        { name: "Microsoft", src: "/logos/companies/microsoft.svg" }
      ]
    }
  ],
  groups: [
    { label: "Background", items: ["Senior Technical Instructor, Neueda (Apr 2022 to present)", "Virtual and in-person training on global graduate, early careers and enterprise learning programmes", "Instructor for Financial Edge Training (Data Visualisation & Power BI); has taught Microsoft Power BI to incoming Microsoft employees"] },
    { label: "Certifications", items: ["Microsoft Certified: Power BI Data Analyst Associate", "Tableau Desktop Specialist", "Microsoft Office Specialist (MOS) Excel"] }
  ]
};

const existingLogoRows: Record<string, LogoRow[]> = {
  "deepesh-kumar-mishra": [
    {
      label: "Worked with",
      logos: [
        { name: "Yahoo", src: "/logos/companies/yahoo.svg" },
        { name: "EY", src: "/logos/companies/ey.svg" },
        { name: "Deloitte", src: "/logos/companies/deloitte.svg" },
        { name: "Adobe", src: "/logos/companies/adobe.svg" },
        { name: "HSBC", src: "/logos/companies/hsbc.svg" }
      ]
    }
  ],
  "eshank-agarwal": [
    {
      label: "Trained & mentored teams at",
      logos: [
        { name: "EY", src: "/logos/companies/ey.svg" },
        { name: "Deloitte", src: "/logos/companies/deloitte.svg" },
        { name: "IBM", src: "/logos/companies/ibm.svg" },
        { name: "Oracle", src: "/logos/companies/oracle.svg" }
      ]
    }
  ]
};

const order = ["deepesh-kumar-mishra", "eshank-agarwal", "anshu-pandey"] as const;
const existing = visibleFdeAdTrainers();

/** All 6 trainers for /home-preview: Deepesh, Eshank, Anshu (reused verbatim from /fde-ai-engineer) plus Anil, Emmanuel and Yvonne. */
export const previewTrainers: PreviewTrainer[] = [
  ...order
    .map((id) => existing.find((t) => t.id === id))
    .filter((t): t is FdeAdTrainer => Boolean(t))
    .map((t) => ({ ...t, logoRows: existingLogoRows[t.id] })),
  anil,
  emmanuel,
  yvonne
];
