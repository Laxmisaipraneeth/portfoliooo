import { useOS } from "@/hooks/useOS";
import { Tooltip } from "@/components/Tooltip";
import { cn } from "@/utils/cn";

/** Terminal mode toggle: Terminal On (blinking cursor) vs Cursor Off. */
export function CursorToggle() {
  const { cursorMode, setCursorMode } = useOS();
  return (
    <div
      className="inline-flex items-center gap-1 rounded border border-line bg-bg-elevated/60 p-0.5"
      role="group"
      aria-label="Terminal cursor mode"
    >
      <Tooltip content="Shows a blinking block cursor in the input" side="bottom">
        <button
          onClick={() => setCursorMode(true)}
          aria-pressed={cursorMode}
          className={cn(
            "rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
            cursorMode
              ? "bg-matrix/15 text-matrix"
              : "text-ink-dim hover:text-ink"
          )}
        >
          Terminal On
        </button>
      </Tooltip>
      <Tooltip content="Hides cursor — all commands still work" side="bottom">
        <button
          onClick={() => setCursorMode(false)}
          aria-pressed={!cursorMode}
          className={cn(
            "rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
            !cursorMode
              ? "bg-matrix/15 text-matrix"
              : "text-ink-dim hover:text-ink"
          )}
        >
          Cursor Off
        </button>
      </Tooltip>
    </div>
  );
}
