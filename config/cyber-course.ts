/**
 * Cybersecurity with AI: premium Career OS page content (30 Nov 2026).
 * Program facts from the cybersecurity course PDF Deepesh shared on 30 Nov 2026 (45+ hours, 25+ labs, 6 projects,
 * 11 modules, tools, career services). That PDF's third-party stats, ratings, salary/market figures and testimonials
 * are NOT used. The AI security track is the existing 8-week curriculum in config/intl-course-data/cybersecurity.ts.
 * Rules: no fees here (fees stay in the Fees & enrolment block), no placement %, salary or hire counts, no country naming.
 */

export const cyberFacts = [
  { k: "8 weeks", v: "Live, mentor-led" },
  { k: "45+ hours", v: "Live training" },
  { k: "25+ labs", v: "Hands-on practice" },
  { k: "6 projects", v: "Real-time, live" }
];

export const cyberOs = [
  { tag: "Learn", title: "Live, mentor-led", body: "45+ hours of live training and 25+ hands-on labs." },
  { tag: "Build", title: "Six real-time projects", body: "From Kali Linux and OpenVAS to Wazuh and Wireshark." },
  { tag: "Prove", title: "Certificate + capstone", body: "Present your AI security capstone and earn your certificate." },
  { tag: "Launch", title: "Career support", body: "Resume, LinkedIn, mock interviews and CareerOS." }
];

/** PDF "Course Curriculum" (11 modules). Topic lists shortened; hands-on items kept. */
export const cyberModules = [
  { n: 1, title: "Introduction to Cyber Security", topics: ["Security fundamentals, CIA triad and Zero Trust", "Security architecture, policies, governance and auditing", "Ethical hacking, attack surface and types of attacks", "Malware, phishing and social engineering", "Network and web attacks: DoS/DDoS, MitM, SQLi, XSS", "Firewalls, VPN, penetration testing, MITRE ATT&CK and the Cyber Kill Chain"] },
  { n: 2, title: "Linux", topics: ["The Metasploit framework: architecture and workflow", "Linux distros and the file system hierarchy", "Essential commands and permissions (chmod, chown)", "sudo and root privileges"] },
  { n: 3, title: "Cryptography", topics: ["Ciphers, symmetric and asymmetric cryptography", "Hashing, digital signatures and PKI", "Attacks on cryptosystems, hardening and monitoring"], handsOn: ["Generating and identifying hashes", "Signing a file with digital signatures"] },
  { n: 4, title: "Computer Networks & Security", topics: ["Network architecture, OSI and TCP/IP", "Network scanning and enumeration"], handsOn: ["Network routes, DNS and reverse lookup", "Path tracing, network analysis and scanning"] },
  { n: 5, title: "Application and Web Security", topics: ["Web server and web application architecture", "Web server and application attacks", "Countermeasures and patch management"], handsOn: ["Capturing a session ID with Burp Suite", "Local File Inclusion on bWAPP"] },
  { n: 6, title: "Identity and Access Management (IAM)", topics: ["Authentication and authorization principles", "Provisioning users and multifactor authentication", "Password protection and identity theft"], handsOn: ["Adding and granting permissions to users in Linux", "Identifying phishing websites"] },
  { n: 7, title: "Vulnerability Analysis & System Hacking", topics: ["Types of vulnerability analysis, including cloud and zero-day", "System hacking: password cracking and privilege escalation", "Vulnerability management lifecycle, tools, scoring and reports", "Bug bounty programs and securing IT assets"], handsOn: ["Scan and find vulnerabilities with tools", "Hacking labs"] },
  { n: 8, title: "Sniffing and SQL Hijacking", topics: ["Malware components and propagation", "Sniffing concepts and attacks", "SQL injection types and methodologies"], handsOn: ["Create a trojan with msfvenom", "Sniff network packets with Wireshark", "Bypass authentication using SQL injection"] },
  { n: 9, title: "DoS/DDoS Attack and Hijacking", topics: ["DoS/DDoS attack vectors and detection", "Application- and network-level session hijacking", "IDS, firewalls, honeypots and evading IDS"], handsOn: ["DoS attack using the LOIC tool", "Cross-site scripting and cookie stealing demo"] },
  { n: 10, title: "Email and Social Engineering", topics: ["Recognizing phishing emails, attachments and links", "Email encryption basics", "Defending against social engineering"], handsOn: ["Analysis of a phishing mail", "Demonstrate a social engineering attack"] },
  { n: 11, title: "Threat Detection and Response", topics: ["Threat intelligence sources and threat hunting", "SIEM tools, logs, correlation and custom rules", "Incident detection, response planning and digital forensics basics"], handsOn: ["Demonstrate a SIEM tool"] }
];

