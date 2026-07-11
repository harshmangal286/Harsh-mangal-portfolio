/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  category: 'AI/ML' | 'Full-Stack' | 'Cloud' | 'DevTools' | 'Enterprise';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  logoText: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Volunteer';
  stipend?: string;
  recommendationUrl?: string;
  location: string;
  achievements: string[];
  skillsGained: string[];
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 to 100
  }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: 'AWS' | 'Google Cloud' | 'IBM' | 'Hack2Skill' | 'SQL' | 'Other';
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  iconName: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Competition' | 'Leadership' | 'Hackathon' | 'Community';
  organization: string;
  description: string;
  date: string;
  highlightText?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  avatarUrl: string;
  relation: string; // "Employer", "Mentor", "Peer"
}

export interface TechLogos {
  name: string;
  iconName: string;
  category: 'language' | 'frontend' | 'backend' | 'cloud' | 'tool' | 'ai';
}
