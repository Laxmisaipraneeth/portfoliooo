import { forwardRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { experience, type LogLevel } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/utils/cn";

const levelColor: Record<LogLevel, string> = {
  INFO: "text-cyan border-cyan/40 bg-cyan/5",
  OK: "text-matrix border-matrix/40 bg-matrix/5",
  PERF: "text-warn border-warn/40 bg-warn/5",
  WARN: "text-danger border-danger/40 bg-danger/5",
};

export const ExperienceSection = forwardRef<HTMLElement>((_props, ref) => {
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <SectionShell
      ref={ref}
      id="experience"
      index="04 / EVENT LOG"
      title="Experience Log"
      subtitle="Production work, recorded as system events. Expand an entry for detail."
    >
      <div className="panel p-4 sm:p-5">
        <ol className="relative space-y-1">
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[6px] top-3 w-px bg-gradient-to-b from-matrix/40 via-line to-transparent"
          />
          {experience.map((e) => {
            const open = openId === e.id;
            return (
              <li key={e.id} className="relative pl-7">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-3 h-3.5 w-3.5 rounded-full border-2 bg-bg",
                    open ? "border-matrix shadow-glow" : "border-ink-faint"
                  )}
                />
                <button
                  onClick={() => setOpenId(open ? null : e.id)}
                  aria-expanded={open}
                  className="w-full rounded-md px-2 py-2 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-ink-faint">
                      {e.timestamp}
                    </span>
                    <span
                      className={cn(
                        "rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold",
                        levelColor[e.level]
                      )}
                    >
                      {e.level}
                    </span>
                    <ChevronRight
                      size={13}
                      className={cn(
                        "ml-auto text-ink-dim transition-transform",
                        open && "rotate-90 text-matrix"
                      )}
                    />
                  </div>
                  <p className="mt-1 font-mono text-sm text-ink">{e.summary}</p>
                  <p className="text-[11px] text-cyan/70">
                    {e.role} · {e.context}
                  </p>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-3 pt-1">
                        <ul className="space-y-1.5">
                          {e.details.map((d, i) => (
                            <li
                              key={i}
                              className="flex gap-2 text-sm leading-relaxed text-ink-dim"
                            >
                              <span className="mt-1 text-matrix/60">›</span>
                              {d}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {e.tags.map((t) => (
                            <span key={t} className="chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionShell>
  );
});

ExperienceSection.displayName = "ExperienceSection";