/** PDF "Live Projects" (6). */
export const cyberProjects = [
  { title: "Password Cracking Challenge", body: "Step into the shoes of a cybersecurity detective and learn password cracking, a skill essential for protecting against unauthorized access." },
  { title: "Hacking with Kali Linux", body: "Explore the tactics real attackers use in an ethical-hacking lab, and learn how to defend networks and systems against them." },
  { title: "Vulnerability Assessment with OpenVAS", body: "Uncover hidden vulnerabilities in networks and systems, then assess, analyze and fortify against potential threats." },
  { title: "Endpoint Analysis with Velociraptor", body: "Use a forensics toolkit to investigate security incidents on endpoints and trace what happened." },
  { title: "Real-time Security Monitoring with Wazuh", body: "Monitor, detect and respond to security events in real time across networks, systems and data." },
  { title: "Network Traffic Analysis with Wireshark", body: "Dissect network traffic, discover anomalies and decode what is happening on the wire." }
];

/** PDF "Tools We Learn" + tools named in the projects and hands-on labs. */
export const cyberTools = ["Nessus", "Wireshark", "OpenVAS", "Nikto", "Nmap", "Maltego", "Shodan", "SQL", "VirtualBox", "Linux", "Qualys", "Kali Linux", "Metasploit", "Burp Suite", "Wazuh", "Velociraptor"];

/** PDF "Who can apply" (4). */
export const cyberWho = [
  { title: "Freshers", body: "Who want to get into IT and security jobs." },
  { title: "Professionals", body: "Who want to learn hands-on security skills." },
  { title: "Managers", body: "Who want technical security skills." },
  { title: "Career switchers", body: "Moving into IT from a non-IT background." }
];

/** Career services (8): PDF "Our Career Services", same set as the Claude page. No "100% job assistance" claim. */
export const cyberServices = [
  { title: "Personalized career counseling", body: "Guidance that aligns your career with your strengths and goals." },
  { title: "Small-cohort learning", body: "More mentor attention and stronger peer practice." },
  { title: "Hands-on labs", body: "25+ labs that turn concepts into practical skill." },
  { title: "Job-search support", body: "Help with targeting, applying and following up." },
  { title: "Study materials and recordings", body: "Notes, lab guides and class recordings for review." },
  { title: "Certificate of completion", body: "Recognition of your skills and your capstone project." },
  { title: "Professional resume building", body: "A resume that showcases your security skills and projects." },
  { title: "LinkedIn optimization", body: "A stronger headline, about section and project posts." }
];

/** PDF "Package Offering" (6 cards, 3 points each). Third-party counts (e.g. "300+ organizations") left out. */
export const cyberServiceDetail = [
  { title: "Online live training", points: ["45+ hours of live training by industry professionals", "25+ hands-on labs on cybersecurity tools", "Study materials, notes and recordings"] },
  { title: "Real-time live projects", points: ["Practice and build 6 real-time live projects", "Exposure to real working environments", "Project write-ups for your portfolio"] },
  { title: "Certification", points: ["Datamarcos certificate of completion", "Present your capstone to your mentor", "Stronger professional credibility"] },
  { title: "LinkedIn and resume", points: ["Resume preparation with expert review", "LinkedIn headline, about and project posts", "Keywords that match security roles"] },
  { title: "Mock interviews", points: ["Interview preparation with professionals", "Technical and scenario questions", "Constructive feedback on your performance"] },
  { title: "Profile and job search", points: ["Help targeting relevant roles", "Application tracker and outreach templates", "Bridging the gap to your target job"] }
];

export const cyberEnroll = [
  "Apply online at datamarcos.com, or book a call.",
  "A short conversation with admissions about your goals, background and preferred batch time.",
  "Receive your offer, cohort dates and onboarding. Start your cybersecurity career journey."
];
