import { resumeData } from "../data";
import type { ProjectItem } from "../types";

const PROJECT_RETURN_SCROLL_KEY = "portfolio-project-return-scroll";

export const PORTFOLIO_SECTIONS = [
  { id: "about", label: "About", paper: true },
  { id: "projects", label: "Work", paper: false },
  { id: "education", label: "Edu-Skill", paper: false },
  { id: "blogs", label: "Blog", paper: true },
  { id: "contact", label: "Contact", paper: true },
] as const;

export type SectionPage = (typeof PORTFOLIO_SECTIONS)[number]["id"];

export function getProjectSourceLinks(project: ProjectItem) {
  return {
    github: project.github ?? resumeData.github,
    docker: project.docker ?? resumeData.dockerHub,
  };
}

export type ReturnPosition = {
  destination: "resume" | `project/${string}`;
  scrollY: number;
  entry: number;
};

export function rememberProjectScroll(position: ReturnPosition) {
  try {
    sessionStorage.setItem(PROJECT_RETURN_SCROLL_KEY, JSON.stringify(position));
  } catch {
    // History also holds the return position.
  }
}

export function getReturnScroll(position: ReturnPosition) {
  if (position.destination === "resume") return position.scrollY;

  try {
    const stored = JSON.parse(sessionStorage.getItem(PROJECT_RETURN_SCROLL_KEY) ?? "null");
    if (stored?.entry === position.entry && Number.isFinite(stored.scrollY)) return stored.scrollY;
  } catch {
    // History also holds the return position.
  }
  return position.scrollY;
}

