// =============================================================
//  SITE CONTENT — edit everything here in one place.
//
//  TODO for Aditya:
//   • Confirm your LinkedIn URL (search "TODO-LINKEDIN").
//   • Drop a real photo at /public/avatar.jpg to replace the monogram
//     (see components/About.tsx).
// =============================================================

export const profile = {
  name: "Aditya Nishad",
  firstName: "Aditya",
  initials: "AN",
  // Drop a photo at /public/avatar.jpg and set this to "/avatar.jpg" to use it.
  photo: "",
  role: "Full-Stack & AI/ML Developer",
  location: "Greater Noida, India",
  email: "adityanishad112@gmail.com",
  phone: "+91 7275014094",
  availability: "Open to internships & collaborations",
  // Short bio used in the About section (first person).
  bio: "I'm a Computer Science undergraduate (B.Tech, class of 2027) who loves taking an idea all the way to a live, working product. I build and deploy full-stack web apps and AI/ML-powered tools with Python, Flask, FastAPI, SQL and JavaScript — and I've already shipped two applications running in production. I care about clean, reliable software and I'm always learning the next thing.",
  // One-liner shown under the hero heading.
  heroSub:
    "Hi, I'm Aditya Nishad — a Computer Science undergrad who designs, builds and ships full-stack, AI-powered products end to end.",
};

export const socials = {
  github: "https://github.com/adityanishad112",
  // TODO-LINKEDIN: confirm / replace with your real LinkedIn URL.
  linkedin: "https://www.linkedin.com/in/adityanishad112",
  email: "mailto:adityanishad112@gmail.com",
  resume: "/resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  title: string;
  type: string;
  year: string;
  featured: boolean;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  // Visual accent for the card header gradient.
  accent: string;
  iconKey: string;
  repoUrl?: string;
  liveUrl?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    title: "TechMart",
    type: "Full-Stack Web App · Live in production",
    year: "2026",
    featured: true,
    tagline: "Computer Sales & Service Management System",
    description:
      "A complete full-stack platform for managing retail sales, inventory and computer repair services — deployed live on Render.",
    highlights: [
      "Secure, role-based authentication (Admin & Staff) across products, inventory, suppliers, customers and multi-item sales with printable invoices.",
      "Repair & service job tracking plus an interactive dashboard with sales, purchase, inventory, profit and best-selling reports.",
      "Automatic low-stock alerts to keep inventory healthy.",
    ],
    tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "Bootstrap 5", "JavaScript"],
    accent: "from-violet-500/30 to-fuchsia-500/20",
    iconKey: "store",
    repoUrl: "https://github.com/adityanishad112/TechMart-Computer-Sales-Service-Sales-",
    liveUrl: "https://techmart-sales-service.onrender.com",
  },
  {
    title: "Manshik-Santulan-Score",
    type: "AI/ML Web App · Live in production",
    year: "2026",
    featured: true,
    tagline: "Student Mental Health Score Predictor",
    description:
      "A machine-learning web app that predicts a continuous mental-health score (3–10) from a student's social-media usage, study hours, sleep, activity and stress — trained on a 5,000-record dataset.",
    highlights: [
      "FastAPI backend (Uvicorn, Pydantic) serving a Scikit-learn regression model serialized with Joblib, with Pandas preprocessing.",
      "JavaScript frontend calling the live prediction API, deployed independently on Render.",
      "Interactive Swagger documentation for testing the prediction endpoint.",
    ],
    tech: ["FastAPI", "Scikit-learn", "Pandas", "Joblib", "Uvicorn", "JavaScript"],
    accent: "from-cyan-500/30 to-emerald-500/20",
    iconKey: "brain",
    repoUrl: "https://github.com/adityanishad112/Manshik-Santulan-Score",
    liveUrl: "https://manshik-santulan-score-1.onrender.com",
  },
  {
    title: "CampusCare",
    type: "Full-Stack Web App · CSE Capstone",
    year: "2026",
    featured: true,
    tagline: "AI-Based Campus Complaint Management System",
    description:
      "A campus issue reporting and resolution platform that replaces manual registers with transparent workflows, automated triage and machine-learning-powered complaint categorization.",
    highlights: [
      "Student, staff and admin workflows with role-based access, complaint tracking and resolution timelines.",
      "FastAPI backend with TF-IDF and logistic regression for complaint categorization, plus priority assessment and duplicate detection.",
      "PostgreSQL and SQLite support with a React and TypeScript frontend.",
    ],
    tech: ["FastAPI", "React", "TypeScript", "Scikit-learn", "PostgreSQL", "SQLite"],
    accent: "from-indigo-500/30 to-violet-500/20",
    iconKey: "chat",
    repoUrl: "https://github.com/adityanishad112/CampusCare",
    liveUrl: "https://campuscare-frontend-4exv.onrender.com",
  },
  {
    title: "DigitalUdhar",
    type: "Full-Stack Web App · Live Demo",
    year: "2026",
    featured: true,
    tagline: "Digital credit ledger for local shops",
    description:
      "A multilingual platform that digitizes shopkeeper-customer credit with QR-based requests, merchant approval, an append-only transaction ledger and payment receipts.",
    highlights: [
      "Customers request credit by scanning a merchant QR code; merchants approve and track balances.",
      "Append-only ledger with verified payment webhooks, idempotency and cash repayment recording.",
      "Role-based access for customers, merchants, staff and admins, with English, Hindi and Hinglish UI.",
    ],
    tech: ["TypeScript", "Node.js", "Express", "React", "Drizzle ORM", "PGlite"],
    accent: "from-amber-500/30 to-orange-500/20",
    iconKey: "store",
    repoUrl: "https://github.com/adityanishad112/DigitalUdhar",
    liveUrl: "https://digital-udhar-ek0s.onrender.com",
  },
  {
    title: "SecureWipe",
    type: "Mobile App · Smart India Hackathon 2025",
    year: "Jan 2025",
    featured: false,
    tagline: "Secure, permanent data erasure",
    description:
      "A mobile application implementing advanced data-erasure algorithms for permanent deletion of smartphone data — preventing recovery after device disposal or resale.",
    highlights: [
      "Erasure workflow aligned with secure device-reuse and e-waste best practices.",
      "Selected among submissions for Smart India Hackathon 2025.",
    ],
    tech: ["Mobile", "Data-Erasure Algorithms", "Security"],
    accent: "from-rose-500/30 to-orange-500/20",
    iconKey: "shield",
    note: "SIH 2025",
  },
  {
    title: "Rescrafted",
    type: "Web Platform",
    year: "2024",
    featured: false,
    tagline: "Online scrap selling & recycling",
    description:
      "A web platform that connects households with scrap dealers for efficient buying and selling of recyclable materials — built and maintained independently over 20 months.",
    highlights: [
      "Improved accessibility to recycling services and promoted sustainable waste management.",
      "Full front-to-back build with HTML, CSS and JavaScript.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    accent: "from-emerald-500/30 to-teal-500/20",
    iconKey: "recycle",
  },
  {
    title: "StudentSetu",
    type: "Mobile App",
    year: "2025",
    featured: false,
    tagline: "Student–Mentor communication",
    description:
      "A mobile app that facilitates structured communication between students and mentors — streamlining scheduling and follow-up on mentorship interactions.",
    highlights: [
      "Designed the mentorship communication flow end to end.",
      "Focused on structured scheduling and reliable follow-ups.",
    ],
    tech: ["Mobile", "UX Design"],
    accent: "from-sky-500/30 to-indigo-500/20",
    iconKey: "chat",
  },
];

