import { useEffect, useState } from "react";
import { audioEngine } from "../lib/audio";
import { REDUCED_MOTION } from "../lib/viewport";

export default function SignatureLoader() {
  const [done, setDone] = useState(() =>
    window.matchMedia(REDUCED_MOTION).matches,
  );

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;

    const penTimer = window.setTimeout(() => {
      audioEngine.playSfx("pen");
    }, 200);
    const doneTimer = window.setTimeout(() => {
      setDone(true);
      audioEngine.playSfx("whoosh");
    }, 1850);
    return () => {
      window.clearTimeout(penTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div
      className={`loader${done ? " is-done" : ""}`}
      aria-hidden={done}
      role="status"
      aria-label="Loading Raunak Pandey portfolio"
    >
      <div className="loader__inner">
        <div className="loader__signature" aria-hidden="true" />
        <span className="loader__caption">Cloud · DevOps · Platform</span>
      </div>
    </div>
  );
}
