export interface ProfileData {
  name: string;
  title: string;
  typingRoles: string[];
  introduction: string;
  careerObjective: string;
  coreMessage: string;
  portraitImage: string;
  resumeUrl: string;
  resumeFilename: string;
  domain: string;
  githubUsername: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface EducationItem {
  institution: string;
  degree: string;
  academicYear: string;
  gpa: string;
  status: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
  level?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  items: SkillItem[];
}

export interface ProjectItem {
  name: string;
  repoName: string;
  description: string;
  repository: string;
  featured: boolean;
  image: string;
  technologies: string[];
}

export interface AchievementItem {
  event: string;
  project: string;
  award: string;
  category: string;
  summary: string;
  date?: string;
  image?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}