export type SkillGroup = { title: string; items: { name: string; key: string }[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", key: "python" },
      { name: "Java", key: "java" },
      { name: "C / C++", key: "cpp" },
      { name: "JavaScript", key: "javascript" },
      { name: "SQL", key: "sql" },
    ],
  },
  {
    title: "Web & Frontend",
    items: [
      { name: "HTML5", key: "html5" },
      { name: "CSS3", key: "css3" },
      { name: "Bootstrap 5", key: "bootstrap" },
      { name: "REST APIs", key: "api" },
    ],
  },
  {
    title: "Backend & Frameworks",
    items: [
      { name: "Flask", key: "flask" },
      { name: "FastAPI", key: "fastapi" },
      { name: "SQLAlchemy", key: "sqlalchemy" },
      { name: "SQLite", key: "sqlite" },
    ],
  },
  {
    title: "AI / ML & Tools",
    items: [
      { name: "Scikit-learn", key: "sklearn" },
      { name: "Pandas", key: "pandas" },
      { name: "Git & GitHub", key: "github" },
      { name: "Render", key: "render" },
      { name: "VS Code", key: "vscode" },
    ],
  },
];

// Phrases for the scrolling marquee band.
export const marqueePhrases = [
  "Full-Stack Developer",
  "AI / ML Enthusiast",
  "Problem Solver",
  "Flask & FastAPI",
  "Ships to Production",
  "CS Undergrad",
  "REST API Builder",
  "Code & Chai",
];

export type EduItem = {
  degree: string;
  school: string;
  place: string;
  period: string;
  detail?: string;
};

export const education: EduItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "Greater Noida Institute of Technology",
    place: "Greater Noida, India",
    period: "Aug 2023 – May 2027",
    detail: "Focus on full-stack development, AI/ML and data structures & algorithms.",
  },
  {
    degree: "Senior Secondary (Class XII)",
    school: "Savitri Public School",
    place: "Gorakhpur, India",
    period: "2022",
  },
  {
    degree: "Secondary (Class X)",
    school: "Savitri Public School",
    place: "Gorakhpur, India",
    period: "2020",
  },
];

export type Achievement = {
  title: string;
  meta: string;
  description: string;
  iconKey: string;
};

export const achievements: Achievement[] = [
  {
    title: "Smart India Hackathon 2025",
    meta: "National-level · Selected participant",
    description:
      "Selected among submissions for SIH 2025 — India's flagship government innovation competition — with SecureWipe, a secure data-erasure mobile app.",
    iconKey: "trophy",
  },
  {
    title: "2 Apps Live in Production",
    meta: "Designed, built & deployed solo",
    description:
      "Independently took two full-stack applications — one a business management platform, one ML-powered — from database/model design all the way to live cloud hosting on Render.",
    iconKey: "rocket",
  },
  {
    title: "5 End-to-End Projects Shipped",
    meta: "Across web & mobile",
    description:
      "Delivered complete, working products spanning full-stack web, AI/ML and mobile — owning each one from concept to a usable result.",
    iconKey: "layers",
  },
  {
    title: "Strong Foundations",
    meta: "DSA · Problem solving · Teamwork",
    description:
      "A solid base in data structures & algorithms and problem solving, plus proven communication, adaptability and time-management in team settings.",
    iconKey: "spark",
  },
];

export const whatIDo = [
  {
    title: "Full-Stack Web Development",
    description:
      "End-to-end apps with responsive UIs, secure auth and relational databases — from schema to deployment.",
    iconKey: "code",
  },
  {
    title: "AI / Machine Learning",
    description:
      "Scikit-learn regression pipelines and Pandas preprocessing, served through clean, documented APIs.",
    iconKey: "brain",
  },
  {
    title: "Backend & APIs",
    description:
      "Flask & FastAPI services with SQLAlchemy, role-based access and REST endpoints ready for production.",
    iconKey: "server",
  },
];
