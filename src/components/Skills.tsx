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
  Network,
  Search,
  Server,
  ScrollText,
  Terminal,
  Wrench,
} from "lucide-react";
import { resumeData } from "../data";

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...resumeData.skills.map(group => group.category)];

  // Filter skills based on tab selection & search text
  const filteredSkills = resumeData.skills.map(group => {
    // If we've selected a category, only let this matching group through
    if (selectedCategory !== "All" && group.category !== selectedCategory) {
      return null;
    }
    
    // Filter skills inside the group matching search text term
    const matched = group.skills.filter(skill =>
      skill.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (matched.length === 0) return null;

    return {
      category: group.category,
      skills: matched
    };
  }).filter(Boolean) as typeof resumeData.skills;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming & Scripting":
        return <BrainCircuit className="h-5 w-5 text-[#8290A5]" />;
      case "Cloud & DevOps":
        return <Server className="h-5 w-5 text-[#8290A5]" />;
      case "Monitoring & Reliability":
        return <Activity className="h-5 w-5 text-[#8290A5]" />;
      default:
        return <Wrench className="h-5 w-5 text-[#8290A5]" />;
    }
  };

  const getSkillIcon = (name: string) => {
    switch (name) {
      case "Python": return <Code2 />;
      case "C++": return <Braces />;
      case "Docker": return <Box />;
      case "Docker Compose": return <Blocks />;
      case "Kubernetes": return <Network />;
      case "CI/CD": return <GitBranch />;
      case "Prometheus": return <Activity />;
      case "Alertmanager": return <Bell />;
      case "Grafana": return <BarChart3 />;
      case "Nginx": return <Server />;
      case "Logging": return <ScrollText />;
      case "Observability": return <Eye />;
      case "Linux": return <Terminal />;
      case "Git": return <GitBranch />;
      case "Operating Systems": return <Cpu />;
      case "Computer Networks": return <Network />;
      case "Databases": return <Database />;
      case "FastAPI Swagger": return <Braces />;
      default: return <Wrench />;
    }
  };

  return (
    <section
      id="skills"
      className="py-20 bg-[#090B0E] transition-colors duration-500 border-b border-[#20242C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Heading */}
        <div className="text-center mb-12">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-[#F2F4F7] uppercase tracking-tight">
            Technical Arsenal
          </h2>
          <div className="mt-2 h-1 w-16 bg-[#343B55] mx-auto rounded-full" />
          <p className="text-sm text-[#8290A5] mt-3 font-mono">
            Technical skills and systems experience
          </p>
        </div>

        {/* Filters and Search panel container */}
        <div className="flex flex-col md:flex-row items-center gap-4 justify-between mb-10 max-w-5xl mx-auto">
          {/* Search bar input */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8290A5]" />
            <input
              type="text"
              id="skill-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search skill (e.g. docker, c++)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#20242C] border border-[#343B55] rounded-xl text-sm font-sans text-[#F2F4F7] placeholder-[#8290A5] focus:outline-none focus:ring-1 focus:ring-[#343B55] focus:border-[#343B55]"
            />
          </div>

          {/* Filtering Chips slider */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 whitespace-nowrap">
            <Filter className="h-4 w-4 text-[#8290A5] hidden md:inline" />
            {categories.map(category => (
              <button
                key={category}
                id={`skill-filter-${category.replace(/[^a-zA-Z0-9]/g, "-")}`}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs px-3 py-2 rounded-xl font-medium transition-all cursor-pointer ${
                  selectedCategory === category
                    ? "bg-[#343B55] text-[#F2F4F7] shadow-sm"
                    : "bg-[#20242C] hover:bg-[#343B55] text-[#8290A5] border border-[#343B55]/60"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Skills Grid Output */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-10 max-w-5xl mx-auto">
          {filteredSkills.map((group) => (
            <div
              key={group.category}
              id={`skill-group-${group.category.replace(/[^a-zA-Z0-9]/g, "-")}`}
              className="bg-[#20242C] border border-[#343B55]/60 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-[#343B55]/60">
                  {getCategoryIcon(group.category)}
                  <h3 className="font-sans font-bold text-base text-[#F2F4F7]">
                    {group.category}
                  </h3>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-y-8">
                  {group.skills.map((skill, sidx) => (
                    <div
                      key={sidx}
                      id={`skill-item-${skill.name.toLowerCase()}`}
                      className="h-[132px] rounded-xl border border-[#343B55]/70 bg-[#090B0E]/50 px-3 py-3 flex flex-col items-center justify-center text-center gap-3 transition-colors hover:border-[#8290A5]/60 hover:bg-[#252A34]"
                    >
                      <div className="h-10 w-10 flex-none flex items-center justify-center text-[#8290A5] [&>svg]:h-9 [&>svg]:w-9" aria-hidden="true">
                        {getSkillIcon(skill.name)}
                      </div>
                      <span className="w-full text-sm leading-5 font-mono font-medium text-[#F2F4F7]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {filteredSkills.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center py-12 text-[#8290A5] mt-4">
              <p className="font-mono text-sm">No skills found Matching "{searchTerm}" or selected tags.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
