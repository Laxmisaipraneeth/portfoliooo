import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
} from "framer-motion";
import { Volume2, VolumeX, ChevronRight, SkipForward } from "lucide-react";
import { bootLines } from "@/data/terminalCommands";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useOS } from "@/hooks/useOS";
import { GlowButton } from "@/components/GlowButton";
import { Tooltip } from "@/components/Tooltip";

interface Props {
  onEnter: () => void;
}

const SCRAMBLE = "01<>{}[]/\\=+*#$%@!ｱｲｳｴｵｶｷｸ".split("");
const RAIN_DELAY = 600;

function scrambleText(text: string): string {
  let out = "";
  for (const ch of text) {
    out += ch === " " ? " " : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
  }
  return out;
}

export function BootSequence({ onEnter }: Props) {
  const reduced = useReducedMotion();
  const { setMatrixOverride } = useOS();
  const [panelVisible, setPanelVisible] = useState(reduced);
  const [visibleCount, setVisibleCount] = useState(
    reduced ? bootLines.length : 0
  );
  const [progress, setProgress] = useState(reduced ? 100 : 0);
  const [soundOn, setSoundOn] = useState(false);
  const timers = useRef<number[]>([]);
  const flicker = useAnimationControls();

  const complete = visibleCount >= bootLines.length;

  // Drive the matrix rain to full intensity for the boot, restore on exit.
  useEffect(() => {
    setMatrixOverride("high");
    return () => setMatrixOverride(null);
  }, [setMatrixOverride]);

  useEffect(() => {
    if (reduced) return;

    // raw matrix-only phase, then a CRT flicker as the panel powers on
    const flick = window.setTimeout(() => {
      flicker.start({
        opacity: [0, 0.85, 0, 0.85, 0],
        transition: { duration: 0.16, times: [0, 0.25, 0.5, 0.75, 1] },
      });
    }, RAIN_DELAY - 20);
    timers.current.push(flick);

    const reveal = window.setTimeout(() => setPanelVisible(true), RAIN_DELAY);
    timers.current.push(reveal);

    bootLines.forEach((_, i) => {
      const t = window.setTimeout(() => {
        setVisibleCount(i + 1);
        setProgress(Math.round(((i + 1) / bootLines.length) * 100));
      }, RAIN_DELAY + 80 + i * 230);
      timers.current.push(t);
    });

    return () => timers.current.forEach(clearTimeout);
  }, [reduced, flicker]);

  const skip = () => {
    timers.current.forEach(clearTimeout);
    setPanelVisible(true);
    setVisibleCount(bootLines.length);
    setProgress(100);
  };

  return (
    <motion.div
      key="boot"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
      className="scanlines fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      {/* CRT flicker overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={flicker}
        className="pointer-events-none fixed inset-0 z-10 bg-black"
      />

      <AnimatePresence>
        {panelVisible && (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl"
          >
            <div className="overflow-hidden rounded-lg border border-matrix/25 bg-bg/60 shadow-glow backdrop-blur-xl">
              {/* header */}
              <div className="flex items-center justify-between border-b border-line bg-bg-panel/50 px-4 py-2.5">
                <span className="label-mono text-matrix/80">
                  secure-dev-os // boot
                </span>
                <Tooltip
                  content="No audio bundled — UI placeholder only"
                  side="left"
                >
                  <button
                    onClick={() => setSoundOn((s) => !s)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-dim transition-colors hover:text-matrix"
                    aria-label={soundOn ? "Mute (no audio)" : "Unmute (no audio)"}
                    aria-pressed={soundOn}
                  >
                    {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
                    {soundOn ? "SND ON" : "SND OFF"}
                  </button>
                </Tooltip>
              </div>

              {/* log body */}
              <div className="min-h-[260px] px-4 py-4 font-mono text-[12.5px] leading-relaxed">
                {bootLines.slice(0, visibleCount).map((line, i) => (
                  <BootLineView key={i} line={line} reduced={reduced} />
                ))}
                {!complete && !reduced && (
                  <span className="inline-block h-[14px] w-[8px] animate-blink bg-matrix align-middle" />
                )}
              </div>

              {/* progress + identity reveal */}
              <div className="border-t border-line px-4 py-3">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-ink-dim">
                  <span>SYSTEM INIT</span>
                  <span className="text-matrix">{progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-bg-elevated">
                  <motion.div
                    className="h-full bg-gradient-to-r from-matrix-dim to-matrix"
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "easeOut", duration: 0.25 }}
                  />
                </div>

                <AnimatePresence>
                  {complete && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                      className="mt-4"
                    >
                      <h1 className="font-mono text-xl font-bold text-ink text-glow sm:text-2xl">
                        {profile.name}
                      </h1>
                      <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.2em] text-matrix/80">
                        {profile.role}
                      </p>
                      <p className="mt-2 max-w-lg text-sm text-ink-dim">
                        {profile.tagline}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <GlowButton icon={ChevronRight} onClick={onEnter}>
                          Enter Dashboard
                        </GlowButton>
                        <Tooltip content="Skip straight to dashboard" side="top">
                          <GlowButton
                            variant="ghost"
                            icon={SkipForward}
                            onClick={onEnter}
                          >
                            Skip Intro
                          </GlowButton>
                        </Tooltip>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!complete && (
                  <button
                    onClick={skip}
                    className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-ink-faint transition-colors hover:text-matrix"
                  >
                    <SkipForward size={12} /> skip intro
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** A single boot log line that scrambles for 3 frames before resolving. */
function BootLineView({ line, reduced }: { line: string; reduced: boolean }) {
  const [text, setText] = useState(reduced ? line : scrambleText(line));
  const isAccess = line.startsWith("Access granted");

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      if (frame >= 3) {
        window.clearInterval(id);
        setText(line);
      } else {
        setText(scrambleText(line));
      }
    }, 55);
    return () => window.clearInterval(id);
  }, [line, reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      className={isAccess ? "mt-1 text-matrix text-glow" : "text-ink-dim"}
    >
      <span className="text-matrix/50">{"›"} </span>
      {text}
    </motion.div>
  );
}
