import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { matrixGlyphs } from "@/data/matrixGlyphs";
import type { MatrixIntensity } from "@/hooks/useOS";

interface Props {
  intensity: MatrixIntensity;
  /** Canvas element opacity, 0–1 (visibility control). */
  opacity?: number;
}

/**
 * Matrix digital rain seeded from Sanskrit mantra glyphs. Honors
 * reduced-motion (single static frame) and throttles density on mobile.
 */
export function MatrixRain({ intensity, opacity = 0.45 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (intensity === "off") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const fontSize = isMobile ? 16 : 18;
    // Devanagari clusters are wider/taller than monospace latin — give room.
    const cellW = fontSize * 1.25;
    const cellH = fontSize * 1.45;
    const fontStr = `${fontSize}px "Noto Sans Devanagari", "JetBrains Mono", monospace`;

    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];

    const baseAlpha = intensity === "high" ? 0.55 : 0.38;
    const fade = intensity === "high" ? 0.06 : 0.085;

    const glyph = () =>
      matrixGlyphs[Math.floor(Math.random() * matrixGlyphs.length)] ?? "अ";

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.floor(w / cellW);
      drops = new Array(columns)
        .fill(0)
        .map(() => Math.floor((Math.random() * h) / cellH));
      speeds = new Array(columns).fill(0).map(() => 0.4 + Math.random() * 0.7);
      ctx.fillStyle = "#05070a";
      ctx.fillRect(0, 0, w, h);
    };

    const drawFrame = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.fillStyle = `rgba(5, 7, 10, ${fade})`;
      ctx.fillRect(0, 0, w, h);
      ctx.font = fontStr;
      ctx.textBaseline = "top";

      for (let i = 0; i < columns; i++) {
        const x = i * cellW;
        const y = drops[i] * cellH;

        // leading glyph brighter, faint trailing glyph above it
        ctx.fillStyle = `rgba(120, 255, 170, ${baseAlpha})`;
        ctx.fillText(glyph(), x, y);
        ctx.fillStyle = `rgba(57, 255, 117, ${baseAlpha * 0.4})`;
        ctx.fillText(glyph(), x, y - cellH);

        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += speeds[i];
      }
    };

    let raf = 0;
    let last = 0;
    let cancelled = false;
    const targetFps = isMobile ? 24 : 32;
    const frameInterval = 1000 / targetFps;

    const begin = () => {
      if (cancelled) return;
      resize();
      window.addEventListener("resize", resize);
      if (reduced) {
        drawFrame();
        return;
      }
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (now - last < frameInterval) return;
        last = now;
        drawFrame();
      };
      raf = requestAnimationFrame(loop);
    };

    // Ensure the Devanagari font is ready before drawing, else glyphs tofu.
    const fontsApi = (
      document as unknown as {
        fonts?: { load?: (f: string) => Promise<unknown> };
      }
    ).fonts;
    if (fontsApi?.load) {
      fontsApi.load(`${fontSize}px "Noto Sans Devanagari"`).then(begin, begin);
    } else {
      begin();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [intensity, reduced, isMobile]);

  if (intensity === "off") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-300"
      style={{ opacity }}
    />
  );
}
