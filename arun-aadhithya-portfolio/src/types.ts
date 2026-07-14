export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
  live: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  icon: string; // lucide icon name
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
  score?: string;
  verifyUrl?: string;
  icon: string; // lucide icon name
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string; // lucide icon name
  skills: string[];
  colorClass: string;
}
