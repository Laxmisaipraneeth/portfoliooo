import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Step {
  target: string;
  body: string;
}

const steps: Step[] = [
  {
    target: "tui",
    body: "Try the full-screen terminal. Type 'help' to see all commands.",
  },
  {
    target: "project-first",
    body: "Click to decrypt and read the full architecture breakdown.",
  },
  {
    target: "nav",
    body: "Jump between sections here, or use terminal commands.",
  },
];

const STORAGE_KEY = "os.hinted";

function alreadyHinted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function OnboardingHints() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  // Kick off once after the dashboard has settled.
  useEffect(() => {
    if (alreadyHinted()) return;
    const t = window.setTimeout(() => setActive(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  const finish = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* ignore */
    }
    setActive(false);
  };

  const advance = () => {
    if (index >= steps.length - 1) finish();
    else setIndex((i) => i + 1);
  };

  // Bring the current target into view, then measure it.
  useLayoutEffect(() => {
    if (!active) return;
    const el = document.querySelector<HTMLElement>(
      `[data-onboard="${steps[index].target}"]`
    );
    if (!el) {
      // target not present (e.g. filtered out) — skip ahead
      advance();
      return;
    }

    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });

    const measure = () => setRect(el.getBoundingClientRect());
    const settle = window.setTimeout(measure, reduced ? 0 : 420);
    window.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, index, reduced]);

  // Escape dismisses the whole sequence.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  if (!active || !rect) return null;

  const pad = 6;
  const ringStyle = {
    top: rect.top - pad,
    left: rect.left - pad,
    width: rect.width + pad * 2,
    height: rect.height + pad * 2,
  };

  // Card below the target if there's room, otherwise above.
  const below = rect.bottom + 140 < window.innerHeight;
  const cardTop = below ? rect.bottom + 14 : rect.top - 14;
  const cardLeft = Math.min(
    Math.max(rect.left, 12),
    window.innerWidth - 300
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70]"
      aria-live="polite"
    >
      {/* pulse ring around target */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-lg border border-matrix/60"
        style={ringStyle}
        animate={
          reduced
            ? { boxShadow: "0 0 0 3px rgba(57,255,117,0.6)" }
            : {
                boxShadow: [
                  "0 0 0 0px rgba(57,255,117,0.5)",
                  "0 0 0 6px rgba(57,255,117,0.0)",
                ],
              }
        }
        transition={
          reduced
            ? undefined
            : { duration: 1.4, repeat: Infinity, ease: "easeOut" }
        }
      />

      {/* hint card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: below ? -6 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-label="Onboarding hint"
          className="pointer-events-auto absolute w-[280px] rounded-lg border border-matrix/30 bg-bg-panel/95 p-3.5 shadow-glow backdrop-blur"
          style={{
            top: cardTop,
            left: cardLeft,
            transform: below ? undefined : "translateY(-100%)",
          }}
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="label-mono text-matrix/80">
              tip {index + 1} / {steps.length}
            </span>
            <button
              onClick={finish}
              aria-label="Skip onboarding"
              className="text-ink-faint transition-colors hover:text-matrix"
            >
              <X size={13} />
            </button>
          </div>
          <p className="text-sm leading-relaxed text-ink">{steps[index].body}</p>
          <div className="mt-3 flex items-center justify-between">
            <button
              onClick={finish}
              className="font-mono text-[11px] text-ink-faint transition-colors hover:text-ink"
            >
              Skip
            </button>
            <button
              onClick={advance}
              className="inline-flex items-center gap-1.5 rounded border border-matrix/40 bg-matrix/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-matrix transition-colors hover:bg-matrix/20"
            >
              {index >= steps.length - 1 ? "Done" : "Got it"}
              <ArrowRight size={12} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
