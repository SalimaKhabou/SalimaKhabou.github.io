export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export type ProjectDomain = "cloud" | "ai" | "backend" | "data" | "fullstack";

export interface Project {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlight?: string;
  github?: string;
  demo?: string;
  domain: ProjectDomain;
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  name: string;
  provider: string;
  url?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Activity {
  role: string;
  organization: string;
  period: string;
  description: string;
  stat?: { value: string; label: string };
  tags: string[];
  photos?: string[];
}

export interface LeadershipEvent {
  name: string;
  description: string;
  stats: string[];
}