export const profile = {
  name: "Bhavesh Gharat",
  role: "Cybersecurity Engineer & Full-Stack Developer",
  tagline:
    "I build web applications, deploy them on hardened Linux servers, and clean up when attackers get in. Team lead at Kumarinfotech.",
  email: "13jagadish10@gmail.com",
  phone: "+91 97632 60629",
  location: "Shahapur, Mumbai, Maharashtra, India",
  github: "https://github.com/bhavesh-gharat-kit",
  linkedin: "https://www.linkedin.com/in/13jagadish10/",
  credly: "https://www.credly.com/users/bhavesh-gharat",
  company: "https://kumarinfotech.com",
};

export const stats = [
  { value: "~2 yrs", label: "Professional experience" },
  { value: "10+", label: "VPS servers set up & managed" },
  { value: "5", label: "Compromised servers recovered, zero data loss" },
  { value: "4", label: "People led (2 devs, 2 interns)" },
];

export const experience = [
  {
    title: "Full Stack Developer & Team Lead",
    org: "Kumarinfotech",
    period: "May 2025 – Present",
    points: [
      "Lead 2 developers and 2 interns: plan work, review code and mentor on secure coding.",
      "Deliver client projects end to end in Next.js, React, Node.js and PHP, from build to deployment.",
      "Set up and manage 10+ plain Ubuntu VPS servers and deploy multi-stack apps on them (Next.js, MERN, PHP, Python).",
      "Harden every server with UFW, key-only SSH, fail2ban, Nginx and SSL.",
      "Handled the React2Shell (CVE-2025-55182) ransomware incident on 5 production servers: refused the ransom, rebuilt and restored with zero data loss. See the case study below.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    org: "Kumarinfotech",
    period: "Jan – Apr 2025",
    points: ["Built and shipped web features in Next.js, React and PHP. Moved into a full-time role after the internship."],
  },
  {
    title: "B.Sc. Information Technology",
    org: "Mumbai University (JSSP's ACS College, Khardi)",
    period: "2022 – 2025",
    points: ["CGPA 8.8"],
  },
];

export const caseStudy = {
  title: "React2Shell (CVE-2025-55182): ransomware on 5 servers, no ransom paid, zero data loss",
  facts: [
    { k: "Attack", v: "React2Shell exploit (CVE-2025-55182)" },
    { k: "Payload", v: "XMrig cryptominer and data encryption" },
    { k: "Demand", v: "0.0040 BTC ransom, not paid" },
    { k: "Impact", v: "5 production Ubuntu VPS servers" },
    { k: "Recovery", v: "5 days, zero data loss" },
  ],
  steps: [
    { h: "1. Downtime", p: "Live client projects started going down. Instead of waiting, I started the investigation myself." },
    { h: "2. Investigation", p: "I went through the running processes, installed services, logs and files on the affected servers. That showed the data had been encrypted, the projects had been taken down, and an XMrig cryptominer had been installed." },
    { h: "3. Ransom demand", p: "The attackers demanded 0.0040 BTC. I did not pay anything. The plan was always to take the servers back and rebuild." },
    { h: "4. Take control, reset, restore", p: "I took control of each VPS, reset it and brought the services back. Application code came from GitHub and databases came from backups, so no data was lost." },
    { h: "5. Harden", p: "Every rebuilt server got a stronger baseline: SSH allows public-key authentication only, plus UFW firewall rules, fail2ban, and Nginx with SSL." },
  ],
  lessons: [
    "Backups and Git are what make refusing a ransom possible: code came from GitHub and databases from backups, so there was nothing to pay for.",
    "Do not trust a compromised server. Reset it and rebuild instead of trying to clean it.",
    "Key-only SSH, a firewall and fail2ban should be the baseline on every new server, not an afterthought.",
    "Patch or mitigate framework CVEs quickly. Internet-facing apps are scanned within hours.",
  ],
};

export type Project = {
  name: string;
  desc: string;
  tags: string[];
  cat: "Security" | "Full-Stack" | "Tools" | "IoT" | "Websites";
  live?: string;
  repo?: string;
  note?: string;
  featured?: boolean;
  slug?: string;
  badge?: string;
};

export const projects: Project[] = [
  { name: "Security Log Triage Agent", slug: "security-log-triage-agent", badge: "In development", desc: "A LangGraph agent that runs on a Linux server as a systemd service, checks the auth log, syslog and running processes, emails alerts, warns when CPU or RAM passes 90%, and sends weekly or monthly summaries.", tags: ["Python", "LangGraph", "OpenAI"], cat: "Security", note: "Personal project", featured: true },
  { name: "InviteFlow", slug: "inviteflow", desc: "Bulk email campaigns and event invitations: contact import, a throttled send queue, click tracking, RSVP with capacity limits, follow-ups and bounce handling.", tags: ["Next.js", "TypeScript", "MySQL"], cat: "Full-Stack", note: "Personal project", featured: true },
  { name: "Society Management System", slug: "society-management", desc: "Member portal and admin panel for a co-operative premises society: maintenance billing, online payments, fines, accounts and 13 reports.", tags: ["PHP", "MySQL", "Razorpay"], cat: "Full-Stack", note: "Production app", featured: true },
  { name: "Billing & Ledger System", slug: "billing-ledger", desc: "Sales and purchase billing with customer and supplier ledgers, outstanding reports and WhatsApp bill sharing.", tags: ["PHP", "MySQL", "Tailwind"], cat: "Full-Stack", note: "Client project", featured: true },
  { name: "BGV Software", slug: "bgv-software", desc: "End-to-end system for a background verification agency.", tags: ["Next.js", "TypeScript"], cat: "Full-Stack", live: "https://bgv-software.vercel.app", note: "Client project", featured: true },
  { name: "OptiSMV", slug: "optismv", desc: "Garment production tracking, planning and management software.", tags: ["Next.js", "TypeScript"], cat: "Full-Stack", note: "Client project (private)", featured: true },
  { name: "Razorpay Recover", desc: "AI-assisted revenue recovery agent. Detects at-risk payments, finds the cause and runs a bounded, auditable recovery flow using real Razorpay Payment Links.", tags: ["TypeScript", "Razorpay", "AI"], cat: "Security", repo: "https://github.com/bhavesh-gharat-kit/razorpay-recover", note: "Razorpay AI Buildathon", featured: true },
  { name: "KaalSiddhant", desc: "Vedic astrology portal: Panchang, Kundali, Guna Milan, Dasha and Dosha analysis, with a 3D solar-system view.", tags: ["Next.js", "Docker", "Compute service"], cat: "Full-Stack", live: "https://kaalsiddhant.com", featured: true },
  { name: "CalcVerseHub", desc: "Online calculator and utility platform.", tags: ["Next.js", "TypeScript"], cat: "Full-Stack", live: "https://calcversehub.com", note: "Client project", featured: true },
  { name: "Bank Fraud Detector", slug: "bank-fraud-detector", desc: "Flask and SQLite fraud detection app: flags fraudulent transactions, freezes accounts and sends fraud complaints to an admin review queue.", tags: ["Python", "Flask", "SQLite"], cat: "Security", note: "Client project" },
  { name: "Password Manager", desc: "Lightweight, privacy-first password manager.", tags: ["React", "TypeScript"], cat: "Security", live: "https://projects.itcirclesolutions.com/password-manager" },
  { name: "Referral-based E-commerce", slug: "referral-ecommerce", desc: "Wearnearn, Richway Online Shopping and My Brahmand: referral-based e-commerce platforms.", tags: ["Next.js", "Node.js", "MongoDB"], cat: "Full-Stack", note: "Client projects (private)" },
  { name: "WebP Converter", desc: "Image to WebP converter that runs entirely in the browser: no uploads, works offline. Single, batch and folder conversion.", tags: ["Next.js", "TypeScript"], cat: "Tools", live: "https://projects.itcirclesolutions.com/webp-converter/" },
  { name: "Code Editor", desc: "Browser-based HTML, CSS and JS playground with live sandboxed preview and CodeMirror editors.", tags: ["React", "Vite", "TypeScript"], cat: "Tools", live: "https://projects.itcirclesolutions.com/code-editor" },
  { name: "Typing Test", desc: "Typing speed and accuracy practice with real-time metrics.", tags: ["JavaScript", "Tailwind"], cat: "Tools", live: "https://projects.itcirclesolutions.com/typeflow" },
  { name: "Turbo Convert", desc: "Online conversion platform with multiple utility tools.", tags: ["HTML", "CSS", "JavaScript"], cat: "Tools", live: "https://13jagadish10.github.io/turbo-convert/" },
  { name: "Health Monitoring System", desc: "IoT real-time health monitoring with ESP32, a pulse sensor and a DS18B20 temperature sensor.", tags: ["ESP32", "IoT"], cat: "IoT", live: "https://projects.itcirclesolutions.com/health-monitoring-system/" },
  { name: "Air Quality Monitoring", desc: "ESP32 environmental monitoring of air quality, temperature and gas levels.", tags: ["ESP32", "IoT"], cat: "IoT", live: "https://projects.itcirclesolutions.com/air-quality-monitoring/" },
  { name: "Smart Home Automation", desc: "IoT-powered smart home simulation with voice and manual device control.", tags: ["IoT", "JavaScript"], cat: "IoT", live: "https://projects.itcirclesolutions.com/smart-home-automation" },
  { name: "Sheryians Tech Academy", desc: "Educational platform with course showcase and enquiry system.", tags: ["Next.js", "Tailwind"], cat: "Websites", live: "https://re-round-1-sheryians.vercel.app/" },
  { name: "Kawasaki (redesign)", desc: "Premium motorcycle showcase site.", tags: ["Next.js", "Tailwind"], cat: "Websites", live: "https://re-round-2-kawasaki.vercel.app/" },
];

export const skills = [
  { group: "Security", items: ["Incident response", "Malware removal", "Linux hardening", "UFW", "SSH key auth", "fail2ban", "SSL/TLS", "OWASP Top 10", "Nmap", "Wireshark", "Burp Suite (basic)"] },
  { group: "Servers & DevOps", items: ["Ubuntu VPS", "Nginx", "Docker", "Git & GitHub", "Vercel", "Bash"] },
  { group: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Backend & Data", items: ["Node.js", "Express", "PHP", "Python", "Flask", "Prisma", "MongoDB", "MySQL", "SQLite"] },
  { group: "AI / LLM", items: ["LangChain", "LangGraph", "Pydantic", "Structured outputs", "Chatbots with memory", "Streaming"] },
];

export type Badge = { name: string; issuer: string; date: string; url: string; img: string; skills: string[] };

export const badges: Badge[] = [
  { name: "Google Cybersecurity Professional Certificate V2", issuer: "Google / Coursera", date: "May 2025", url: "https://www.credly.com/badges/5207b2d8-78a1-47be-8985-ff891f6e1ad6", img: "https://images.credly.com/images/0bf0f2da-a699-4c82-82e2-56dcf1f2e1c7/image.png", skills: ["SIEM tools", "Linux", "NIST CSF", "Vulnerability assessment", "Threat analysis", "Python", "SQL"] },
  { name: "Git and GitHub Essentials", issuer: "Coursera", date: "Feb 2026", url: "https://www.credly.com/badges/eee54060-303e-4fbe-9166-769e0c5bb67a", img: "https://images.credly.com/images/9a0255eb-a47d-4f3a-9611-243bfe3eb9e4/image.png", skills: ["Git", "GitHub", "Pull requests", "Version control"] },
  { name: "Front-end Development with React V2", issuer: "Coursera", date: "Feb 2026", url: "https://www.credly.com/badges/9e8d27ae-63ad-4e43-9589-550420d901ca", img: "https://images.credly.com/images/e747147a-9300-4795-8b38-704a133bed88/Coursera_20Front_20end_20Development_20with_20React_20V2.png", skills: ["React", "Hooks", "Redux", "Vite"] },
  { name: "Introduction to Cloud Computing", issuer: "IBM / Coursera", date: "Feb 2026", url: "https://www.credly.com/badges/342cd3c1-133b-41fe-9815-952f6841425f", img: "https://images.credly.com/images/a9d0fe89-a11c-4266-8940-9eca7762b294/image.png", skills: ["Cloud native", "IaaS/PaaS/SaaS", "Containers", "DevOps"] },
  { name: "Developing Applications with SQL, Databases, and Django", issuer: "IBM / Coursera", date: "Feb 2026", url: "https://www.credly.com/badges/a2e73612-8ceb-452d-807c-d0cd84277df0", img: "https://images.credly.com/images/99ac9d76-89ad-42d9-abad-0b3167c4c566/image.png", skills: ["Django", "SQL", "ORM", "Python"] },
  { name: "Python for Data Science and AI", issuer: "IBM / Coursera", date: "Feb 2026", url: "https://www.credly.com/badges/58422ef5-ea8d-4b8b-8b65-7fe9fe1f70f6", img: "https://images.credly.com/images/40bee502-a5b3-4365-90e7-57eed5067594/image.png", skills: ["Python", "Matplotlib", "Bokeh"] },
  { name: "Introduction to HTML, CSS, & JavaScript", issuer: "IBM / Coursera", date: "Jul 2025", url: "https://www.credly.com/badges/eee16556-1a51-4861-a663-3ee3b2824ec3", img: "https://images.credly.com/images/09490195-093b-4c9f-9f31-bdc434e66a23/Coursera_20Introduction_20to_20HTML_20CSS_20and_20JavaScript.png", skills: ["HTML5", "CSS", "JavaScript", "React"] },
  { name: "Software Engineering Essentials", issuer: "IBM / Coursera", date: "Jun 2025", url: "https://www.credly.com/badges/725ab1a6-6b30-4a28-a58f-52bfc6b28b73", img: "https://images.credly.com/images/1b67aaf9-670d-4c92-8d51-7ac1190f0a42/image.png", skills: ["SDLC", "Software architecture", "Dev tools"] },
];

export const googleCourses = [
  ["Foundations of Cybersecurity", "gcc-foundation-of-cybersecurity"],
  ["Play It Safe: Manage Security Risks", "gcc-manage-security-risks"],
  ["Connect and Protect: Networks and Network Security", "gcc-networks-network-security"],
  ["Tools of the Trade: Linux and SQL", "gcc-linux-and-sql"],
  ["Assets, Threats, and Vulnerabilities", "gcc-assets-threads-vulnerabilities"],
  ["Sound the Alarm: Detection and Response", "gcc-sound-the-alarm"],
  ["Automate Cybersecurity Tasks with Python", "gcc-automate-cybersecurity-tasks-with-python"],
  ["Put It to Work: Prepare for Cybersecurity Jobs", "gcc-prepare-for-cybersecurity-jobs"],
].map(([name, f]) => ({ name, img: `/certs/${f}.webp` }));

export const certs = [
  { name: "Generic Online Training in Cyber Security", issuer: "Ministry of Electronics & IT (Govt. of India)", img: "/certs/meity-cyber-generic-online-training.webp" },
  { name: "Skilling Course on Cybersecurity", issuer: "NSDC / Tech Mahindra Foundation", img: "/certs/nsdc-cybersecurity.webp" },
  { name: "Web Design & Development", issuer: "NSDC / Skill India Digital Hub", img: "/certs/nsdc-web-development.webp" },
];
