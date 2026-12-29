import { useEffect, useRef, useState } from "react";
import { Check, Copy, Github, Instagram, Linkedin, MailOpen, PhoneCall } from "lucide-react";
import { resumeData } from "../data";
import { audioEngine } from "../lib/audio";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      window.clearTimeout(resetTimer.current);
      setCopyStatus("copied");
      audioEngine.playSfx("bubble-pop");
      resetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2200);
    } catch {
      window.clearTimeout(resetTimer.current);
      setCopyStatus("failed");
    }
  };

  return (
    <section id="contact" className="contact-scene">
      <p className="chapter-kicker">Let&apos;s talk</p>
      <h2>
        Let&apos;s build the
        <br />
        next thing.
      </h2>
      <span className="contact-hand">I read every message myself ↗</span>

      <div className="contact-ctas">
        <a
          href={`mailto:${resumeData.email}`}
          className="roll-btn roll-btn--primary"
          onClick={() => audioEngine.playSfx("whoosh")}
        >
          <MailOpen size={17} aria-hidden="true" />
          <span className="roll-btn__label"><span>Send an email</span></span>
        </a>

        <button
          type="button"
          className="roll-btn"
          onClick={handleCopyEmail}
        >
          {copyStatus === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          <span className="roll-btn__label"><span>Copy email</span></span>
        </button>

        <a
          href={`tel:${resumeData.phone.replace(/[^0-9+]/g, "")}`}
          className="roll-btn"
        >
          <PhoneCall size={17} aria-hidden="true" />
          <span className="roll-btn__label"><span>{resumeData.phone}</span></span>
        </a>
      </div>

      <p className="contact-copy-status" role="status">
        {copyStatus === "copied" && "Email copied."}
        {copyStatus === "failed" && <>Copy this address manually: <code>{resumeData.email}</code></>}
      </p>

      {/* <div className="contact-methods-row">
        <a href={resumeData.github} target="_blank" rel="noreferrer" className="contact-chip">
          <Github size={15} aria-hidden="true" /> GitHub
        </a>
        <a href={resumeData.linkedin} target="_blank" rel="noreferrer" className="contact-chip">
          <Linkedin size={15} aria-hidden="true" /> LinkedIn
        </a>
        {resumeData.instagram && (
          <a href={resumeData.instagram} target="_blank" rel="noreferrer" className="contact-chip">
            <Instagram size={15} aria-hidden="true" /> Instagram
          </a>
        )}
      </div> */}
    </section>
  );
}
