import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Terminal } from "./Terminal";
import { GlowButton } from "@/components/GlowButton";
import { useOS } from "@/hooks/useOS";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const banner = [
  "╔═══════════════════════════════════════╗",
  "║  secure-dev-os v1.0.0                 ║",
  "║  operator: Bairi Laxmi Sai Praneeth   ║",
  "║  type 'help' · type 'exit' to leave   ║",
  "╚═══════════════════════════════════════╝",
];

/** Full-screen terminal overlay with CRT power-on animation. */
export function TUIOverlay() {
  const { setTuiMode, setMatrixOverride } = useOS();
  const reduced = useReducedMotion();

  // Crank matrix to high while open; restore on close.
  useEffect(() => {
    setMatrixOverride("high");
    return () => setMatrixOverride(null);
  }, [setMatrixOverride]);

  // Escape closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTuiMode(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setTuiMode]);

  return (
    <motion.div
      key="tui"
      initial={reduced ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
      transition={{
        scaleY: { duration: 0.28, ease: "easeOut" },
        opacity: { duration: 0.2, delay: reduced ? 0 : 0.12 },
      }}
      style={{ originY: 0.5 }}
      className="fixed inset-0 z-[55] flex flex-col bg-bg/95 backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-line bg-bg-panel/80 px-4 py-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-matrix text-glow">
          [ TUI MODE // SECURE-DEV-OS ]
        </span>
        <GlowButton variant="warn" icon={X} onClick={() => setTuiMode(false)}>
          Exit
        </GlowButton>
      </div>

      <pre
        aria-hidden="true"
        className="select-none overflow-x-auto px-4 pt-4 font-mono text-[11px] leading-tight text-matrix/80 sm:text-xs"
      >
        {banner.join("\n")}
      </pre>

      <div className="min-h-0 flex-1 p-4">
        <Terminal className="h-full" autoRun="help" autoFocus />
      </div>
    </motion.div>
  );
}
