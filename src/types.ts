/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavSection {
  id: string;
  label: string;
  badge?: string;
}

export interface PersonalInfo {
  name: string;
  tagline: string;
  role: string;
  degree: string;
  university: string;
  academicDuration: string;
  currentSemester: string;
  location: string;
  currentLeadership: string;
  previousLeadership: string;
  internship: string;
  internshipDuration: string;
  awsRecognition: string;
  majorInitiative: string;
  majorEventLeadership: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  introSummary: string;
}

export interface CoreDimension {
  id: string;
  title: string;
  subtitle: string;
  focusAreas: string[];
  summary: string;
}

export interface OperatingPrinciple {
  id: string;
  number: string;
  title: string;
  summary: string;
  inPractice: string;
}

export interface LeadershipExperience {
  id: string;
  title: string;
  role: string;
  organization: string;
  period: string;
  typeBadge: 'Institutional Leadership' | 'Applied AI Internship' | 'Campus Ambassador' | 'University Initiative';
  summary: string;
  responsibilities: string[];
  scaleAndContext: string;
  keyTakeaway: string;
  tagline?: string;
}

export interface MuAnantCaseStudy {
  title: string;
  tagline: string;
  period: string;
  scope: string;
  teamsCount: number;
  projectsCount: number;
  hackathonDurationHours: number;
  problemContext: string;
  objectives: string[];
  planningAndExecution: string;
  teamCoordination: string;
  operationalChallenges: string;
  participantManagement: string;
  finalOutcomes: string[];
  lessonsLearned: string[];
}

export interface ClarifuseCaseStudy {
  title: string;
  tagline: string;
  category: string;
  originContext: string;
  problemStatement: string;
  explorationJourney: string;
  keyAreasExplored: {
    area: string;
    description: string;
  }[];
  lessonsLearned: string[];
  currentStatus: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  stage: 'Completed Project' | 'Working Prototype' | 'Client Work Contribution' | 'Technical Experiment';
  category: 'AI / Document Processing' | 'Computer Vision' | 'AI / Financial Insights' | 'Backend Systems' | 'Real-Time Networking';
  technologies: string[];
  technicalFocus: string;
  architectureDescription: string;
  individualContribution: string;
  challengesAndTradeoffs: string;
  lessonsLearned: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  designationOrType: string;
  organization: string;
  description: string;
  category: 'Academics' | 'Leadership' | 'Internship' | 'Engineering';
}

export interface NowArea {
  title: string;
  category: 'AI Engineering' | 'Product Thinking' | 'Leadership & Initiatives' | 'Engineering Fundamentals';
  description: string;
}
