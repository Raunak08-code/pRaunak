import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Analytics } from "@vercel/analytics/react";
import Lenis from "lenis";
import { ArrowLeft, Download } from "lucide-react";
import About from "./components/About";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Education, { STATIC_JOURNEY } from "./components/Education";
import FaceRevealScene from "./components/FaceRevealScene";
import HeroScene from "./components/HeroScene";
import MascotR from "./components/MascotR";
import PaperPlane from "./components/PaperPlane";
import SignatureLoader from "./components/SignatureLoader";
import SkyNavbar from "./components/SkyNavbar";
import SkyAtmosphere from "./components/SkyAtmosphere";
import UnderwaterFooter from "./components/UnderwaterFooter";
import WorkDeck from "./components/WorkDeck";
import { resumeData } from "./data";
import { audioEngine } from "./lib/audio";
import {
  PORTFOLIO_SECTIONS,
  getReturnScroll,
  rememberProjectScroll,
  type ReturnPosition,
  type SectionPage,
} from "./lib/navigation";
import { clampUnit, REDUCED_MOTION, useViewportIdle } from "./lib/viewport";

type Page = "portfolio" | ReturnPosition["destination"];
type PortfolioHistory = {
  portfolioOrigin?: ReturnPosition;
  portfolioScroll?: ReturnPosition;
};

const resumePdfPath = "/docs/RAUNAK_PANDEY-DEVOPS_ENGINEER.pdf";
const ProjectDetail = lazy(() => import("./components/Projects"));

