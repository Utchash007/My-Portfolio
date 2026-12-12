export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  href?: string;
}

export interface SkillCategory {
  label: string;
  items: Skill[];
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  description: string;
  grade?: string;
}
