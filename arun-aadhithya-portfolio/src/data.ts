import { ProjectItem, ExperienceItem, CertificationItem, SkillCategory } from "./types";

export const PORTFOLIO_DATA = {
  name: "Arun Aadhithya",
  tagline: "Engineering intelligence into every line of code.",
  bio: "I enjoy building intelligent software, modern web applications, and AI-powered solutions. I love learning new technologies and creating projects that solve real-world problems.",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4VOTa2JTQTbvTIsBiFgQ9UMuA-AJXHphBc0Y8eohjQRWsiPNXLv3Ss5Uqh9vsyWyFEVFkTkXgcHlc_cIvovcmjiIoEoIi4TUfzWILQlUwOUGnck4_7uYqmAZQQUd48O13mExv_Ro10r4DCKCT7dg7deXSKPZ3iTwILUaRWdefBPcMJBGH3D2NRLFnKoAtrKBwcS_YprmfCkbZy-zJwIVlyBuC52IZqnWJ_iR_xLMZW6mAixHkoE7IV2ucYEPfcJwwY-n5u5c15Yc",
  aboutImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkBjO64sZhcSAU0zBWpxlrBKKBrGUW2iZCMlSdAkAVYoIz2IiDvI6EXSa4LqEcPvgGmBKq60pMlAVCzMewO4vPkss3O7h1ka9nXkPO0uUPBYNaZowUzJ1E3iyZrRLndy9lbvaF4_APvrkja7JFHun2tu5tIBqjCiCib0ac5GIdT7_wtgtpgXiZLYy4w9jmW8WgGSigwYbvByPAiRejZeoYBQ8DhKoUUNFS363lGFjrzwmSLqz7bO6fLX4t-mhGLdsBceR59uy28No",
  aboutText: "I am a passionate software engineer driven by a deep-rooted fascination for artificial intelligence and scalable system architecture. I believe in writing code that is not just functional, but beautifully structured and resilient. My journey in tech is fueled by an insatiable curiosity to solve complex problems and craft digital experiences that leave a lasting impact.",
  education: {
    institution: "Sethu Institute of Technology",
    degree: "Bachelor of Engineering",
    major: "Computer Science Engineering",
  },
  technicalInterests: [
    "AI",
    "Machine Learning",
    "Software Engineering",
    "Web Development",
    "Android Development",
    "Open Source",
    "Problem Solving",
  ],
  stats: {
    projects: 5,
    technologies: 10,
    certifications: 3,
    passion: 100,
  }
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "parking-system",
    title: "Parking Management System",
    description: "A comprehensive solution for vehicle entry tracking, automated billing, and detailed historical analytics, ensuring efficient space utilization.",
    tags: ["Java", "MySQL"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsjT_PDeDnt-SBEZBTOHNS5f3Ggc-QWnl__zdxEQPS0GA6d7VjHOpMTnQJCO-K5MHYeT3PosKk9T2h3N48F5-EClY_pLCSG57RbLnBKN4jmY-JDpVa_ztUa45rbheKuNL1bYmDu06MIEh-mNJZMXR2q4qUceB2vHk1oCYK6bDOVabYB7NGLIm--D4GO4FcT9bJojwWNf8LfZk5xCLndcHUai809w8cVONlUe-2820JoDPi2J3WxHjuPjhhg0x6NArB_SMTTStn-3U",
    github: "#",
    live: "#",
  },
  {
    id: "log-analyzer",
    title: "Log Analyzer App",
    description: "A robust mobile application designed for real-time log filtering, advanced search capabilities, and seamless data export for on-the-go debugging.",
    tags: ["Android Studio", "Java"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeDqgMnwxeWv5XGmBqxWmETriYG2tffMwWph9QEET9LqCT1j7lEiyeFyN4Kpj7jP9_rrdtWBB_zxflIx7h4YWJYXJaE05UzZDOI7awfTtwMqnC93xDZ3CrgCwjo3XpRcU8oQTU6h3IaL9rKrFOOx2UbIBZ-d7QyOEFKZkAknJtmoVvowlVtWl2h9N7Vbdbr_BZislqpVW7l6PupGpYseLPB_6keUjp84lFXGShVPr_ZYkzPAxZAW3fv67soT7zOw0mR8MbhBDUEdw",
    github: "#",
    live: "#",
  },
  {
    id: "placement-prediction",
    title: "Placement Prediction Engine",
    description: "An advanced predictive model utilizing deep neural networks to forecast student placement probabilities based on academic and extracurricular metrics.",
    tags: ["Python", "Machine Learning", "Neural Networks"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAotzxQ7hhTbAHo5xzCvVgsnAUWz57ORl4k2p5b20kKXEcL8pCzAPEl0KWHMmYxXs6Z_QZFnvb-UEHnUdgCfX7NdYeGua8wfgDpXW0UR2I98gzEOEcXRmFT3Ur_xeZd_MtpTm2Ei9EEkzd8Qe6vBl6bvOZ7hT-Vsxu7fskw0HUYrDj5MnsT9kbKtoUsgMjV_trgogSOjfj6P68EvtAjOAB4SJuW7fQ_1j_lLqRcNfsIgbSzn9eAuAo0ACAp4tLmBRmQrn29orULGoM",
    github: "#",
    live: "#",
  },
  {
    id: "digital-portfolio",
    title: "Interactive Digital Portfolio",
    description: "A highly polished, responsive personal showcase engineered with modern web technologies, focusing on immersive animations and exceptional user experience.",
    tags: ["React", "Tailwind CSS", "Modern UI"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXu2Zd8EbT2tvsqxSg46d7bjp604FORVKDr5mZ5KQK0KM3M1ukphxoYCLVV7w2jv--FPixon7tqExVN_f0HsBjBQz9p2W00gPph6gzbd4O8K9BzBJiCxbM7VP6_JGcUYFxbKD9kXYRy8PMj1ng4krdDNR141TqA8BoKdy-_MZYM4X9b-P66LYQiAsBYFcHOHAA0UfB98JL7wSZlhWH2yKkAR4jLljXOlWPYwRbXMe3pzF4HFVEhEM_smgECi6k4cSACgwSGyn5u3Sso",
    github: "#",
    live: "#",
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Software Engineering Intern",
    company: "TechNova Solutions",
    period: "May 2023 - Aug 2023",
    description: "Developed and maintained scalable backend services using Node.js and Express. Implemented RESTful APIs for a high-traffic e-commerce platform, reducing average response time by 15%. Collaborated with frontend teams to integrate APIs and resolve data inconsistency issues.",
    tags: ["Node.js", "Express", "MongoDB"],
    icon: "Briefcase",
  },
  {
    id: "exp-2",
    role: "Web Development Intern",
    company: "Creative Digital Agency",
    period: "Jan 2023 - Apr 2023",
    description: "Assisted in building responsive single-page applications using React. Designed and implemented UI components based on Figma mockups. Participated in daily stand-ups and sprint planning sessions in an Agile environment.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    icon: "CodeXml",
  },
  {
    id: "exp-3",
    role: "Research Assistant",
    company: "University Computer Science Lab",
    period: "Aug 2022 - Dec 2022",
    description: "Conducted literature reviews on natural language processing techniques. Assisted in preparing datasets for machine learning models and ran baseline experiments using Python and scikit-learn.",
    tags: ["Python", "Scikit-Learn", "NLP"],
    icon: "GraduationCap",
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Machine Learning",
    issuer: "NPTEL Certification",
    period: "Completed",
    description: "Completed a 12-week comprehensive course on Machine Learning foundations, supervised and unsupervised learning algorithms with distinction.",
    score: "Score: 92%",
    verifyUrl: "#",
    icon: "Award",
  },
  {
    id: "cert-2",
    title: "Generative AI Workshop",
    issuer: "Tech Innovators Forum",
    period: "Nov 2023",
    description: "Participated in a 2-day intensive workshop covering LLMs, prompt engineering, and building applications with LangChain.",
    icon: "BrainCircuit",
  },
  {
    id: "cert-3",
    title: "1st Place Hackathon",
    issuer: "National Tech Symposium",
    period: "Sep 2023",
    description: "Led a team of 4 to develop an AI-powered accessibility tool for visually impaired users within 48 hours.",
    icon: "Trophy",
  },
  {
    id: "cert-4",
    title: "Cloud Practitioner",
    issuer: "AWS Certification",
    period: "Active",
    description: "Demonstrated overall understanding of the AWS Cloud platform, covering basic cloud concepts and security.",
    verifyUrl: "#",
    icon: "Cloud",
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    id: "prog",
    title: "Programming",
    icon: "Terminal",
    skills: ["C", "C++", "Java", "Python"],
    colorClass: "text-primary hover:bg-primary/10",
  },
  {
    id: "front",
    title: "Frontend",
    icon: "Laptop",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    colorClass: "text-tertiary hover:bg-tertiary/10",
  },
  {
    id: "back",
    title: "Backend",
    icon: "Server",
    skills: ["Node.js", "Express"],
    colorClass: "text-secondary hover:bg-secondary/10",
  },
  {
    id: "db",
    title: "Database",
    icon: "Database",
    skills: ["MySQL"],
    colorClass: "text-error hover:bg-error/10",
  },
  {
    id: "ml",
    title: "Machine Learning",
    icon: "Brain",
    skills: ["TensorFlow", "Scikit-Learn", "Neural Networks"],
    colorClass: "text-primary hover:bg-primary/10",
  },
];

export const DEVELOPMENT_TOOLS = ["Git", "GitHub", "VS Code", "Android Studio"];
