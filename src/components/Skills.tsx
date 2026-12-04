import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  Blocks,
  Box,
  BrainCircuit,
  Braces,
  Code2,
  Cpu,
  Database,
  Eye,
  Filter,
  GitBranch,
  Github,
  Network,
  Search,
  Server,
  ScrollText,
  Terminal,
  Wrench,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { resumeData } from "../data";

const skillIcons: Record<string, LucideIcon> = {
  Python: Code2,
  Go: Code2,
  "C++": Braces,
  "AWS EC2": Server,
  "AWS S3": Database,
  Docker: Box,
  "Docker Compose": Blocks,
  Kubernetes: Network,
  Terraform: Workflow,
  "GitHub Actions": Workflow,
  "CI/CD": GitBranch,
  Prometheus: Activity,
  Alertmanager: Bell,
  Grafana: BarChart3,
  Nginx: Server,
  Logging: ScrollText,
  Observability: Eye,
  Linux: Terminal,
  "Git & GitHub": Github,
  Git: GitBranch,
  PostgreSQL: Database,
  FastAPI: Braces,
  "REST APIs": Braces,
  "Operating Systems": Cpu,
  "Computer Networks": Network,
  Databases: Database,
  "FastAPI Swagger": Braces,
};

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...resumeData.skills.map((group) => group.category)];
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredSkills = resumeData.skills.flatMap((group) => {
    if (selectedCategory !== "All" && group.category !== selectedCategory) return [];

    const skills = group.skills.filter((skill) =>
      skill.name.toLowerCase().includes(normalizedSearch),
    );

    return skills.length ? [{ ...group, skills }] : [];
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming Languages":
      case "Programming & Scripting":
        return <BrainCircuit aria-hidden="true" />;
      case "Cloud & DevOps":
        return <Server aria-hidden="true" />;
      case "Monitoring & Observability":
      case "Monitoring & Reliability":
        return <Activity aria-hidden="true" />;
      case "Systems & Backend":
        return <Server aria-hidden="true" />;
      default:
        return <Wrench aria-hidden="true" />;
    }
  };

  return (
    <section
      id="skills"
      className="w-full min-w-0 border-b border-[#343B55]/50 bg-[#090B0E] py-16 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="font-sans text-2xl font-extrabold uppercase tracking-tight text-[#F2F4F7] sm:text-3xl">
            Technical Arsenal
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#343B55]" />
          <p className="mt-3 font-mono text-sm text-[#8290A5]">
            Filter skills by name or category
          </p>
        </div>

        <div className="mx-auto mb-8 flex max-w-5xl flex-col items-stretch justify-between gap-3 sm:mb-10 md:flex-row md:items-center md:gap-5">
          <div className="relative w-full md:max-w-xs">
            <Search
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8290A5]"
            />
            <input
              type="search"
              id="skill-search-input"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search skills..."
              aria-label="Search skills"
              className="w-full rounded-xl border border-[#343B55]/70 bg-[#20242C] py-2.5 pl-10 pr-4 font-sans text-sm text-[#F2F4F7] placeholder:text-[#8290A5] focus:border-[#8290A5] focus:outline-none focus:ring-1 focus:ring-[#8290A5]/50"
            />
          </div>

          <div className="flex w-full items-center gap-1.5 overflow-x-auto pb-1 md:w-auto md:pb-0">
            <Filter aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-[#8290A5] md:block" />
            {categories.map((category) => (
              <button
                key={category}
                id={`skill-filter-${category.replace(/[^a-zA-Z0-9]/g, "-")}`}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-lg border px-3 py-2 font-sans text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8290A5] ${
                  selectedCategory === category
                    ? "border-[#343B55] bg-[#343B55] text-[#F2F4F7]"
                    : "border-[#343B55]/60 bg-[#20242C] text-[#8290A5] hover:border-[#8290A5]/70 hover:text-[#F2F4F7]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-5 sm:gap-6">
          {filteredSkills.map((group) => (
            <article
              key={group.category}
              id={`skill-group-${group.category.replace(/[^a-zA-Z0-9]/g, "-")}`}
              className="min-w-0 rounded-2xl border border-[#343B55]/55 bg-[#20242C] p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-2.5 border-b border-[#343B55]/60 pb-3">
                <span className="flex h-5 w-5 items-center justify-center text-[#8290A5] [&>svg]:h-5 [&>svg]:w-5">
                  {getCategoryIcon(group.category)}
                </span>
                <h3 className="font-sans text-base font-bold text-[#F2F4F7]">
                  {group.category}
                </h3>
              </div>

              <ul className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 lg:gap-4">
                {group.skills.map((skill) => {
                  const SkillIcon = skillIcons[skill.name] ?? Code2;

                  return (
                    <li
                      key={skill.name}
                      id={`skill-item-${skill.name.toLowerCase()}`}
                      className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-[#343B55]/55 bg-[#090B0E]/60 px-2.5 py-3 text-center transition-colors duration-150 hover:border-[#8290A5]/60 hover:bg-[#090B0E]"
                    >
                      <SkillIcon
                        aria-hidden="true"
                        className="h-8 w-8 shrink-0 text-[#8290A5]"
                        strokeWidth={1.8}
                      />
                      <span className="w-full text-balance font-mono text-xs font-medium leading-5 text-[#F2F4F7] sm:text-sm">
                        {skill.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}

          {filteredSkills.length === 0 && (
            <p className="col-span-full py-10 text-center font-mono text-sm text-[#8290A5]">
              No skills found for “{searchTerm}”.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
