import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Moon, Music2, Sun, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_SECTIONS, type SectionPage } from "../lib/navigation";

interface SkyNavbarProps {
  activePage: SectionPage;
  isCompact: boolean;
  scrollProgress: number;
  isDark: boolean;
  soundsOn: boolean;
  musicOn: boolean;
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onToggleSounds: () => void;
  onToggleMusic: () => void;
}

export default function SkyNavbar({
  activePage,
  isCompact,
  scrollProgress,
  isDark,
  soundsOn,
  musicOn,
  onToggleTheme,
  onToggleSounds,
  onToggleMusic,
}: SkyNavbarProps) {
  const activeLink = useRef<HTMLAnchorElement>(null);
  const [blob, setBlob] = useState({ x: 5, width: 72 });

  useEffect(() => {
    const link = activeLink.current;
    if (!link) return;

    const measure = () => setBlob({ x: link.offsetLeft, width: link.offsetWidth });
    measure();
    const observer = new ResizeObserver(measure);
    link.parentElement?.querySelectorAll(".rnav-link").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [activePage, isCompact]);

  const chapter = PORTFOLIO_SECTIONS.find(({ id }) => id === activePage);

  return (
    <header className={`rnav${isCompact ? " is-compact" : ""}`}>
      <div className="rnav-dock" aria-hidden="true" />

      <nav className="rnav-pill" aria-label="Primary navigation">
        {!isCompact && (
          <>
            <span
              className="rnav-blob"
              style={{
                width: `${blob.width}px`,
                transform: `translateX(${blob.x}px)`,
              }}
              aria-hidden="true"
            />
            {PORTFOLIO_SECTIONS.map((item) => (
              <a
                key={item.id}
                ref={activePage === item.id ? activeLink : undefined}
                href={`#${item.id}`}
                className={`rnav-link${activePage === item.id ? " is-active" : ""}`}
                aria-current={activePage === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </>
        )}

        <span className="rnav-chapter">{chapter?.label}</span>

        <a href="#contact" className="rnav-cta">
          Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <span
          className="rnav-progress"
          style={{ width: `${scrollProgress * 100}%` }}
          aria-hidden="true"
        />
      </nav>

      <div className="rnav-utils">
        <button
          type="button"
          className={`util-btn${soundsOn ? " is-active" : ""}`}
          aria-pressed={soundsOn}
          aria-label={soundsOn ? "Mute sound effects" : "Enable sound effects"}
          title={soundsOn ? "SFX On" : "SFX Off"}
          onClick={onToggleSounds}
        >
          {soundsOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        <button
          type="button"
          className={`util-btn${musicOn ? " is-active" : ""}`}
          aria-pressed={musicOn}
          aria-label={musicOn ? "Pause background music" : "Play background music"}
          title={musicOn ? "Music On" : "Music Off"}
          onClick={onToggleMusic}
        >
          <Music2 size={16} />
        </button>

        <button
          type="button"
          className="util-btn theme-toggle"
          aria-label="Dark mode"
          aria-pressed={isDark}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
        >
          <span className="icon-sun" aria-hidden="true">
            <Sun size={17} />
          </span>
          <span className="icon-moon" aria-hidden="true">
            <Moon size={17} />
          </span>
        </button>
      </div>
    </header>
  );
}
