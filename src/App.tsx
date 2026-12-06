import { useEffect, useLayoutEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ArrowLeft, ArrowUp, Download, Github, Instagram, Linkedin } from "lucide-react";
import About from "./components/About";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Navbar from "./components/Navbar";
import Projects, { PROJECT_RETURN_SCROLL_KEY } from "./components/Projects";
import { resumeData } from "./data";

type SectionPage = "about" | "education" | "projects" | "blogs" | "contact";
type Page = "home" | "portfolio" | "resume" | `project/${string}`;

const resumePdfPath = "/docs/RAUNAK_PANDEY-DEVOPS_ENGINEER.pdf";

const SECTION_IDS: SectionPage[] = ["about", "education", "projects", "blogs", "contact"];
const SECTION_HASHES = ["landing", ...SECTION_IDS];

const getHash = () => window.location.hash.replace(/^#\/?/, "");

const getPageFromHash = (): Page => {
  const hash = getHash();
  if (hash.startsWith("project/")) {
    const projectId = hash.slice("project/".length);
    if (resumeData.projects.some((project) => project.id === projectId)) {
      return `project/${projectId}`;
    }
    return "portfolio";
  }

  if (hash === "resume") return "resume";
  if (SECTION_HASHES.includes(hash)) return "portfolio";
  return "home";
};

const getSectionPageFromHash = (): SectionPage => {
  const hash = getHash();
  return SECTION_IDS.includes(hash as SectionPage) ? (hash as SectionPage) : "about";
};

const getSectionTargetFromHash = (): string | null => {
  const hash = getHash();
  return SECTION_HASHES.includes(hash) ? hash : null;
};

function LandingPage() {
  return (
    <section id="landing" className="landing-hero" aria-label="Landing page">
      <section className="landing-intro" aria-labelledby="landing-name">
        <p className="landing-eyebrow">Cloud · DevOps · Platform Engineering</p>
        <h1 id="landing-name">RAUNAK<br />PANDEY</h1>
        <span className="landing-rule" aria-hidden="true" />
        <nav className="landing-socials" aria-label="Social profiles and résumé">
          <a href={resumeData.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram aria-hidden="true" />
          </a>
          <a href={resumeData.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github aria-hidden="true" />
          </a>
          <a href={resumeData.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin aria-hidden="true" />
          </a>
          <a className="landing-resume-link" href="#resume">Resume</a>
        </nav>
      </section>

      <div className="landing-portrait-wrap">
        <img
          className="landing-portrait"
          src="/raunak-cutout.png"
          alt="Portrait of Raunak Pandey"
        />
      </div>

      <section className="landing-copy" aria-labelledby="landing-role">
        <p className="landing-eyebrow">Introducing</p>
        <h2 id="landing-role">DevOps &amp; Cloud Infrastructure Engineer.</h2>
        <p>
          I build and automate cloud infrastructure, engineering reliable,
          scalable systems that simplify software deployment and operations.
        </p>
        <p>
          My mission is to make infrastructure smarter, resilient, and built for
          continuous innovation.
        </p>
        <a className="landing-story-link" href="#about">
          My Story <span aria-hidden="true">→</span>
        </a>
      </section>
    </section>
  );
}

function ResumePage() {
  return (
    <section className="resume-page" aria-label="Raunak Pandey resume">
      <div className="resume-toolbar">
        <a className="resume-toolbar-button resume-back-button" href="#landing">
          <ArrowLeft aria-hidden="true" />
          <span>Back</span>
        </a>
        <a
          className="resume-toolbar-button resume-download-button"
          href={resumePdfPath}
          download="Raunak-Pandey-Resume.pdf"
        >
          <span>Download</span>
          <Download aria-hidden="true" />
        </a>
      </div>
      <iframe
        className="resume-document"
        src={`${resumePdfPath}#view=FitH`}
        title="Raunak Pandey resume PDF"
      />
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <a className="site-footer-brand" href="#landing" aria-label="Raunak Pandey landing page">
          <span className="site-footer-logo" aria-hidden="true">R</span>
          <span>
            <strong>Raunak</strong>
            <small>© {new Date().getFullYear()}</small>
          </span>
        </a>
        <a href="#landing" className="site-footer-top">
          Move to Top
          <ArrowUp aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(getPageFromHash);
  const [activeSection, setActiveSection] = useState<SectionPage>(
    getSectionPageFromHash,
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setPage(nextPage);
      setActiveSection(getSectionPageFromHash());
      if (nextPage === "portfolio" && page === "portfolio") {
        requestAnimationFrame(() => {
          document.getElementById(getSectionTargetFromHash() ?? "")?.scrollIntoView({ behavior: "smooth" });
        });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [page]);

  useLayoutEffect(() => {
    if (page !== "portfolio") return;
    const hash = getHash();
    const returnScroll = sessionStorage.getItem(PROJECT_RETURN_SCROLL_KEY);
    if (
      hash === "projects" &&
      returnScroll !== null
    ) {
      document
        .getElementById("app-content")
        ?.scrollTo(0, Number(returnScroll));
      sessionStorage.removeItem(PROJECT_RETURN_SCROLL_KEY);
      return;
    }

    const targetId = getSectionTargetFromHash();
    if (targetId) document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  }, [page]);

  useEffect(() => {
    if (page.startsWith("project/")) return;

    const sections = SECTION_IDS;
    const scrollContainer = document.getElementById("app-content");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const currentSection = visibleSections[0]?.target.id;
        const activePage = sections.find((id) => id === currentSection);
        if (activePage) setActiveSection(activePage);
      },
      {
        root: scrollContainer,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [page]);

  if (page.startsWith("project/")) {
    return (
      <div className="app-shell min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Navbar activePage="projects" />
        <main id="app-content" className="app-content">
          <Projects projectId={page.slice("project/".length)} />
        </main>
        <Analytics />
      </div>
    );
  }

  if (page === "resume") {
    return (
      <div className="app-shell min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Navbar activePage={activeSection} />
        <main id="app-content" className="app-content">
          <ResumePage />
        </main>
        <Analytics />
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent-strong)] selection:text-[var(--text)]">
      <Navbar activePage={activeSection} />
      <main id="app-content" className="app-content">
        <LandingPage />
        <About />
        <Education />
        <Projects />
        <Blogs />
        <Contact />
        <SiteFooter />
      </main>
      <Analytics />
    </div>
  );
}
