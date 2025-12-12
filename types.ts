export interface Experience {
  role: string;
  company: string;
  duration: string;
  details: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface UserProfile {
  name: string;
  email: string;
  isVerified: boolean;
  disabilityType?: string;
  skills: string[];
  location?: string;
  targetSalary?: string;
  preferredJobType?: string; // e.g., Full-time, Part-time, Remote
  experience?: Experience[];
  education?: Education[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  accessibilityFeatures: string[];
  matchScore: number;
}

export interface SkillRecommendation {
  skill: string;
  reason: string;
  resourceName: string; // e.g., Coursera, YouTube
  resourceType: string; // e.g., Course, Video, Article
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
}

export interface ResumeImprovement {
  section: string;
  original: string;
  enhanced: string;
  explanation: string;
}

export interface ResumeAnalysis {
  parsedProfile: ResumeData;
  score: number;
  feedback: string;
  missingKeywords: string[];
  improvements: ResumeImprovement[];
}