const getHash = () => window.location.hash.replace(/^#\/?/, "");

function ResumePage() {
  return (
    <section className="resume-page" aria-label="Raunak Pandey resume">
      <div className="resume-toolbar">
        <a className="resume-toolbar-button" href="#landing">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back</span>
        </a>
        <a
          className="resume-toolbar-button"
          href={resumePdfPath}
          download="Raunak-Pandey-Resume.pdf"
        >
          <span>Download</span>
          <Download size={16} aria-hidden="true" />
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

export default function App() {
  const [hash, setHash] = useState(getHash);
  const viewportIdle = useViewportIdle();
  const projectId = hash.startsWith("project/") ? hash.slice("project/".length) : null;
  const project = resumeData.projects.find(({ id }) => id === projectId);
  const page: Page = project ? `project/${project.id}` : hash === "resume" ? "resume" : "portfolio";
  const [activeProject, setActiveProject] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [soundsOn, setSoundsOn] = useState(() => audioEngine.isSoundsEnabled());
  const [musicOn, setMusicOn] = useState(() => audioEngine.isMusicEnabled());
  const [scrollState, setScrollState] = useState({
    section: "about" as SectionPage,
    y: 0,
    max: 1,
    progress: 0,
    onPaper: false,
    handedOff: false,
    compact: false,
  });
  const mainRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const previousPage = useRef<Page | null>(null);
  const pendingOrigin = useRef<ReturnPosition | null>(null);
  const subpageOrigin = useRef<ReturnPosition | null>(null);
  const desiredDark = useRef(false);
  const themeTransition = useRef<ViewTransition | null>(null);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0b1733" : "#3d8fdb");
  }, [isDark]);

  useLayoutEffect(() => {
    const motion = window.matchMedia(REDUCED_MOTION);
    const syncLenis = () => {
      lenisRef.current?.destroy();
      lenisRef.current = motion.matches
        ? null
        : new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.2 });
    };
    syncLenis();
    motion.addEventListener("change", syncLenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenisRef.current?.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      motion.removeEventListener("change", syncLenis);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const onHashChange = () => setHash(getHash());
    window.addEventListener("hashchange", onHashChange);
    return () => {
      history.scrollRestoration = previousRestoration;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useLayoutEffect(() => {
    const previous = previousPage.current;
    previousPage.current = page;
    const state: PortfolioHistory | null = history.state;
    let target: number | HTMLElement | null = null;
    let focus: HTMLElement | null = null;

    if (page !== "portfolio") {
      const pending = pendingOrigin.current;
      if (pending?.destination === page) {
        history.replaceState({ ...state, portfolioOrigin: pending }, "");
        subpageOrigin.current = pending;
      } else {
        subpageOrigin.current = state?.portfolioOrigin ?? null;
      }
      pendingOrigin.current = null;
      target = 0;
      focus = previous ? mainRef.current : null;
    } else {
      const origin = subpageOrigin.current;
      subpageOrigin.current = null;
      const saved = state?.portfolioScroll;
      const backFromSubpage = !!previous && previous !== "portfolio";
      const isReturnLink = origin?.destination === previous &&
        (previous === "resume" ? hash === "landing" : hash === "projects");
      const restore = backFromSubpage && saved?.destination === previous
        ? saved
        : isReturnLink ? origin : null;

      if (restore) {
        target = getReturnScroll(restore);
        focus = restore.destination === "resume"
          ? document.querySelector<HTMLAnchorElement>('.flight__actions a[href="#resume"]')
          : document.querySelector<HTMLAnchorElement>('.deck__card[aria-hidden="false"] .deck__read');
      } else {
        target = document.getElementById(hash);
        if (!target && backFromSubpage) target = 0;
      }
    }

    if (target !== null) {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "instant" });
      } else {
        target.scrollIntoView({ behavior: "instant" });
      }
    }
    focus?.focus({ preventScroll: true });
  }, [hash, page]);

  useEffect(() => {
    let frame = 0;
    const staticJourney = window.matchMedia(STATIC_JOURNEY);
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - height);
      const progress = clampUnit(y / max);

      let section: SectionPage = "about";
      let onPaper = false;
      let handedOff = false;
      for (const { id, paper } of PORTFOLIO_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= height * 0.45) section = id;
        if (rect.top <= height * 0.45 && rect.bottom >= height * 0.25) {
          onPaper ||= paper;
        }
        if (id === "education") {
          handedOff = !staticJourney.matches && rect.top < height * 0.35 && rect.bottom > height * 0.4;
        }
      }
      setScrollState({ section, y, max, progress, onPaper, handedOff, compact: y > height * 0.72 });
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    staticJourney.addEventListener("change", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      staticJourney.removeEventListener("change", scheduleUpdate);
    };
  }, [page]);

  const rememberPosition = (event: React.MouseEvent<HTMLAnchorElement>, destination: ReturnPosition["destination"]) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const position = { destination, scrollY: window.scrollY, entry: performance.timeOrigin + performance.now() };
    pendingOrigin.current = position;
    history.replaceState({ ...history.state, portfolioScroll: position }, "");
    if (destination !== "resume") rememberProjectScroll(position);
  };

  // View Transitions API radial clip-path wipe from the toggle button
  const handleToggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !desiredDark.current;
    desiredDark.current = nextDark;
    audioEngine.playSfx(nextDark ? "fall-in" : "bubble-pop");

    if (!document.startViewTransition || window.matchMedia(REDUCED_MOTION).matches) {
      themeTransition.current?.skipTransition();
      setIsDark(nextDark);
      return;
    }

    const button = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : button.left + button.width / 2;
    const y = event.detail ? event.clientY : button.top + button.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    themeTransition.current?.skipTransition();
    const transition = document.startViewTransition(() => {
      flushSync(() => setIsDark(desiredDark.current));
    });
    themeTransition.current = transition;
    const clearTransition = () => {
      if (themeTransition.current === transition) themeTransition.current = null;
    };
    void transition.finished.then(clearTransition, clearTransition);

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => undefined);
  };

  const handleToggleSounds = () => {
    const next = !soundsOn;
    setSoundsOn(next);
    audioEngine.setSoundsEnabled(next);
  };

  const handleToggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    audioEngine.setMusicEnabled(next);
  };

  const isSubpage = page !== "portfolio";

  return (
    <>
      <SignatureLoader />

      <SkyNavbar
        activePage={project ? "projects" : scrollState.section}
        isCompact={!isSubpage && scrollState.compact}
        scrollProgress={scrollState.progress}
        isDark={isDark}
        soundsOn={soundsOn}
        musicOn={musicOn}
        onToggleTheme={handleToggleTheme}
        onToggleSounds={handleToggleSounds}
        onToggleMusic={handleToggleMusic}
      />

      {/* Persistent traveling "r" mascot with sun/moon dot */}
      <MascotR
        viewportIdle={viewportIdle}
        scrollY={scrollState.y}
        maxScroll={scrollState.max}
        isDark={isDark}
        onPaper={isSubpage ? false : scrollState.onPaper}
        isSubpage={isSubpage}
      />

      {/* Persistent paper plane flying across the page */}
      {!isSubpage && (
        <PaperPlane
          viewportIdle={viewportIdle}
          scrollProgress={scrollState.progress}
          onPaper={scrollState.onPaper}
          handedOff={scrollState.handedOff}
        />
      )}

      <main ref={mainRef} tabIndex={-1} className={`subpage-shell${isSubpage ? " has-subpage" : ""}`}>
        {isSubpage && (
          <div className="subpage-atmosphere" aria-hidden="true">
            <SkyAtmosphere />
          </div>
        )}
        {page === "resume" ? (
          <ResumePage />
        ) : project ? (
          <Suspense fallback={
            <section className="project-detail-page">
              <p className="project-detail-shell" role="status">Loading case study…</p>
            </section>
          }>
            <ProjectDetail project={project} />
          </Suspense>
        ) : (
          <>
            <HeroScene onOpenResume={(event) => rememberPosition(event, "resume")} />
            <FaceRevealScene />
            <About />
            <WorkDeck
              active={activeProject}
              setActive={setActiveProject}
              onOpenProject={(event, projectId) => rememberPosition(event, `project/${projectId}`)}
            />
            <Education />
            <Blogs />
            <Contact />
            <UnderwaterFooter />
          </>
        )}
      </main>

      <Analytics />
    </>
  );
}
