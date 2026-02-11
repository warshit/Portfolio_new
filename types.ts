export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string; // YouTube video URL
  lightThemeImage?: string; // Image for light theme (alternative to video)
  darkThemeImage?: string; // Image for dark theme (alternative to video)
  
  // Case Study Details
  role: string;
  timeline: string;
  
  // Problem & Solution
  targetUser: string;
  problemStatement: string;
  whyImportant: string;
  solutionOverview: string;
  
  // Features & Implementation
  features: string[];
  technicalImplementation: string;
  architectureDetails: string;
  
  // Challenges & Role
  challenges: string[];
  tradeoffs: string;
  yourResponsibilities: string[];
  
  // Outcome
  outcome: string;
  learnings: string[];
  futureImprovements?: string[];
  
  // Optional images
  images?: string[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}