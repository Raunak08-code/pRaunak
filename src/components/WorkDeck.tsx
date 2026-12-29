import {
  ArrowUpRight,
  Container,
  Github,
} from "lucide-react";
import { resumeData } from "../data";
import { audioEngine } from "../lib/audio";
import { getProjectSourceLinks } from "../lib/navigation";
import CircularDeck from "./CircularDeck";
import SkyAtmosphere from "./SkyAtmosphere";

interface WorkDeckProps {
  active: number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
  onOpenProject: (event: React.MouseEvent<HTMLAnchorElement>, projectId: string) => void;
}

export default function WorkDeck({ active, setActive, onOpenProject }: WorkDeckProps) {
  const projects = resumeData.projects;
  return (
    <CircularDeck
      id="projects"
      className="blueprint work"
      label="Selected Work"
      itemName="project"
      items={projects}
      active={active}
      setActive={setActive}
      header={(
        <>
          <SkyAtmosphere />

          <div className="work-header">
            <span className="work-bracket">[ Work ]</span>
            <h2>Things I built that run in the real world.</h2>
            <p>Drag, swipe, or click the arrows to flip through the deck.</p>
          </div>
        </>
      )}
      renderBody={(project, idx) => (
        <div>
          <div className="deck__card-top">
            <span className="deck__index">
              {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            {project.status && (
              <span className="deck__status">{project.status}</span>
            )}
          </div>

          <h3>{project.title}</h3>
          <p className="deck__subtitle">{project.subtitle}</p>
          <p className="deck__desc">{project.description[0]}</p>

          <div className="deck__tags">
            {project.tags.slice(0, 5).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      )}
      renderFooter={(project) => {
        const { github, docker } = getProjectSourceLinks(project);
        return (
          <>
            <div className="deck__icons">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github size={16} aria-hidden="true" />
                </a>
              )}
              {docker && (
                <a
                  href={docker}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on Docker Hub`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Container size={16} aria-hidden="true" />
                </a>
              )}
            </div>

            <a
              href={`#/project/${project.id}`}
              className="deck__read"
              onClick={(e) => {
                e.stopPropagation();
                audioEngine.playSfx("whoosh");
                onOpenProject(e, project.id);
              }}
            >
              Read case study <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </>
        );
      }}
    />
  );
}
