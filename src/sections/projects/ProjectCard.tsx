import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ChevronDown,
  Lock,
  Cpu,
  Layers,
  Activity,
  ExternalLink,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { GlowButton } from "@/components/GlowButton";
import { Tooltip } from "@/components/Tooltip";
import { openExternal } from "@/utils/clipboard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/utils/cn";

interface Props {
  project: Project;
  focused: boolean;
  onboardId?: string;
}

const categoryHints: Record<string, string> = {
  Systems: "Systems: latency-critical, distributed coordination",
  "AI/ML": "AI/ML: vision pipelines and applied LLMs",
  "Full Stack": "Full Stack: client + server + model deployment",
  Backend: "Backend: service design, APIs, runtime correctness",
  "Open Source": "Open Source: public source on GitHub",
};

export function ProjectCard({ project, focused, onboardId }: Props) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [decrypting, setDecrypting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const decryptTimer = useRef<number>();

  useEffect(() => {
    if (focused) {
      setOpen(true);
      ref.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [focused, reduced]);

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    if (reduced) {
      setOpen(true);
      return;
    }
    setDecrypting(true);
    decryptTimer.current = window.setTimeout(() => {
      setDecrypting(false);
      setOpen(true);
    }, 520);
  };

  useEffect(() => () => clearTimeout(decryptTimer.current), []);

  return (
    <motion.div
      ref={ref}
      data-onboard={onboardId}
      layout={!reduced}
      className={cn(
        "group relative overflow-hidden rounded-lg border bg-bg-panel/70 backdrop-blur-sm transition-all duration-300",
        focused
          ? "border-matrix/60 shadow-glow"
          : "border-line hover:border-matrix/40 hover:shadow-glow"
      )}
    >
      {/* scan sweep on hover */}
      {!reduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-matrix/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <button
        onClick={toggle}
        aria-expanded={open}
        aria-controls={`${project.id}-details`}
        className="w-full px-5 py-4 text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Tooltip content="Click to decrypt and expand this case file" side="top">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <Lock size={11} className="text-matrix/70" />
                <span className="text-matrix/80">{project.caseId}</span>
                <span className="text-ink-faint">·</span>
                <span className="truncate text-ink-faint">
                  {project.classification}
                </span>
              </div>
            </Tooltip>
            <h3 className="mt-1.5 font-mono text-lg font-bold text-ink">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-ink-dim">{project.subtitle}</p>
          </div>
          <ChevronDown
            size={18}
            className={cn(
              "mt-1 shrink-0 text-ink-dim transition-transform duration-300",
              open && "rotate-180 text-matrix"
            )}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <Tooltip key={c} content={categoryHints[c] ?? c} side="top">
              <span className="chip text-cyan/80">{c}</span>
            </Tooltip>
          ))}
        </div>

        {/* metrics row */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded border border-line bg-bg-elevated/40 px-2 py-1.5"
            >
              <div className="font-mono text-sm text-matrix">{m.value}</div>
              <div className="text-[10px] uppercase tracking-wide text-ink-faint">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </button>

      <AnimatePresence>
        {decrypting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="border-t border-line px-5 py-3 font-mono text-[11px] text-matrix/80"
          >
            <span className="animate-pulse">
              ▸ decrypting {project.caseId} …
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {open && !decrypting && (
          <motion.div
            id={`${project.id}-details`}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line"
          >
            <div className="space-y-4 px-5 py-4">
              <DetailBlock icon={Activity} label="Problem">
                <p className="text-sm leading-relaxed text-ink-dim">
                  {project.problem}
                </p>
              </DetailBlock>

              <DetailBlock icon={Layers} label="Architecture">
                <ul className="space-y-1.5">
                  {project.architecture.map((a, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-ink-dim"
                    >
                      <span className="mt-1 text-matrix/60">▸</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </DetailBlock>

              <DetailBlock icon={Cpu} label="Highlights">
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-ink-dim"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-matrix/70" />
                      {h}
                    </li>
                  ))}
                </ul>
              </DetailBlock>

              <div>
                <span className="label-mono">tech stack</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="chip text-matrix/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <GlowButton
                  icon={Github}
                  onClick={() => openExternal(project.github)}
                >
                  View Source
                </GlowButton>
                {project.demo ? (
                  <GlowButton
                    variant="cyan"
                    icon={ExternalLink}
                    onClick={() => openExternal(project.demo!)}
                  >
                    Live Demo
                  </GlowButton>
                ) : (
                  <Tooltip content="Source on GitHub — no hosted instance" side="top">
                    <span className="chip">
                      <Lock size={11} /> no public live demo
                    </span>
                  </Tooltip>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function DetailBlock({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Activity;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5">
        <Icon size={13} className="text-cyan/70" />
        <span className="label-mono text-cyan/70">{label}</span>
      </div>
      {children}
    </div>
  );
}
