import { useEffect, useRef, useState } from "react";

/** Live session uptime counter, HH:MM:SS. */
export function Uptime() {
  const start = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setElapsed(Date.now() - start.current),
      1000
    );
    return () => window.clearInterval(id);
  }, []);

  const total = Math.floor(elapsed / 1000);
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");

  return (
    <span className="font-mono text-matrix tabular-nums">
      {h}:{m}:{s}
    </span>
  );
}
