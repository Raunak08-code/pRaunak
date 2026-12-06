import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink } from "lucide-react";
import { resumeData } from "../data";

export default function Learning() {
  const { platform, username, level, completedModules, modules } = resumeData.learningProgress;

  return (
    <section
      className="py-20 border-b border-[var(--border-soft)] bg-[var(--bg)]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-[var(--text)] uppercase tracking-tight">
            Currently Learning
          </h2>
          <div className="mt-2 h-1 w-16 bg-gradient-to-r from-[var(--accent-strong)] to-[var(--accent)] mx-auto rounded-full" />
          <p className="text-sm text-[var(--text)]/70 mt-3 font-mono">
            A quick snapshot of what I am learning right now and what I am preparing to take on next.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] sm:p-6">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--accent)]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Platform
                  </p>
                  <h3 className="font-sans text-xl font-bold text-[var(--text)]">{platform}</h3>
                </div>
              </div>

              <a
                href={`https://learn.microsoft.com/en-gb/users/${username}/`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--accent-tint)] px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[var(--text)] transition-colors hover:brightness-95"
              >
                View Microsoft Learn Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mb-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">Username</p>
                <p className="mt-2 font-sans text-lg font-bold text-[var(--text)]">{username}</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">Current Level</p>
                <p className="mt-2 font-sans text-lg font-bold text-[var(--text)]">{level}</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">Completed Modules</p>
                <p className="mt-2 font-sans text-lg font-bold text-[var(--text)]">{completedModules}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                <span>Progress</span>
                <span>{completedModules} / {modules.length} completed</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-soft)]">
                <div className="h-full rounded-full bg-gradient-to-r from-[var(--accent-strong)] to-[var(--accent)]" style={{ width: `${(completedModules / modules.length) * 100}%` }} />
              </div>
            </div>

            <div className="space-y-4">
              {modules.map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[10px] font-bold text-[var(--accent)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4 className="font-sans text-base font-bold text-[var(--text)]">{module.title}</h4>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--accent-tint)] px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--text)]/90">
                      <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" />
                      {module.status}
                    </span>
                  </div>

                  <p className="text-sm leading-6 text-[var(--text)]/75">{module.description}</p>

                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-3">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
                      Study material
                    </span>
                    <a
                      href={module.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                    >
                      Open module
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
            <h3 className="font-sans font-bold text-xl text-[var(--text)] mb-3">Currently Working</h3>
            <p className="text-sm text-[var(--text)]/70 leading-relaxed mb-6">
              These are the active focus areas I am working on as I continue building practical DevOps and engineering experience.
            </p>
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4">
                <h4 className="font-semibold text-[var(--text)]">Pipeline Automation</h4>
                <p className="text-sm text-[var(--text)]/70">Planning to deepen my GitHub Actions and CI/CD pipeline automation skills.</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4">
                <h4 className="font-semibold text-[var(--text)]">Cloud Deployment</h4>
                <p className="text-sm text-[var(--text)]/70">Preparing to learn more advanced cloud deployment patterns and managed services.</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4">
                <h4 className="font-semibold text-[var(--text)]">Monitoring & Observability</h4>
                <p className="text-sm text-[var(--text)]/70">Next up: stronger observability practices and SRE-style alerting workflows.</p>
              </div>


            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-base font-bold italic leading-8 text-[var(--surface)] sm:text-lg">
          Learning by building, not just completing modules.
        </p>
      </div>
    </section>
  );
}
