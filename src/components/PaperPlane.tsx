import { useState } from "react";
import { audioEngine } from "../lib/audio";

interface PaperPlaneProps {
  viewportIdle: boolean;
  scrollProgress: number; // 0..1
  onPaper: boolean;
  handedOff: boolean;
}

export function PaperPlaneIcon({ width, height, fold = false }: {
  width: number;
  height: number;
  fold?: boolean;
}) {
  return (
    <svg viewBox="0 0 48 32" width={width} height={height} fill="none" aria-hidden="true">
      <g stroke="#2b6cb0" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M2 14L46 2L29 30L20 18L2 14Z" fill="#ffffff" />
        <path d="M46 2L20 18L29 30L46 2Z" fill="#9fd3fa" />
        {fold && <path d="M20 18L25 22L29 30L20 18Z" fill="#5da3e3" strokeWidth="1.2" />}
      </g>
    </svg>
  );
}

export default function PaperPlane({
  viewportIdle,
  scrollProgress,
  onPaper,
  handedOff,
}: PaperPlaneProps) {
  const [trick, setTrick] = useState<"" | "is-loop" | "is-wobble">("");

  const w = typeof window === "undefined" ? 1440 : window.innerWidth;
  const h = typeof window === "undefined" ? 900 : window.innerHeight;

  // Smooth serpentine flight path across the viewport keyed to scroll progress
  const p = scrollProgress;
  const horizontalRate = Math.PI * 3.4;
  const verticalRate = Math.PI * 2.2;
  const sway = Math.min(w * 0.34, 420);
  const x = w * 0.5 + Math.sin(p * horizontalRate + 0.5) * sway;
  const y = h * (0.24 + p * 0.54) + Math.cos(p * verticalRate) * 46;
  const heading = Math.atan2(
    h * 0.54 - Math.sin(p * verticalRate) * verticalRate * 46,
    Math.cos(p * horizontalRate + 0.5) * horizontalRate * sway,
  );
  const angle = (heading * 180) / Math.PI;
  const bankX = Math.sin(p * Math.PI * 5) * 18;

  const dx = Math.cos(heading) * 40;
  const dy = Math.sin(heading) * 40;
  const trailStartX = x - dx * 8.2;
  const trailStartY = y - dy * 8.2;
  const ctrlX = (trailStartX + x) / 2 - dy * 1.4;
  const ctrlY = (trailStartY + y) / 2 + dx * 0.9;

  const handleClick = () => {
    const next = Math.random() > 0.4 ? "is-loop" : "is-wobble";
    setTrick(next);
    audioEngine.playSfx("whoosh");
  };

  return (
    <div
      className={`guide${onPaper ? " is-on-paper" : ""}${handedOff ? " is-handed" : ""}${viewportIdle && !handedOff ? " is-idle" : ""}`}
    >
      <svg className="guide__trail" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={`M ${trailStartX} ${trailStartY} Q ${ctrlX} ${ctrlY} ${x + 12} ${y + 18}`} />
      </svg>

      <button
        type="button"
        aria-label="Make the paper plane do a trick"
        className={`guide__plane ${trick}`}
        disabled={handedOff}
        onClick={handleClick}
        style={{
          transform: `translate3d(${(x - 28).toFixed(1)}px, ${(y - 19).toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg)`,
        }}
      >
        <span
          className="guide__bank"
          style={{ transform: `rotateX(${bankX.toFixed(1)}deg)` }}
        >
          <span
            className="guide__body"
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setTrick("");
            }}
          >
            <PaperPlaneIcon width={56} height={38} fold />
          </span>
        </span>
      </button>
    </div>
  );
}
