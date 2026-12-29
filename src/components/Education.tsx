import { useEffect, useRef, useState } from "react";
import { resumeData } from "../data";
import { REDUCED_MOTION, stickyScrollProgress, stickyScrollRange } from "../lib/viewport";
import { PaperPlaneIcon } from "./PaperPlane";
import SkyAtmosphere from "./SkyAtmosphere";

interface JourneyStop {
  id: string;
  label: string;
  kicker: string;
  title: string;
  description: string;
  badge?: string;
  skills?: string[];
}

const STOPS: JourneyStop[] = [
  ...resumeData.education.map((edu, idx) => ({
    id: `edu-${idx}`,
    label: edu.year,
    kicker: `Education · ${edu.year}`,
    title: edu.degree,
    description: edu.institution,
    badge: edu.score,
  })),
  ...resumeData.skills.map((group, idx) => ({
    id: `skill-${idx}`,
    label: group.category.split(" ")[0],
    kicker: `Skills · ${group.category}`,
    title: group.category,
    description: "Tools & technologies I work with to build reliable cloud systems.",
    skills: group.skills.map((s) => s.name),
  })),
];

export const STATIC_JOURNEY = `${REDUCED_MOTION}, (max-height: 560px)`;

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [jp, setJp] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const staticLayout = window.matchMedia(STATIC_JOURNEY);
    const cards = Array.from(section.querySelectorAll(".journey__card"));
    const onScroll = () => {
      if (staticLayout.matches) {
        const center = window.innerHeight / 2;
        const next = cards.findIndex((card) => card.getBoundingClientRect().bottom >= center);
        setActiveIdx(next < 0 ? cards.length - 1 : next);
        return;
      }

      const progress = stickyScrollProgress(section, sticky);
      setJp(progress);
      setActiveIdx(Math.round(progress * (STOPS.length - 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    staticLayout.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      staticLayout.removeEventListener("change", onScroll);
    };
  }, []);

  const scrollToStop = (idx: number) => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    if (window.matchMedia(STATIC_JOURNEY).matches) {
      const stop = document.getElementById(STOPS[idx].id);
      stop?.scrollIntoView({ block: "center", behavior: "instant" });
      stop?.focus({ preventScroll: true });
      return;
    }

    const total = stickyScrollRange(section, sticky);
    const top = window.scrollY + section.getBoundingClientRect().top;
    const targetTop = top + (idx / Math.max(1, STOPS.length - 1)) * total;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="education"
      className="journey night-band"
      aria-label="Education and Skills journey"
      style={{ "--jp": jp } as React.CSSProperties}
    >
      <div ref={stickyRef} className="journey__sticky">
        <SkyAtmosphere />

        <div className="journey__head">
          <p className="chapter-kicker" style={{ color: "var(--sky-100)" }}>
            Edu &amp; Skills
          </p>
          <h2>How I got here.</h2>
          <p>Explore my education and core engineering stack.</p>
        </div>

        <div className="journey__flight-line" aria-hidden="true" />

        {/* Handoff paper plane gliding horizontally along the timeline */}
        <div className="journey__plane" aria-hidden="true">
          <PaperPlaneIcon width={60} height={40} />
        </div>

        <div className="journey__track">
          {STOPS.map((stop) => (
            <article key={stop.id} id={stop.id} className="journey__card" tabIndex={-1}>
              <div>
                <span className="journey__year">{stop.kicker}</span>
                <h3>{stop.title}</h3>
                <p>{stop.description}</p>
              </div>
              <div>
                {stop.badge && <span className="journey__score">{stop.badge}</span>}
                {stop.skills && (
                  <div className="journey__pill-list">
                    {stop.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="journey__timeline" role="group" aria-label="Journey stops">
          {STOPS.map((stop, idx) => (
            <button
              key={stop.id}
              type="button"
              aria-current={activeIdx === idx ? "step" : undefined}
              aria-label={`${stop.label} · ${stop.title}`}
              className={`journey__stop-dot${activeIdx === idx ? " is-active" : ""}`}
              onClick={() => scrollToStop(idx)}
            >
              {stop.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
