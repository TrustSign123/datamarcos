/**
 * Applied Agentic AI with Claude (No-Code): US/UK course, Nov 2026.
 * Source of truth: Deepesh's 15-page "Applied Agentic AI Certification Program" brochure (29 Nov 2026).
 * Career OS framing = Datamarcos's learn → build → prove → launch system, incl. CareerOS (career.datamarcos.com).
 * Rules: no fees, no start date (brochure: confirm cohort dates with admissions), no placement %, salary or hire counts.
 */
export const claudeFacts = [
  { k: "8 weeks", v: "Live, mentor-led" },
  { k: "40 hours", v: "Live training" },
  { k: "5 builds", v: "For your portfolio" },
  { k: "US & UK", v: "Time-zone friendly" }
];

export const claudeOs = [
  { tag: "Learn", title: "Live, mentor-led", body: "40 hours live with a practicing solution architect." },
  { tag: "Build", title: "Five real builds", body: "Every module ends with a portfolio deliverable." },
  { tag: "Prove", title: "Certificate + capstone", body: "Present your capstone and earn your certificate." },
  { tag: "Launch", title: "Career support", body: "Resume, CV, LinkedIn, mock interviews and CareerOS." }
];

export const claudeWeeks = [
  { week: 1, title: "AI Foundations for Work", build: "AI use-case map for your role" },
  { week: 2, title: "Agentic AI and Generative AI", build: "Agent design canvas" },
  { week: 3, title: "Claude Essentials", build: "A Claude workspace for your role" },
  { week: 4, title: "Prompting and Context Design", build: "Prompt library (10+ templates)" },
  { week: 5, title: "Content and Communication System", build: "Working content workflow" },
  { week: 6, title: "Smart Office Assistant and Automation", build: "Office assistant + automated workflow" },
  { week: 7, title: "Research and Knowledge Assistant", build: "Research assistant with source checks" },
  { week: 8, title: "Capstone: End-to-End Agentic System", build: "Capstone project and portfolio" }
];

export const claudeSupport = [
  { title: "Resume and CV", body: "US resume and UK CV formats for AI-enabled roles." },
  { title: "LinkedIn", body: "Headline, about section and project posts." },
  { title: "Mock interviews", body: "Behavioral and AI scenario practice with feedback." },
  { title: "Job-search toolkit", body: "Role targeting, tracker and outreach templates." }
];

export const claudeFaqs = [
  { q: "Do I need to know how to code?", a: "No. You build with Claude and no-code tools. Technical depth is optional." },
  { q: "When are the live classes?", a: "Live online, with evening and weekend options for US and UK time zones. Admissions will confirm upcoming cohort dates." },
  { q: "Will I get a certificate?", a: "Yes. You earn a Datamarcos certificate of completion after 40 hours of live training and your capstone project." },
  { q: "Do you guarantee a job?", a: "No. Placement support, not a job guarantee. We help with your resume or CV, LinkedIn, mock interviews and job search; outcomes depend on your effort, experience and the market." }
];

/* ---- v2 (29 Nov 2026): sections Deepesh asked to bring back from his brochure. Text quoted from the brochure. ---- */

/** Brochure p.8 + p.10. "1,000+ training sessions" approved by Deepesh (29 Nov 2026). */
export const claudeStats = [
  { k: "25,000+", v: "Professionals trained" },
  { k: "200+", v: "Organizations served" },
  { k: "10+", v: "Countries" },
  { k: "18+", v: "Years of experience" },
  { k: "1,000+", v: "Training sessions delivered" }
];

