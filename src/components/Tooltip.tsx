import {
  cloneElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/utils/cn";

type Side = "top" | "bottom" | "left" | "right";

interface Props {
  content: ReactNode;
  side?: Side;
  delay?: number;
  /** Single focusable/hoverable element. */
  children: ReactElement;
  className?: string;
  /** Stretch the wrapper to full width (for block-level triggers). */
  block?: boolean;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), Math.max(min, max));

/**
 * Hover/focus tooltip rendered through a portal with fixed positioning. It
 * measures its own size and clamps within the viewport, so it is never clipped
 * by `overflow-hidden` ancestors and never spills off-screen.
 */
export function Tooltip({
  content,
  side = "top",
  delay = 400,
  children,
  className,
  block,
}: Props) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>();
  const id = useId();

  const show = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
    setPos(null);
  };

  // Measure trigger + tooltip, position by side, then clamp to viewport.
  useLayoutEffect(() => {
    if (!open) return;
    const compute = () => {
      const w = wrapRef.current;
      const t = tipRef.current;
      if (!w || !t) return;
      const r = w.getBoundingClientRect();
      const b = t.getBoundingClientRect();
      const gap = 8;
      const pad = 8;
      let top = 0;
      let left = 0;
      switch (side) {
        case "top":
          top = r.top - b.height - gap;
          left = r.left + r.width / 2 - b.width / 2;
          break;
        case "bottom":
          top = r.bottom + gap;
          left = r.left + r.width / 2 - b.width / 2;
          break;
        case "left":
          top = r.top + r.height / 2 - b.height / 2;
          left = r.left - b.width - gap;
          break;
        case "right":
          top = r.top + r.height / 2 - b.height / 2;
          left = r.right + gap;
          break;
      }
      left = clamp(left, pad, window.innerWidth - b.width - pad);
      top = clamp(top, pad, window.innerHeight - b.height - pad);
      setPos({ top, left });
    };
    compute();
    window.addEventListener("scroll", compute, true);
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute, true);
      window.removeEventListener("resize", compute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, side, content]);

  const trigger = cloneElement(children, {
    "aria-describedby": open ? id : undefined,
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
  });

  return (
    <span
      ref={wrapRef}
      className={cn("relative", block ? "flex w-full" : "inline-flex")}
    >
      {trigger}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.span
              ref={tipRef}
              role="tooltip"
              id={id}
              initial={{ opacity: 0 }}
              animate={{ opacity: pos ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              style={{
                position: "fixed",
                top: pos?.top ?? -9999,
                left: pos?.left ?? -9999,
              }}
              className={cn(
                "pointer-events-none z-[100] w-max max-w-[240px] rounded border border-matrix/30 bg-bg-panel/95 px-2.5 py-1.5 font-mono text-[11px] leading-snug text-ink shadow-glow backdrop-blur",
                className
              )}
            >
              {content}
            </motion.span>
          )}
        </AnimatePresence>,
        document.body
      )}
    </span>
  );
}
