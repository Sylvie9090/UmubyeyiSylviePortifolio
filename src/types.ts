/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FactItem {
  label: string;
  value: string;
}

export interface AboutMe {
  bio: string;
  portrait: string;
  facts: FactItem[];
  resumeUrl: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100 percentage
}

export interface SkillGroup {
  id: string;
  category: string;
  items: SkillItem[];
}

export interface ProjectLinks {
  live?: string;
  github?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  links: ProjectLinks;
  features: string[];
  techDetails: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon key
  pricing: string;
  features: string[];
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  duration: string;
  gpa?: string;
  achievements?: string[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  dribbble?: string;
  instagram?: string;
  whatsapp?: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  location: string;
  socials: SocialLinks;
}

export interface HeroData {
  name: string;
  roles: string[];
  tagline: string;
  ctaText: string;
  secondaryCtaText: string;
}

export interface PortfolioData {
  accentColor: string; // 'violet' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'indigo' | 'orange'
  themeMode: 'light' | 'dark' | 'glass';
  hero: HeroData;
  about: AboutMe;
  experience: Experience[];
  skills: SkillGroup[];
  projects: Project[];
  services: Service[];
  education: Education[];
  contact: ContactDetails;
}
