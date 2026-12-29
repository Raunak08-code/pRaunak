export interface EducationItem {
  degree: string;
  institution: string;
  score: string;
  year: string;
}

export interface SkillGroup {
  category: string;
  skills: {
    name: string;
  }[];
}
export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  github?: string;
  live?: string;
  docker?: string;
  report?: string;
  status?: string;
  description: string[];
  tags: string[];
}

export interface LearningModule {
  title: string;
  description: string;
  link: string;
  completed: boolean;
}

export interface LearningPath {
  id: "devops" | "cloud";
  title: string;
  shortTitle: string;
  url: string;
  summary: string;
  level?: string;
  duration?: string;
  modules: LearningModule[];
}

export interface LearningProgress {
  platform: string;
  username: string;
  level: string;
  paths: LearningPath[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date?: string;
  readTime: string;
  tags: string[];
}

export interface ResumeData {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  dockerHub?: string;
  instagram?: string;
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  learningProgress: LearningProgress;
  certificationsList: string[];
  extraActivities: string[];
}
