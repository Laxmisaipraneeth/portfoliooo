import { useEffect, useRef, useState } from "react";

interface Options {
  speed?: number;
  startDelay?: number;
  enabled?: boolean;
  onDone?: () => void;
}

export function useTypewriter(text: string, opts: Options = {}) {
  const { speed = 28, startDelay = 0, enabled = true, onDone } = opts;
  const [output, setOutput] = useState(enabled ? "" : text);
  const [done, setDone] = useState(!enabled);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!enabled) {
      // Show full text immediately, but do NOT fire onDone — disabled lines
      // are inert; only an actually-completed typing pass should signal done.
      setOutput(text);
      setDone(false);
      return;
    }
    setOutput("");
    setDone(false);
    let i = 0;
    let timer: number;
    let interval: number;

    const start = () => {
      interval = window.setInterval(() => {
        i += 1;
        setOutput(text.slice(0, i));
        if (i >= text.length) {
          window.clearInterval(interval);
          setDone(true);
          onDoneRef.current?.();
        }
      }, speed);
    };

    timer = window.setTimeout(start, startDelay);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [text, speed, startDelay, enabled]);

  return { output, done };
}
