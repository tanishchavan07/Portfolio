export const PROFILE = {
  name: "Tanish Santosh Chavan",
  role: "Full Stack Developer",
  location: "Navi Mumbai, Maharashtra, India",
  email: "tanishchavan06@gmail.com",
  phone: "+91 9137770667",
  github: "https://github.com/tanishchavan07",
  linkedin: "https://linkedin.com/in/tanish-chavan",
  coordinates: "19.033° N · 73.029° E",
};

export const NAV_ITEMS = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "My Tech Stack", id: "skills" },
  { label: "Contact", id: "contact" },
];

export const CONTENT = {
  hero: {
    kicker: "FULL-STACK DEVELOPER",
    availability: "AVAILABLE FOR OPPORTUNITIES",
    summary: "Computer Science undergraduate specializing in full-stack development, creating secure, responsive applications with modern interfaces and scalable backend systems.",
    projectAction: "View Projects",
    resumeAction: "Resume",
  },
  about: {
    eyebrow: "01 — ABOUT",
    titleLead: "About",
    titleAccent: "me.",
    subtitle: "Computer Science undergraduate interested in full-stack development.",
    intro: "I’m a Computer Science undergraduate based in Navi Mumbai, Maharashtra, India, interested in full-stack development, backend systems, databases, AI-powered applications, and solving real-world problems.",
    detail: "I enjoy turning practical ideas into complete applications—from responsive product interfaces and REST APIs to database-driven workflows.",
    focus: "Backend & API Development",
    focusDetail: "Secure, scalable services",
  },
  experience: {
    eyebrow: "02 — EXPERIENCE",
    titleLead: "Professional",
    titleAccent: "experience.",
    subtitle: "Internship experience in application development, APIs, and databases.",
  },
  skills: {
    eyebrow: "03 — MY TECH STACK",
    titleLead: "My Tech",
    titleAccent: "Stack",
    subtitle: "Technologies used across my projects and experience.",
  },
  projects: {
    eyebrow: "04 — PROJECTS",
    titleLead: "Selected",
    titleAccent: "projects.",
    subtitle: "A selection of full-stack, mobile, and systems projects.",
    liveButton: "Live Demo",
    codeButton: "Code",
    detailsButton: "View details",
    closeDetails: "Close project details",
    previewUnavailable: "Preview unavailable",
  },
  contact: {
    eyebrow: "05 — CONTACT",
    titleLead: "Let’s work",
    titleAccent: "together.",
    subtitle: "Open to internship and full-time opportunities.",
    emailLabel: "Email",
    sendEmail: "Send Email",
    copyEmail: "Copy",
    copied: "Copied!",
    copyFailed: "Copy unavailable — select the email address.",
    linkedinLabel: "LinkedIn",
    linkedinAction: "Connect",
    githubLabel: "GitHub",
    githubAction: "View Profile",
    resumeButton: "Download Resume",
  },
  footer: {
    status: "ALL SYSTEMS OPERATIONAL",
    timeLabel: "LOCAL TIME · INDIA",
    backToTop: "Back to top",
  },
};

export const EXPERIENCE = [
  {
    role: "Software Development Intern",
    company: "INFINITECHIND LLP",
    period: "Internship",
    points: [
      "Developed a live CRM application using Next.js and PostgreSQL.",
      "Built responsive user interfaces.",
      "Worked on backend functionality and API integrations.",
      "Performed database operations, debugging and performance improvements.",
    ],
    tech: ["Next.js", "PostgreSQL", "REST APIs"],
  },
  {
    role: "Software Developer Intern",
    company: "Garunacdx Software Solutions LLP",
    period: "Internship",
    points: [
      "Developed a project tracking portal using Next.js App Router and Supabase.",
      "Designed database schemas and CRUD operations.",
      "Implemented project, task and milestone management.",
      "Developed role-based admin and client dashboards.",
      "Implemented Supabase authentication.",
    ],
    tech: ["Next.js", "Supabase", "React.js", "PostgreSQL"],
  },
];

export const PROJECTS = [
  {
    title: "Git Score",
    subtitle: "GitHub Analyzer & Developer Scoring",
    previewType: "iframe",
    live: "https://git-score-sandy.vercel.app",
    github: "https://github.com/tanishchavan07/Git-Score",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "GitHub API", "Google Gemini AI", "JWT"],
    features: [
      "Developer productivity scoring from 0–100",
      "GitHub REST API integration",
      "AI-generated insights and role classification",
      "JWT and bcrypt authentication",
      "Saved profiles and personal/global leaderboards",
    ],
  },
  {
    title: "Clinic Management",
    subtitle: "Full-Stack Healthcare System",
    previewType: "iframe",
    live: "https://clinic-one-rosy.vercel.app",
    github: null,
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    features: [
      "Role-based access for patients, doctors, schedulers and receptionists",
      "Appointment management lifecycle",
      "Medical report and PDF generation",
      "Dynamic billing and payment tracking",
      "REST APIs and responsive dashboards",
    ],
  },
  {
    title: "EasyTrack",
    subtitle: "AI-Enhanced Project Management",
    previewType: "link",
    live: "https://project-manager-3dwdbbo26-tanishchavan06-3441s-projects.vercel.app/",
    github: "https://github.com/tanishchavan07/project_manager",
    tech: ["Flutter", "Dart", "MongoDB", "Google Gemini AI", "REST APIs", "JWT"],
    features: [
      "Project, task, milestone and comment management",
      "Dart Shelf REST APIs",
      "JWT authentication and access control",
      "Team collaboration and shared workflows",
      "AI-powered project assistant",
    ],
  },
];

export const SKILLS = {
  Languages: { items: ["JavaScript", "Python", "Java", "Dart"] },
  Frontend: { items: ["React.js", "Next.js", "Flutter", "HTML", "CSS", "Tailwind CSS"] },
  Backend: { items: ["Node.js", "Express.js", "Java Servlets", "JSP", "REST APIs"] },
  Databases: { items: ["MongoDB", "MySQL", "PostgreSQL", "Supabase"] },
  Tools: { items: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"] },
};

export const SKILL_ICONS = {
  JavaScript: "javascript",
  Python: "python",
  Java: "openjdk",
  Dart: "dart",
  "React.js": "react",
  "Next.js": "nextjs",
  Flutter: "flutter",
  HTML: "html5",
  CSS: "css3",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodejs",
  "Express.js": "express",
  "Java Servlets": "openjdk",
  JSP: "openjdk",
  "REST APIs": "openapi",
  MongoDB: "mongodb",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  Git: "git",
  GitHub: "github",
  Postman: "postman",
  "VS Code": "vscodium",
  Vercel: "vercel",
  Render: "render",
};

export const EDUCATION = [
  {
    degree: "BSc Computer Science",
    place: "Pillai College of Art, Commerce and Science, Panvel",
    year: "2024–2027",
    score: "CGPA: 9.63/10",
    badge: "Semester 5",
  },
  {
    degree: "HSC Science",
    place: "Citizen Education Society, Uran",
    year: "2023–2024",
    score: "82.83%",
    badge: "Science",
  },
];
