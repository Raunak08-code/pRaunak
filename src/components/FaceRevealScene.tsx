import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { clampUnit, REDUCED_MOTION, stickyScrollProgress } from "../lib/viewport";
import SkyAtmosphere from "./SkyAtmosphere";

export default function FaceRevealScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const motion = window.matchMedia(REDUCED_MOTION);
    let previousProgress = -1;
    const updateScroll = () => {
      const progress = stickyScrollProgress(section, sticky);
      if (progress === previousProgress) return;
      previousProgress = progress;
      const say = clampUnit((progress - 0.56) / 0.28);
      const nameProgress = clampUnit((progress - 0.53) / 0.24);
      const leadOpacity = clampUnit((progress - 0.73) / 0.15);
      section.style.setProperty("--come", String(clampUnit(progress / 0.34)));
      section.style.setProperty("--lit", String(clampUnit((progress - 0.05) / 0.4)));
      section.style.setProperty("--part", String(clampUnit((progress - 0.16) / 0.42)));
      section.style.setProperty("--say", String(say));
      section.style.setProperty("--name-progress", String(nameProgress));
      section.style.setProperty("--name-arc", String(Math.sin(nameProgress * Math.PI)));
      section.style.setProperty("--name-layer", nameProgress > 0 ? "7" : "2");
      section.style.setProperty("--lead-opacity", String(leadOpacity));
      section.style.setProperty("--lead-visibility", leadOpacity > 0 ? "visible" : "hidden");
    };

    const onMove = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === "touch") return;
      const bounds = sticky.getBoundingClientRect();
      const mx = clampUnit((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      const my = clampUnit((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      section.style.setProperty("--mx", String(mx));
      section.style.setProperty("--my", String(my));
    };
    const resetPointer = () => {
      section.style.removeProperty("--mx");
      section.style.removeProperty("--my");
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    sticky.addEventListener("pointermove", onMove, { passive: true });
    sticky.addEventListener("pointerleave", resetPointer);
    motion.addEventListener("change", resetPointer);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      sticky.removeEventListener("pointermove", onMove);
      sticky.removeEventListener("pointerleave", resetPointer);
      motion.removeEventListener("change", resetPointer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="depth-scene sky-surface"
      aria-label="Portrait reveal"
    >
      <div ref={stickyRef} className="depth-sticky">
        <SkyAtmosphere />
        <div className="depth__sun" aria-hidden="true" />

        {/* Back solid name */}
        <h2 className="depth__name" aria-hidden="true">
          <span>Raunak</span>
          <span>Pandey</span>
        </h2>

        {/* Portrait cutout rising through clouds */}
        <div className="depth__portrait-layer">
          <div className="depth__me">
            <img
              src="/raunak-cutout.png"
              alt="Portrait of Raunak Pandey"
              loading="eager"
              width={1024}
              height={1536}
            />
          </div>
        </div>

        {/* Parting foreground clouds */}
        <div className="depth__clouds" aria-hidden="true">
          <div className="cloud-puff depth__cloud-left" />
          <div className="cloud-puff depth__cloud-mid" />
          <div className="cloud-puff depth__cloud-right" />
        </div>

        {/* Foreground outlined stroke name (depth sandwich) */}
        <p className="depth__name depth__name--line" aria-hidden="true">
          <span>Raunak</span>
          <span>Pandey</span>
        </p>

        {/* Lead copy revealed once portrait shifts right */}
        <div className="depth__lead">
          <p className="depth__lead-eyebrow">Introducing</p>
          <h2>DevOps &amp; Cloud Infrastructure Engineer.</h2>
          <p>
            My mission is to make infrastructure smarter, resilient, and built
            for continuous innovation.
          </p>
          <a href="#about" className="btn-pill-solid">
            My Story <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
