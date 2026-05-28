import { MatrixRain } from "./MatrixRain";
import { useOS } from "@/hooks/useOS";

/** Composite background: radial vignette + grid + matrix rain. */
export function Backdrop() {
  const { effectiveMatrix, matrixOpacity } = useOS();
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-bg"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-grid opacity-60"
      />
      <MatrixRain intensity={effectiveMatrix} opacity={matrixOpacity} />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, transparent 40%, rgba(5,7,10,0.55) 78%, #05070a 100%)",
        }}
      />
    </>
  );
}
