import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, ExternalLink, Trophy } from "lucide-react";

type LearnModule = {
  title: string;
  description: string;
  link: string;
};

type LearningPath = {
  id: "devops" | "cloud";
  title: string;
  url: string;
  summary: string;
  modules: LearnModule[];
};

// Keep the paths and their official Microsoft Learn module links together here.
const learningPaths: LearningPath[] = [
  {
    id: "devops",
    title: "DevOps foundations: The core principles and practices",
    url: "https://learn.microsoft.com/en-gb/training/paths/devops-foundations-core-principles-practices/",
    summary: "Explore collaboration, agility, CI/CD, automation, and operational excellence across the application lifecycle.",
    modules: [
      { title: "Discover DevOps", description: "Explore the DevOps approach, culture, goals, benefits, and application lifecycle.", link: "https://learn.microsoft.com/en-us/training/modules/discover-devops/" },
      { title: "Plan with DevOps", description: "Plan software development with agile practices and GitHub Projects.", link: "https://learn.microsoft.com/en-us/training/modules/plan-with-devops/" },
      { title: "Develop with DevOps", description: "Use Git and GitHub, continuous integration, shift-left testing, and security.", link: "https://learn.microsoft.com/en-us/training/modules/develop-with-devops/" },
      { title: "Deliver with DevOps", description: "Build CI/CD workflows with GitHub Actions and infrastructure as code.", link: "https://learn.microsoft.com/en-us/training/modules/deliver-with-devops/" },
      { title: "Operate with DevOps", description: "Learn operational excellence, observability, monitoring, SRE, and platform engineering.", link: "https://learn.microsoft.com/en-us/training/modules/operate-with-devops/" },
    ],
  },
  {
    id: "cloud",
    title: "Introduction to Cloud Infrastructure: Describe cloud concepts",
    url: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
    summary: "Build a foundation in cloud computing, the benefits of cloud services, and common cloud service types.",
    modules: [
      { title: "Describe cloud computing", description: "Understand cloud computing, shared responsibility, deployment models, and consumption based pricing.", link: "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/" },
      { title: "Describe the benefits of using cloud services", description: "Learn about cloud availability, scalability, reliability, security, manageability, and sustainability.", link: "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/" },
      { title: "Describe cloud service types", description: "Compare IaaS, PaaS, and SaaS, including their benefits and common use cases.", link: "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/" },
    ],
  },
];

function MicrosoftMark() {
  return <span className="learn-ms-mark" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export default function Learning() {
  const [selectedPathId, setSelectedPathId] = useState<LearningPath["id"]>("cloud");
  const [expandedGroup, setExpandedGroup] = useState<LearningPath["id"] | null>("cloud");
  const selectedPath = learningPaths.find((path) => path.id === selectedPathId)!;
  const activePath = learningPaths.find((path) => path.id === "cloud")!;

  const selectPath = (id: LearningPath["id"]) => {
    setSelectedPathId(id);
    setExpandedGroup(id);
  };

  return (
    <main className="learn-dashboard">
      <header className="learn-dashboard-heading">
        <p className="learn-eyebrow">Microsoft Learn profile</p>
        <h1>My learning dashboard</h1>
        <a href="https://learn.microsoft.com/en-gb/users/raunak08/" target="_blank" rel="noreferrer">
          View Microsoft Learn profile <ExternalLink aria-hidden="true" />
        </a>
      </header>

      <div className="learn-dashboard-grid">
        <div className="learn-main-column">
          <section className="learn-card learn-trophy-card" aria-labelledby="learn-trophies-title">
            <div className="learn-section-heading">
              <div>
                <p className="learn-eyebrow">Profile and all</p>
                <h2 id="learn-trophies-title">My Trophies</h2>
              </div>
              <Trophy aria-hidden="true" />
            </div>

            <label className="learn-select-wrap" htmlFor="learn-path-select">
              <span className="sr-only">Select a learning path</span>
              <select id="learn-path-select" value={selectedPathId} onChange={(event) => selectPath(event.target.value as LearningPath["id"])}>
                {learningPaths.map((path) => <option key={path.id} value={path.id}>{path.title}</option>)}
              </select>
              <ChevronDown aria-hidden="true" />
            </label>

            <div className="learn-selected-trophy">
              <div className="learn-trophy-art" aria-hidden="true"><Trophy /></div>
              <div className="learn-selected-copy">
                <span className="learn-mini-label">Learning path</span>
                <h3>{selectedPath.title}</h3>
                <p>{selectedPath.summary}</p>
                <a href={selectedPath.url} target="_blank" rel="noreferrer">Open learning path <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
          </section>

          <section className="learn-card learn-modules-card" aria-labelledby="learn-modules-title">
            <div className="learn-section-heading">
              <div>
                <p className="learn-eyebrow">Explore by path</p>
                <h2 id="learn-modules-title">My Modules</h2>
              </div>
              <BookOpen aria-hidden="true" />
            </div>
            <div className="learn-module-groups">
              {learningPaths.map((path) => {
                const isExpanded = expandedGroup === path.id;
                return (
                  <section className="learn-module-group" key={path.id}>
                    <button
                      type="button"
                      className="learn-group-toggle"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedGroup(isExpanded ? null : path.id)}
                    >
                      <span className="learn-group-icon"><Trophy aria-hidden="true" /></span>
                      <span className="learn-group-copy"><strong>{path.title}</strong><small>{path.modules.length} modules</small></span>
                      <ChevronDown className={isExpanded ? "is-expanded" : ""} aria-hidden="true" />
                    </button>
                    {isExpanded && <div className="learn-module-list">
                      {path.modules.map((module, index) => (
                        <article className="learn-module" key={module.title}>
                          <span className="learn-module-number">{String(index + 1).padStart(2, "0")}</span>
                          <div className="learn-module-copy">
                            <h3>{module.title}</h3>
                            <p>{module.description}</p>
                            <a href={module.link} target="_blank" rel="noreferrer">Open module <ArrowUpRight aria-hidden="true" /></a>
                          </div>
                        </article>
                      ))}
                    </div>}
                  </section>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="learn-card learn-current-card" aria-labelledby="learn-current-title">
          <p className="learn-eyebrow">Your active path</p>
          <h2 id="learn-current-title">Currently Working</h2>
          <div className="learn-platform-label"><MicrosoftMark /><span>Microsoft Learn</span><span className="learn-platform-divider">/</span><span>Azure</span></div>
          <h3>{activePath.title}</h3>
          <div className="learn-current-meta"><span>Beginner</span><span>3 modules</span><span>56 min</span></div>
          <p className="learn-current-description">A guided introduction to cloud concepts, the benefits of cloud services, and the service models used to build cloud solutions.</p>
          <ol className="learn-current-modules">
            {activePath.modules.map((module) => <li key={module.title}><span aria-hidden="true" />{module.title}</li>)}
          </ol>
          <a className="learn-continue-button" href={activePath.url} target="_blank" rel="noreferrer">
            Continue Learning <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="learn-profile-link" href="https://learn.microsoft.com/en-gb/users/raunak08/" target="_blank" rel="noreferrer">
            View public profile <ExternalLink aria-hidden="true" />
          </a>
        </aside>
      </div>
    </main>
  );
}
