import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useOS } from "@/hooks/useOS";

interface Props {
  onDone: () => void;
}

interface Verse {
  sanskrit: string;
  translation: string;
}

const verses: Verse[] = [
  { sanskrit: "असतो मा सद्गमय ।", translation: "Lead me from the unreal to the real." },
  { sanskrit: "तमसो मा ज्योतिर्गमय ।", translation: "Lead me from darkness to light." },
  { sanskrit: "मृत्योर्मा अमृतं गमय ॥", translation: "Lead me from death to immortality." },
];

export function MantraTransition({ onDone }: Props) {
  const reduced = useReducedMotion();
  const { setMatrixOverride } = useOS();
  const [activeIndex, setActiveIndex] = useState(0);
  const [allDone, setAllDone] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  // Crank the matrix to full intensity for this moment; restore on exit.
  useEffect(() => {
    setMatrixOverride("high");
    return () => setMatrixOverride(null);
  }, [setMatrixOverride]);

  // Reduced motion: show everything, brief pause, done.
  useEffect(() => {
    if (!reduced) return;
    setActiveIndex(verses.length - 1);
    setAllDone(true);
    const t = window.setTimeout(finish, 1000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Skip affordance fades in after a beat.
  useEffect(() => {
    const t = window.setTimeout(() => setShowSkip(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  // Any key / tap skips — but attach slightly later so the click that
  // entered this phase can't instantly dismiss it.
  useEffect(() => {
    const skip = () => finish();
    const attach = window.setTimeout(() => {
      window.addEventListener("keydown", skip);
      window.addEventListener("pointerdown", skip);
    }, 350);
    return () => {
      window.clearTimeout(attach);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After all lines visible, hold then fade out.
  useEffect(() => {
    if (!allDone || reduced) return;
    const t = window.setTimeout(finish, 800 + 600);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDone, reduced]);

  return (
    <motion.div
      key="mantra"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg px-6"
    >
      <div className="w-full max-w-xl text-center">
        {verses.map((v, i) => (
          <VerseLine
            key={i}
            verse={v}
            active={i <= activeIndex}
            reduced={reduced}
            onTyped={() => {
              if (i < verses.length - 1) setActiveIndex((prev) => Math.max(prev, i + 1));
              else setAllDone(true);
            }}
          />
        ))}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: allDone ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="mt-6 text-right font-mono text-[10px] text-ink-faint"
        >
          — Brihadaranyaka Upanishad, 1.3.28
        </motion.p>
      </div>

      <motion.button
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: showSkip ? 1 : 0 }}
        className="absolute bottom-5 right-5 font-mono text-[11px] text-ink-faint transition-colors hover:text-matrix"
      >
        skip ›
      </motion.button>
    </motion.div>
  );
}

function VerseLine({
  verse,
  active,
  reduced,
  onTyped,
}: {
  verse: Verse;
  active: boolean;
  reduced: boolean;
  onTyped: () => void;
}) {
  const { output, done } = useTypewriter(verse.sanskrit, {
    speed: 40,
    enabled: active && !reduced,
    onDone: onTyped,
  });

  // When reduced motion, useTypewriter returns full text + done immediately,
  // but only fire onTyped once it is genuinely active.
  useEffect(() => {
    if (reduced && active) onTyped();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, active]);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="mb-5"
    >
      <p
        className="font-deva text-matrix text-glow"
        style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", letterSpacing: "0.05em" }}
      >
        {active ? output : " "}
      </p>
      <p
        className="mt-1 font-mono text-xs italic text-ink-dim"
        style={{
          opacity: (reduced ? active : done) ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      >
        {verse.translation}
      </p>
    </motion.div>
  );
}