/** Brochure p.8 "Teams our mentor has trained" (same list as site.founder.workedWith). Grayscale on the page. */
export const claudeLogos = [
  { name: "Deloitte", src: "/images/claude-course/logos/deloitte.svg", w: 150, h: 34 },
  { name: "EY", src: "/images/claude-course/logos/ey.svg", w: 46, h: 46 },
  { name: "Adobe", src: "/images/claude-course/logos/adobe.svg", w: 130, h: 34 },
  { name: "Yahoo", src: "/images/claude-course/logos/yahoo.svg", w: 120, h: 32 },
  { name: "HSBC", src: "/images/claude-course/logos/hsbc.svg", w: 130, h: 34 },
  { name: "Boeing", src: "/images/claude-course/logos/boeing.svg", w: 140, h: 30 },
  { name: "Reliance", src: "/images/claude-course/logos/reliance.png", w: 120, h: 35 },
  { name: "Micro Focus", src: "/images/claude-course/logos/microfocus.svg", w: 110, h: 34 }
];

/** Brochure p.13, quoted exactly. */
export const claudeWritten = [
  { name: "Kumar Gaurav", role: "Senior Azure Data Engineer @ PwC", quote: "His deep understanding of the subject, combined with a clear and engaging teaching style, made complex concepts easy to grasp, even for those new to the field." },
  { name: "Ansh Ranjan", role: "Data Engineer Trainee @ Hexaware", quote: "As a complete beginner, I was confused where to start. Learning under Deepesh Sir has been a great opportunity. All my doubts were dispelled and I was able to hone my skills with hands-on activities and projects." },
  { name: "Gourav Thadhani", role: "Data Science and AI @ ZS Associates", quote: "Many thanks for the great Databricks training at ZS! Let us stay connected." },
  { name: "Databricks cohort participant", role: "Anonymous feedback", quote: "The program was well-structured, engaging and highly practical. The hands-on exercises helped deepen my understanding and build real confidence for the exam." }
];

/** Brochure p.10 "Our Career Services" (8). */
export const claudeServices = [
  { title: "Personalized career counseling", body: "A plan aligned with your strengths and target roles." },
  { title: "Small-cohort learning", body: "More mentor attention and stronger peer practice." },
  { title: "Hands-on labs and builds", body: "Practical experience that reinforces every concept." },
  { title: "Job-search support", body: "Help with targeting, applying and following up." },
  { title: "Study materials and templates", body: "Prompt libraries, workflow templates and notes to keep." },
  { title: "Certificate of completion", body: "Recognition of your skills and your capstone project." },
  { title: "Resume and CV building", body: "US resume and UK CV formats for AI-enabled roles." },
  { title: "LinkedIn optimization", body: "A stronger headline, about section and projects." }
];

/** Brochure p.12 "Our Career Services in Detail" (6 cards, 3 points each). */
export const claudeServiceDetail = [
  { title: "Live online training", points: ["40 hours of live, mentor-led sessions", "Hands-on labs and weekly quizzes", "Study materials, templates and notes"] },
  { title: "Real builds and portfolio", points: ["Build 5 real AI workflows and agents", "A portfolio you can show employers", "Confidence for interview discussions"] },
  { title: "Certification", points: ["Datamarcos certificate of completion", "Present your capstone to your mentor", "Stronger professional credibility"] },
  { title: "Resume, CV and LinkedIn", points: ["US resume and UK CV formats", "LinkedIn headline, about and project posts", "Keywords that match AI-enabled roles"] },
  { title: "Job-search toolkit", points: ["Role targeting for US and UK markets", "Application tracker and outreach templates", "Referral and networking playbook"] },
  { title: "Mock interviews", points: ["Preparation by working professionals", "Behavioral and AI scenario questions", "Constructive feedback"] }
];

/** Brochure p.11 "How to enroll". */
export const claudeEnroll = [
  "Apply online at datamarcos.com, or book a call.",
  "A short conversation with admissions about your goals, background and preferred time zone.",
  "Receive your offer, cohort dates and onboarding. Start your AI career journey."
];

/** Brochure p.14. */
export const claudeAbout = "Datamarcos is a global technology learning and workforce upskilling partner. We train individuals and enterprise teams in AI, data and cloud, with a focus on real projects, real tools and real career outcomes.";
export const claudeMission = "To make practical AI skills accessible to every motivated professional, and to turn learning into careers.";
