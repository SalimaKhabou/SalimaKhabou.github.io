export interface ExperienceDetail {
  label: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
  stack: string[];
  details?: ExperienceDetail[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlight?: string;
  github?: string;
  demo?: string;
  domain: "ai" | "web" | "data";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  name: string;
  provider: string;
  year: string;
  url?: string;
}

export interface LeadershipEvent {
  name: string;
  description: string;
  stats: string[];
}
