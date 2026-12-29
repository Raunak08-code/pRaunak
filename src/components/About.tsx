import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { resumeData } from "../data";
import { audioEngine } from "../lib/audio";
import {
  captureScrollReturn,
  clampUnit,
  REDUCED_MOTION,
  restoreScrollReturn,
  stickyScrollProgress,
  type ScrollReturn,
} from "../lib/viewport";
import Learning from "./Learning";
import RoadAhead from "./RoadAhead";
import SkyAtmosphere from "./SkyAtmosphere";

type AboutPanel = "learning" | "road-ahead" | "certifications" | null;

const offerings = [
  {
    title: "DevOps Practices",
    description:
      "I connect source control, CI/CD, infrastructure monitoring, and continuous improvement to help teams deliver software consistently.",
  },
  {
    title: "Containerization with Docker",
    description:
      "I build portable environments with Docker and Compose, connecting services securely across multi-container setups.",
  },
  {
    title: "Kubernetes Orchestration",
    description:
      "I use Kubernetes to orchestrate workloads, manage deployments and scaling, and improve availability across clusters.",
  },
  {
    title: "Cloud Infrastructure",
    description:
      "I work with AWS, Azure, and other cloud services for compute, storage, networking, and scalable infrastructure.",
  },
  {
    title: "Automation with IaC & Ansible",
    description:
      "I use Infrastructure as Code and Ansible to make provisioning and server configuration repeatable and maintainable.",
  },
  {
    title: "Problem Solving",
    description:
      "I have solved 120+ DSA problems on LeetCode, focusing on efficient algorithms and maintainable code.",
  },
];

const actionItems = [
  ["learning", "Microsoft Learn"],
  ["road-ahead", "Road Ahead"],
  ["certifications", "Certifications & Activities"],
  ["contact", "Get in Touch"],
] as const;

const STATEMENT_WORDS =
  "I build cloud-native platforms that turn fragile deployments into calm, reliable systems.".split(
    " ",
  );

export default function About() {
  const [activePanel, setActivePanel] = useState<AboutPanel>(null);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [paintProgress, setPaintProgress] = useState(0);
  const aboutRef = useRef<HTMLElement>(null);
  const paintRef = useRef<HTMLDivElement>(null);
  const paintStickyRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnPosition = useRef<ScrollReturn | null>(null);

  useEffect(() => {
    const motion = window.matchMedia(REDUCED_MOTION);
    let initialized = false;
    let brushPlayed = false;
    const onScroll = () => {
      if (motion.matches) return;

      if (aboutRef.current) {
        const rect = aboutRef.current.getBoundingClientRect();
        const revealDistance = window.innerHeight * 0.85;
        const p = clampUnit(1 - rect.top / revealDistance);
        setScrubProgress(p);
      }
      if (paintRef.current && paintStickyRef.current) {
        const p = stickyScrollProgress(paintRef.current, paintStickyRef.current);
        setPaintProgress(p);
        if (p >= 0.2 && !brushPlayed) {
          brushPlayed = true;
          if (initialized) audioEngine.playSfx("brush");
        } else if (p < 0.05) {
          brushPlayed = false;
        }
      }
      initialized = true;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motion.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motion.removeEventListener("change", onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    if (activePanel) {
      dialogRef.current?.showModal();
    } else if (returnPosition.current) {
      restoreScrollReturn(returnPosition.current);
      returnPosition.current = null;
    }
  }, [activePanel]);

  useEffect(() => {
    if (!activePanel) return;
    const onHash = () => {
      returnPosition.current = null;
      setActivePanel(null);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [activePanel]);

  const closePanel = () => {
    audioEngine.playSfx("whoosh");
    setActivePanel(null);
  };

  return (
    <>
      <section ref={aboutRef} id="about" className="about-scene">
        <p className="chapter-kicker">About me</p>

        <h2 className="about-scrub-statement" aria-label={STATEMENT_WORDS.join(" ")}>
          {STATEMENT_WORDS.map((word, idx) => {
            const threshold = idx / STATEMENT_WORDS.length;
            const visible = Math.min(1, Math.max(0.18, (scrubProgress - threshold * 0.72) * 3.8));
            return (
              <span
                key={`${word}-${idx}`}
                className="scrub-word"
                style={{ "--word-reveal": visible } as React.CSSProperties}
              >
                {word}{" "}
              </span>
            );
          })}
        </h2>

        <span className="about-hand">an engineer on a mission ↵</span>

        <div className="about-grid">
          <div className="about-bio">
            <p>
              I build cloud-native platforms and automation systems that make
              software infrastructure more reliable, observable, and scalable.
            </p>
            <p>
              From <strong>GlassBox</strong>, an observability platform monitoring
              system health, to <strong>NorthStar</strong>, a DevOps analytics
              platform bringing development activity, build history, and delivery
              insights together, I explore ways to make infrastructure and
              software workflows easier to understand and improve.
            </p>
            <p>
              My mission is to engineer infrastructure that empowers developers
              to build, deploy, and operate software with confidence.
            </p>

            <div className="about-pills" aria-label="More about Raunak">
              {actionItems.map(([panel, label]) =>
                panel === "contact" ? (
                  <a key={panel} href="#contact" className="about-pill-btn">
                    {label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={panel}
                    type="button"
                    className="about-pill-btn"
                    onClick={(event) => {
                      audioEngine.playSfx("whoosh");
                      returnPosition.current = captureScrollReturn(event.currentTarget);
                      setActivePanel(panel);
                    }}
                  >
                    {label} <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                ),
              )}
            </div>
          </div>

          <div>
            <p className="chapter-kicker">What I Do</p>
            <div className="offerings-grid">
              {offerings.map((offering, index) => (
                <article className="offering-card" key={offering.title}>
                  <span className="offering-card__num">0{index + 1}</span>
                  <h3>{offering.title}</h3>
                  <p>{offering.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SVG Paint Wipe Transition into Work */}
      <div
        ref={paintRef}
        className="paint-scene"
        aria-hidden="true"
        style={{ "--paint": paintProgress } as React.CSSProperties}
      >
        <div ref={paintStickyRef} className="paint-scene__sticky">
          <svg
            className="paint-scene__svg"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
          >
            <path
              d="M -60 120 Q 520 40 1080 140 T -60 320 T 1080 500 T -60 700 T 1080 880 T -60 1020"
              fill="none"
              stroke="var(--work-sky)"
              strokeWidth="290"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={Math.max(0, 1 - paintProgress * 1.15)}
            />
          </svg>
          <div className="paint-scene__caption">
            [ Selected Work ]
          </div>
        </div>
      </div>

      {activePanel && (
        <dialog
          ref={dialogRef}
          className="about-detail-page"
          aria-label={actionItems.find(([panel]) => panel === activePanel)?.[1]}
          data-lenis-prevent
          onCancel={(event) => {
            event.preventDefault();
            closePanel();
          }}
        >
          <SkyAtmosphere />
          <div className="about-detail-toolbar">
            <button type="button" className="about-detail-close" onClick={closePanel}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to About</span>
            </button>
          </div>

          {activePanel === "learning" && <Learning />}
          {activePanel === "road-ahead" && <RoadAhead />}
          {activePanel === "certifications" && (
            <section className="about-panel-content">
              <p className="chapter-kicker">Credentials &amp; community</p>
              <h1>Certifications &amp; Activities</h1>
              <div className="about-panel-list">
                {[...resumeData.certificationsList, ...resumeData.extraActivities].map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </section>
          )}
        </dialog>
      )}
    </>
  );
}
