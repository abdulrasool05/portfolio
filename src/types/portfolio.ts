export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export interface EducationData {
  school: string;
  degree: string;
  period: string;
  expectedGraduation: string;
  location: string;
  logoLightPath: string;
  logoDarkPath: string;
  cgpa: string;
  honors: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  headline: string;
  subheadline: string;
  about: string[];
  location: string;
  email: string;
  portraitPath: string;
  socials: SocialLink[];
  education: EducationData;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  logoPath: string;
  logoFit?: 'icon' | 'wordmark';
  accentColor: string;
  url?: string;
  highlights?: string[];
  techStack?: string[];
}

export type ProjectCategory = 'Full-Stack' | 'Database' | 'ML / Data';
export type ProjectVisualType = 'hiking' | 'hotel' | 'fpl' | 'transit';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  summary: string;
  techStack: string[];
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  liveUrl?: string;
  featured?: boolean;
  visualType: ProjectVisualType;
}

export interface SkillCategory {
  id: 'languages' | 'frameworks' | 'tools';
  label: string;
  items: string[];
}
