import { ArrowRight, Download, Github, Instagram, Linkedin } from "lucide-react";
import { resumeData } from "../data";
import SkyAtmosphere from "./SkyAtmosphere";

export default function HeroScene({ onOpenResume }: { onOpenResume: React.MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <section id="landing" className="flight sky-surface" aria-label="Hero">
      <SkyAtmosphere />

      {/* Layered procedural sky clouds */}
      <div
        className="cloud-puff"
        style={{ width: 290, height: 96, top: "14%", right: "8%", opacity: 0.72 }}
        aria-hidden="true"
      />
      <div
        className="cloud-puff"
        style={{ width: 220, height: 74, top: "24%", left: "10%", opacity: 0.52 }}
        aria-hidden="true"
      />
      <div
        className="cloud-puff"
        style={{ width: 320, height: 108, bottom: "16%", right: "-4%", opacity: 0.85 }}
        aria-hidden="true"
      />

      <span className="flight__vert" aria-hidden="true">
        CLOUD / DEVOPS / SRE
      </span>

      <div className="flight__content">
        <p className="flight__eyebrow">
          <span className="flight__dot" aria-hidden="true" />
          Hi, I&apos;m Raunak -P
        </p>

        <h1 className="flight__title">
          <span className="flight__title-line"><span className="flight__bounce">Cloud</span> &amp; <span className="flight__bounce">DevOPs</span></span>
          <br />
          Engineer.
        </h1>

        <span className="flight__dim" aria-hidden="true" />

        <p className="flight__sub">
          I build and automate cloud infrastructure — engineering reliable,
          observable, scalable systems that simplify software deployment and
          operations.
        </p>

        <div className="flight__actions">
          <a href="#projects" className="btn-pill-solid">
            See the work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="#resume" className="btn-pill-glass" onClick={onOpenResume}>
            <Download size={16} aria-hidden="true" /> Resume
          </a>
        </div>

        <nav className="flight__socials" aria-label="Social links">
          <a
            href={resumeData.github}
            target="_blank"
            rel="noreferrer"
            className="flight__social"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={resumeData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flight__social"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          {resumeData.instagram && (
            <a
              href={resumeData.instagram}
              target="_blank"
              rel="noreferrer"
              className="flight__social"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>
          )}
        </nav>
      </div>

      {/* Breathing bottom cloudbank */}
      <div className="cloudbank" aria-hidden="true">
        <div
          className="cloud-puff"
          style={{ width: "36vw", height: 140, left: "-4%", bottom: 0 }}
        />
        <div
          className="cloud-puff"
          style={{ width: "42vw", height: 160, left: "26%", bottom: -16 }}
        />
        <div
          className="cloud-puff"
          style={{ width: "38vw", height: 145, right: "-4%", bottom: 0 }}
        />
      </div>
    </section>
  );
}
