import { useEffect, useState } from "react";
import { audioEngine } from "../lib/audio";
import { clampUnit } from "../lib/viewport";

interface MascotRProps {
  viewportIdle: boolean;
  scrollY: number;
  maxScroll: number;
  isDark: boolean;
  onPaper: boolean;
  isSubpage: boolean;
}

const HERO_QUIPS = [
  "Docker containers are behaving... for now.",
  "Scroll down — there's a face in the clouds!",
  "Click me or the paper plane. Trust me.",
  "99.9% uptime on vibes alone.",
];

const FOOTER_QUIP = "You scrolled all the way down! Hover the 'r' in raunak. Trust me.";
const IDLES = ["is-idle-hop", "is-idle-twirl", "is-idle-wiggle"] as const;

export default function MascotR({
  viewportIdle,
  scrollY,
  maxScroll,
  isDark,
  onPaper,
  isSubpage,
}: MascotRProps) {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [quipIndex, setQuipIndex] = useState(-1);
  const [hovered, setHovered] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [idleClass, setIdleClass] = useState<(typeof IDLES)[number] | "">("");
  const [viewport, setViewport] = useState(() => ({
    w: typeof window === "undefined" ? 1440 : window.innerWidth,
    h: typeof window === "undefined" ? 900 : window.innerHeight,
  }));
  const isDocked = isSubpage || scrollY > 360;

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 14;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 12;
      setEyeOffset({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (isDocked || !viewportIdle) return;

    const timer = window.setInterval(() => {
      setIdleClass(IDLES[Math.floor(Math.random() * IDLES.length)]);
    }, 7600);
    return () => window.clearInterval(timer);
  }, [isDocked, viewportIdle]);

  // Compute smooth 3-act choreography:
  // 1) Hero companion -> 2) Docked top-left mark -> 3) Footer wordmark 'r'
  const isMobile = viewport.w <= 820;
  const dockX = isMobile ? 14 : 24;
  const dockY = isMobile ? 10 : 12;
  const dockScale = isMobile ? 0.19 : 0.21;

  const heroX = isMobile ? viewport.w - 135 : Math.min(viewport.w * 0.68, viewport.w - 300);
  const heroY = isMobile ? viewport.h * 0.66 : viewport.h * 0.34;
  const heroScale = isMobile ? 0.52 : 1;

  const progressDock = isSubpage ? 1 : clampUnit(scrollY / 420);

  const footerStart = Math.max(0, maxScroll - viewport.h * 0.72);
  const progressFooter =
    !isSubpage && maxScroll > 600
      ? clampUnit((scrollY - footerStart) / Math.max(1, viewport.h * 0.55))
      : 0;
  const isInFooter = progressFooter > 0.35;

  useEffect(() => {
    setBubbleVisible(false);
    if (!viewportIdle) return;

    let hideTimer: number;
    const showBubble = () => {
      setQuipIndex((idx) => (idx + 1) % HERO_QUIPS.length);
      setBubbleVisible(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setBubbleVisible(false), 2000);
    };
    if (hovered) showBubble();
    const interval = !isInFooter ? window.setInterval(showBubble, 15000) : undefined;
    return () => {
      window.clearTimeout(hideTimer);
      window.clearInterval(interval);
    };
  }, [hovered, isInFooter, viewportIdle]);

  const footerDockEl = progressFooter > 0 ? document.getElementById("wm-r-dock") : null;
  const footerRect = footerDockEl?.getBoundingClientRect();
  const footX = footerRect ? footerRect.left - 8 : viewport.w * 0.22;
  const footY = footerRect ? footerRect.top - 14 : viewport.h * 0.62;
  const footScale = footerRect ? Math.max(0.32, Math.min(0.75, footerRect.width / 130)) : 0.58;

  // Ease helper
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const eDock = ease(progressDock);
  const eFoot = ease(progressFooter);

  let x = heroX + (dockX - heroX) * eDock;
  let y = heroY + (dockY - heroY) * eDock;
  let scale = heroScale + (dockScale - heroScale) * eDock;

  if (progressFooter > 0) {
    x = dockX + (footX - dockX) * eFoot;
    y = dockY + (footY - dockY) * eFoot;
    scale = dockScale + (footScale - dockScale) * eFoot;
  }

  const bubbleText = isInFooter
    ? FOOTER_QUIP
    : HERO_QUIPS[quipIndex];

  const handleClick = () => {
    audioEngine.playSfx("boing");
    setIdleClass("is-idle-hop");
  };

  return (
    <a
      href="#landing"
      className={`mascot-fly${isDocked && !isInFooter ? " is-docked" : ""}${
        isInFooter ? " is-in-footer" : ""
      }${onPaper && isDocked && !isInFooter ? " is-on-paper" : ""}${viewportIdle && bubbleVisible ? " has-bubble" : ""} ${idleClass}`}
      aria-label="Raunak Pandey — back to top"
      onClick={handleClick}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
      }}
    >
      <div
        className="mascot-fly__inner"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setIdleClass("");
        }}
      >
        <div className="mascot-bubble" role="note">
          {bubbleText}
        </div>
        <svg viewBox="0 0 240 240" className="mascot-svg" aria-hidden="true">
          <defs>
            <radialGradient id="sunDotGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff7ad" />
              <stop offset="58%" stopColor="#ffda3f" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
            <radialGradient id="moonDotGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#cdeeff" />
              <stop offset="100%" stopColor="#7cc4f5" />
            </radialGradient>
            <mask id="moonCut">
              <rect x="0" y="0" width="240" height="240" fill="white" />
              <circle cx="174" cy="34" r="18" fill="black" />
            </mask>
          </defs>

          {/* Sun / Moon orbiting dot above the "r" */}
          <g className="mascot-dot">
            {isDark ? (
              <>
                <circle
                  cx="160"
                  cy="44"
                  r="34"
                  fill="rgba(205,238,255,0.22)"
                />
                <circle
                  cx="160"
                  cy="44"
                  r="22"
                  fill="url(#moonDotGrad)"
                  mask="url(#moonCut)"
                />
              </>
            ) : (
              <>
                <circle
                  cx="160"
                  cy="44"
                  r="36"
                  fill="rgba(255,218,63,0.28)"
                />
                <circle cx="160" cy="44" r="22" fill="url(#sunDotGrad)" />
              </>
            )}
          </g>

          {/* Playful chunky lowercase "r" letterform */}
          <path
            className="mascot-body"
            d="M58 92 C58 76 70 68 86 68 C100 68 110 76 112 88 C122 72 138 64 160 64 C180 64 196 76 196 95 C196 113 181 124 162 124 C146 124 134 118 124 126 C116 132 114 146 114 162 L114 196 C114 212 102 222 86 222 C70 222 58 212 58 196 Z"
          />

          {/* Cursor-tracking eyes */}
          <circle
            className="mascot-eye"
            cx={86 + eyeOffset.x}
            cy={118 + eyeOffset.y}
            r="9.5"
          />
          <circle
            className="mascot-eye"
            cx={148 + eyeOffset.x}
            cy={96 + eyeOffset.y}
            r="8.5"
          />
        </svg>
      </div>
    </a>
  );
}
