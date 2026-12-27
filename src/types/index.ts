export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'Healthcare'
  | 'Telemedicine'
  | 'Testing & QA'
  | 'Education'
  | 'Institutional'
  | 'Web Platform'
  | 'Personal';

export type ProjectStatus = 'Live' | 'In Progress' | 'Completed' | 'Needs Verification';

export interface ProjectScreenshot {
  desktop?: string;
  mobile?: string;
  alt: string;
  caption: string;
  isLiveCapture?: boolean;
}

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'gateway' | 'service' | 'data' | 'external';
  description: string;
  tech?: string[];
  x: number;
  y: number;
}

export interface ProjectArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  tags: string[];
  featured: boolean;
  isOims: boolean;
  status: ProjectStatus;
  liveUrl?: string;
  repoUrl?: string;
  period?: string;
  organization?: string;
  role: string;
  summary: string;
  overview: string;
  businessProblem: string;
  objectives: string[];
  solution: string;
  responsibilities: string[];
  features: {
    title: string;
    detail: string;
    verified: boolean;
  }[];
  techStack: string[];
  challenges: string[];
  architecture?: {
    summary: string;
    nodes: ProjectArchitectureNode[];
    edges: ProjectArchitectureEdge[];
  };
  screenshots: ProjectScreenshot;
  accentColor?: string;
}

export type ExperienceKind = 'Employment' | 'Internship' | 'Training' | 'Independent';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  kind: ExperienceKind;
  period: string;
  location?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  projectsOrContributions: string[];
  learnings: string[];
}

export type SkillProficiencyStage = 'Production' | 'Project' | 'Practicing';

export interface SkillItem {
  name: string;
  stage: SkillProficiencyStage;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  details?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  status: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle: string;
  verified: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  publishedAt: string;
  category: string;
  summary: string;
  originalFile: string;
  readTime: string;
  tags: string[];
}

export interface InteractiveTool {
  id: string;
  title: string;
  description: string;
  path: string;
  tags: string[];
}
