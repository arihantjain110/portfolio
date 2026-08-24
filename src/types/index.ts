export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone?: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  tagline: string;
  location: string;
  yearsExperience: number;
  summary: string;
  philosophy: string[];
  values: CoreValue[];
  social: SocialLinks;
  availability: {
    status: "available" | "limited" | "unavailable";
    message: string;
  };
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  domain: string;
  period: string;
  cover: string;
  technologies: string[];
  problem: string;
  solution: string;
  architecture: string;
  responsibilities: string[];
  performance: ProjectMetric[];
  challenges: string[];
  links: {
    github?: string;
    live?: string;
    caseStudySlug?: string;
  };
  featured: boolean;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  domain: string;
  cover: string;
  screenshot: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: {
    live: string;
    github?: string;
  };
}

export interface CaseStudySection {
  heading: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  projectSlug: string;
  title: string;
  subtitle: string;
  cover: string;
  businessProblem: string;
  technicalChallenges: string[];
  architecture: {
    overview: string;
    layers: { name: string; description: string }[];
  };
  codeStructure: string[];
  performanceOptimization: string[];
  testingStrategy: string[];
  deployment: string[];
  lessonsLearned: string[];
}

export interface AIShowcaseItem {
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface ArchitectureLayer {
  label: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  sample?: boolean;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  topics: string[];
  readingTime?: string;
  cover?: string;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
}

export interface GithubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  updated_at: string;
}
