import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, FileText, CheckCircle2 } from "lucide-react";

interface FloatingDownloadProps {
  theme: "light" | "dark" | "red-grey";
}

export default function FloatingDownload({ theme }: FloatingDownloadProps) {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const confirmDownload = () => {
    setStatus("success");
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <div id="floating-cv-container" className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 5 }}
            className="absolute bottom-16 right-0 bg-emerald-600 text-white text-xs font-mono font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg border border-emerald-500/30 whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-100 animate-bounce" />
            Resume Downloaded!
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        id="floating-resume-download-btn"
        href="/Raunak_Pandey_Resume.pdf"
        download="Raunak_Pandey_Resume.pdf"
        onClick={confirmDownload}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-2.5 font-bold text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
          theme === "red-grey"
            ? "bg-red-600 hover:bg-red-700 text-white border-red-500/40 shadow-red-900/10"
            : theme === "dark"
            ? "bg-slate-900/90 text-white hover:text-indigo-400 border-slate-800 backdrop-blur-md shadow-black/40 hover:border-indigo-500/20"
            : "bg-white hover:bg-indigo-50 text-slate-800 hover:text-indigo-600 border-slate-200/85 hover:border-indigo-200 shadow-slate-100/60"
        }`}
        title="Download Official PDF resume"
      >
        {status === "success" ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-current" />
            <span>Resume Downloaded!</span>
          </>
        ) : (
          <>
            <FileText className="h-4 w-4 text-current" />
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </>
        )}
      </motion.a>
    </div>
  );
}
