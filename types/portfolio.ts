export interface Metric {
  value: string;
  label: string;
  detail: string;
  beforeAfter?: string;
}

export interface RoleEntry {
  title: string;
  type: string;
  period: string;
  summary: string;
  highlights: {
    lead: string;
    detail: string;
    metric?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  overallPeriod: string;
  location?: string;
  stack: string[];
  roles: RoleEntry[];
}

export interface ArchitectureStep {
  id: string;
  label: string;
  sublabel: string;
  note?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  year?: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  domainLabel?: string;
  previewModules?: {
    label: string;
    meta: string;
  }[];
  highlights: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  problem: string;
  architecture: {
    overview: string;
    steps: ArchitectureStep[];
    decisions: {
      title: string;
      description: string;
    }[];
  };
  outcomes: string[];
}

export interface SkillGroup {
  category: string;
  index: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}

