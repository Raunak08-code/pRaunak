import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Cloud, Workflow } from "lucide-react";
import { resumeData } from "../data";
import type { LearningPath } from "../types";
import "./Learning.css";

const { username, level, paths } = resumeData.learningProgress;
const completedPaths = paths.filter((path) => path.modules.every(({ completed }) => completed)).length;
const completedModules = paths.reduce(
  (count, path) => count + path.modules.filter(({ completed }) => completed).length,
  0,
);
const profileUrl = `https://learn.microsoft.com/en-gb/users/${username}/`;

export default function Learning() {
  const [selectedPathId, setSelectedPathId] = useState<LearningPath["id"]>(paths[0].id);
  const selectedPath = paths.find(({ id }) => id === selectedPathId)!;
  const pathCompleted = selectedPath.modules.every(({ completed }) => completed);

  return (
    <section className="learn-page" aria-labelledby="learn-title">
      <header className="learn-hero">
        <div>
          <p className="learn-kicker">Microsoft Learn · {level}</p>
          <h1 id="learn-title">Currently learning</h1>
          <p className="learn-hero__description">
            Completed learning paths in cloud infrastructure and DevOps.
          </p>
          <a className="learn-profile" href={profileUrl} target="_blank" rel="noreferrer">
            View Microsoft Learn profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <dl className="learn-stats" aria-label="Recorded Microsoft Learn progress">
          <div>
            <dt>Paths completed</dt>
            <dd>{completedPaths}</dd>
          </div>
          <div>
            <dt>Modules completed</dt>
            <dd>{completedModules}</dd>
          </div>
        </dl>
      </header>

      <div className="learn-layout">
        <aside className="learn-paths">
          <h2 id="learn-paths-title">Learning paths</h2>
          <div className="learn-paths__options" role="group" aria-labelledby="learn-paths-title">
            {paths.map((path) => {
              const Icon = path.id === "cloud" ? Cloud : Workflow;
              return (
                <button
                  type="button"
                  key={path.id}
                  className="learn-path"
                  aria-pressed={selectedPathId === path.id}
                  aria-controls="learn-path-detail"
                  onClick={() => setSelectedPathId(path.id)}
                >
                  <span className="learn-path__icon"><Icon size={19} aria-hidden="true" /></span>
                  <span>
                    <strong>{path.shortTitle}</strong>
                    <small>{path.modules.filter(({ completed }) => completed).length} / {path.modules.length} modules completed</small>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="learn-content" id="learn-path-detail">
          <section className="learn-feature" aria-labelledby="learn-feature-title">
            <div className="learn-feature__heading">
              <div>
                <p className="learn-kicker">{pathCompleted ? "Completed learning path" : "Microsoft Learn path"}</p>
                <h2 id="learn-feature-title">{selectedPath.title}</h2>
              </div>
              <span className="learn-feature__icon" aria-hidden="true">
                {pathCompleted ? <Check size={32} /> : <BookOpen size={32} />}
              </span>
            </div>

            <p>{selectedPath.summary}</p>
            <ul className="learn-meta" aria-label="Path details">
              <li><BookOpen size={15} aria-hidden="true" /> {selectedPath.modules.length} modules</li>
              {selectedPath.level && <li>{selectedPath.level}</li>}
              {selectedPath.duration && <li>{selectedPath.duration}</li>}
            </ul>

            <a className="learn-cta" href={selectedPath.url} target="_blank" rel="noreferrer">
              View learning path
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </section>

          <section className="learn-modules" aria-labelledby="learn-modules-title">
            <h2 id="learn-modules-title">Modules</h2>
            <ol className="learn-modules__list">
              {selectedPath.modules.map((module, index) => (
                <li className="learn-module" key={module.link}>
                  <span className="learn-module__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>
                      <a href={module.link} target="_blank" rel="noreferrer">
                        {module.title} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </h3>
                    <p>{module.description}</p>
                  </div>
                  {module.completed && <span className="learn-module__status"><Check size={14} aria-hidden="true" /> Completed</span>}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
