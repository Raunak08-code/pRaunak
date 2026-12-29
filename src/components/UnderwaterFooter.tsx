import { useEffect, useState } from "react";
import { resumeData } from "../data";
import { audioEngine } from "../lib/audio";

const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 23 + 6) % 94}%`,
  size: 6 + (i % 5) * 4,
  dur: `${7 + (i % 5) * 1.8}s`,
  delay: `${(i % 6) * 0.9}s`,
}));

const IST_CLOCK = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

export default function UnderwaterFooter() {
  const [time, setTime] = useState(() => IST_CLOCK.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(IST_CLOCK.format(new Date())), 10000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="underwater-footer">
      {/* Animated ocean horizon waves */}
      <div className="ocean-waves" aria-hidden="true">
        <svg viewBox="0 0 2880 90" preserveAspectRatio="none">
          <defs>
            <path
              id="footer-wave-shape"
              d="M0,45 C180,85 360,5 540,45 C720,85 900,5 1080,45 C1260,85 1350,25 1440,45 L1440,90 L0,90 Z"
            />
          </defs>
          <use href="#footer-wave-shape" fill="var(--sea-top)" />
          <use href="#footer-wave-shape" x="1440" fill="var(--sea-top)" />
        </svg>
      </div>

      {/* Rising bubbles */}
      <div className="sea-bubbles" aria-hidden="true">
        {BUBBLES.map((b) => (
          <span
            key={b.id}
            className="sea-bubble"
            style={
              {
                left: b.left,
                width: b.size,
                height: b.size,
                "--dur": b.dur,
                "--delay": b.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Giant interactive wordmark where the "r" mascot lands */}
      <div className="footer-wordmark-wrap">
        <span className="sr-only">raunak</span>
        <span id="wm-r-dock" className="wm-r-dock" aria-hidden="true">
          r
        </span>
        <button
          type="button"
          className="wm-dodge"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") audioEngine.playSfx("boing");
          }}
          onClick={() => audioEngine.playSfx("boing")}
          aria-label="Bounce the first letter a in Raunak"
        >
          <span aria-hidden="true">a</span>
        </button>
        <span aria-hidden="true">u</span>
        <span aria-hidden="true">n</span>
        <span aria-hidden="true">a</span>
        <span aria-hidden="true">k</span>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Designed &amp; built by Raunak Pandey</span>
        <span>MY LOCAL TIME · {time} GMT+5:30</span>
        <div className="footer-links">
          <a href="#projects">Work</a>
          <a href={resumeData.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={resumeData.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {resumeData.dockerHub && (
            <a href={resumeData.dockerHub} target="_blank" rel="noreferrer">
              Docker Hub
            </a>
          )}
          <a href="#landing">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
