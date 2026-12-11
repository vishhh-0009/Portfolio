export interface Project {
  name: string;
  type: string;
  category: "web" | "ml";
  tagline: string;
  description: string;
  stack: string[];
  live?: string;
  github?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface EducationItem {
  level: string;
  institution: string;
  score: string;
  period?: string;
  note?: string;
}
