import { useEffect, useRef, useState } from "react";
import { Zap, ZapOff, Minus, Plus } from "lucide-react";
import { useOS, type MatrixIntensity } from "@/hooks/useOS";
import { Tooltip } from "@/components/Tooltip";
import { cn } from "@/utils/cn";

const intensities: MatrixIntensity[] = ["off", "low", "high"];

export function MatrixControl() {
  const {
    matrixIntensity,
    setMatrixIntensity,
    matrixOpacity,
    setMatrixOpacity,
  } = useOS();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const on = matrixIntensity !== "off";
  const pct = Math.round(matrixOpacity * 100);

  return (
    <div ref={ref} className="relative inline-flex">
      <Tooltip content="Matrix rain: density & visibility" side="bottom">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Matrix rain settings"
          aria-expanded={open}
          aria-pressed={on}
          className={cn(
            "inline-flex items-center justify-center rounded border p-2 transition-colors",
            on
              ? "border-matrix/50 bg-matrix/10 text-matrix"
              : "border-line text-ink-dim hover:border-matrix/40 hover:text-ink"
          )}
        >
          {on ? <Zap size={15} /> : <ZapOff size={15} />}
        </button>
      </Tooltip>

      {open && (
        <div
          role="group"
          aria-label="Matrix rain settings"
          className="absolute right-0 top-full z-[80] mt-2 w-60 rounded-lg border border-matrix/25 bg-bg-panel/95 p-3.5 shadow-glow backdrop-blur-md"
        >
          <div className="label-mono mb-2 text-matrix/80">matrix rain</div>

          {/* density */}
          <span className="mb-1 block text-[11px] text-ink-dim">density</span>
          <div className="grid grid-cols-3 gap-1">
            {intensities.map((it) => (
              <button
                key={it}
                onClick={() => setMatrixIntensity(it)}
                aria-pressed={matrixIntensity === it}
                className={cn(
                  "rounded border px-2 py-1 font-mono text-[11px] uppercase tracking-wide transition-colors",
                  matrixIntensity === it
                    ? "border-matrix/60 bg-matrix/10 text-matrix"
                    : "border-line text-ink-dim hover:border-matrix/40 hover:text-ink"
                )}
              >
                {it}
              </button>
            ))}
          </div>

          {/* visibility */}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[11px] text-ink-dim">visibility</span>
            <span className="font-mono text-[11px] text-matrix">{pct}%</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <button
              onClick={() => setMatrixOpacity(matrixOpacity - 0.1)}
              disabled={!on}
              aria-label="Decrease rain visibility"
              className="rounded border border-line p-1 text-ink-dim transition-colors hover:border-matrix/40 hover:text-matrix disabled:opacity-40"
            >
              <Minus size={13} />
            </button>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={matrixOpacity}
              disabled={!on}
              onChange={(e) => setMatrixOpacity(Number(e.target.value))}
              aria-label="Matrix rain visibility"
              className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-bg-elevated accent-matrix disabled:opacity-40"
            />
            <button
              onClick={() => setMatrixOpacity(matrixOpacity + 0.1)}
              disabled={!on}
              aria-label="Increase rain visibility"
              className="rounded border border-line p-1 text-ink-dim transition-colors hover:border-matrix/40 hover:text-matrix disabled:opacity-40"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
