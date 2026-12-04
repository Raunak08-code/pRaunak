import React, { useState } from "react";
import {
  Activity,
  Bell,
  Blocks,
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  Eye,
  Filter,
  Gauge,
  GitBranch,
  Network,
  Search,
  Server,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { resumeData } from "../data";

const skillIcons: Record<string, LucideIcon> = {
  Python: Code2,
  "C++": Code2,
  Docker: Box,
  "Docker Compose": Blocks,
  Kubernetes: Network,
  "CI/CD": GitBranch,
  Prometheus: Activity,
  Alertmanager: Bell,
  Grafana: Gauge,
  Nginx: Server,
  Logging: Terminal,
  Observability: Eye,
  Linux: Terminal,
  Git: GitBranch,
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

  return (
    <section id="skills" className="skills-column min-w-0 w-full">
      <p className="edu-skill-kicker">Tools &amp; technologies</p>
      <h2>SKILLS</h2>

      <div className="mb-5 flex min-w-0 flex-col gap-3 sm:mb-6">
        <div className="relative w-full sm:max-w-xs">
          <Search
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
          />
          <input
            type="search"
            id="skill-search-input"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search skills..."
            aria-label="Search skills"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30"
          />
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2" aria-label="Filter skills by category">
          <Filter aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-[#64748B] sm:block" />
          {categories.map((category) => (
            <button
              key={category}
              id={`skill-filter-${category.replace(/[^a-zA-Z0-9]/g, "-")}`}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg border px-3 py-1.5 font-sans text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                selectedCategory === category
                  ? "border-[#2563EB] bg-[#2563EB] text-white"
                  : "border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/50 hover:text-[#2563EB]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4">
        {filteredSkills.map((group) => (
          <article
            key={group.category}
            id={`skill-group-${group.category.replace(/[^a-zA-Z0-9]/g, "-")}`}
            className="grid min-w-0 grid-cols-1 items-start gap-y-3 rounded-2xl bg-[#F3F5F9] px-5 py-5 sm:grid-cols-[30%_minmax(0,1fr)] sm:gap-x-6 sm:px-6"
          >
            <h3 className="pt-0.5 font-sans text-sm font-semibold leading-5 text-[#1E293B] sm:text-[15px]">
              {group.category}
            </h3>

            <ul className="flex min-w-0 flex-wrap gap-x-6 gap-y-3">
              {group.skills.map((skill) => {
                const SkillIcon = skillIcons[skill.name] ?? Code2;

                return (
                  <li
                    key={skill.name}
                    id={`skill-item-${skill.name.toLowerCase()}`}
                    className="inline-flex max-w-full items-center gap-2 text-sm font-medium leading-5 text-[#475569]"
                  >
                    <SkillIcon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      strokeWidth={1.8}
                    />
                    <span>{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}

        {filteredSkills.length === 0 && (
          <p className="py-6 text-center font-sans text-sm text-[#64748B]">
            No skills match “{searchTerm}”.
          </p>
        )}
      </div>
    </section>
  );
}
