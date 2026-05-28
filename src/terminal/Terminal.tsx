import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { TerminalSquare, Eraser, Maximize2, Keyboard } from "lucide-react";
import { useTerminal, type TerminalLine } from "./useTerminal";
import { CursorToggle } from "./CursorToggle";
import { Tooltip } from "@/components/Tooltip";
import { StatusDot } from "@/components/StatusDot";
import { Uptime } from "@/components/Uptime";
import { useOS } from "@/hooks/useOS";
import { cn } from "@/utils/cn";

const toneClass: Record<TerminalLine["tone"], string> = {
  input: "text-ink",
  output: "text-matrix/90",
  ok: "text-matrix",
  warn: "text-warn",
  error: "text-danger",
  muted: "text-ink-dim",
};

/** Curated click-to-run commands surfaced as a quick-nav bar. */
const QUICK_NAV = [
  "help",
  "whoami",
  "skills",
  "projects",
  "experience",
  "resume",
  "contact",
  "scan",
] as const;

interface Props {
  className?: string;
  /** Command to run once on mount (e.g. "help" in TUI). */
  autoRun?: string;
  /** When provided, renders an expand-to-TUI button in the header. */
  onExpand?: () => void;
  autoFocus?: boolean;
}

export function Terminal({ className, autoRun, onExpand, autoFocus }: Props) {
  const {
    lines,
    runCommand,
    recall,
    complete,
    selectIndex,
    selectItems,
    selectMove,
    selectSet,
    selectConfirm,
    selectCancel,
  } = useTerminal();
  const { cursorMode } = useOS();
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ran = useRef(false);
  const selecting = selectIndex !== null;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, selectIndex]);

  useEffect(() => {
    if (autoRun && !ran.current) {
      ran.current = true;
      runCommand(autoRun);
    }
    if (autoFocus) inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Project browse mode: arrows move, Enter opens, Esc cancels.
    if (selecting) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectMove(1);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        selectMove(-1);
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        selectConfirm();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        selectCancel();
        return;
      }
    }

    if (e.key === "Enter") {
      runCommand(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = recall(-1);
      if (prev !== null) setValue(prev);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = recall(1);
      if (next !== null) setValue(next);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = complete(value);
      if (m) setValue(m);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-line bg-bg-soft/90 shadow-panel backdrop-blur",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line bg-bg-panel/80 px-3 py-2">
        <div className="flex items-center gap-2">
          <TerminalSquare size={14} className="text-matrix" />
          <span className="label-mono text-matrix/80">shell</span>
        </div>
        {onExpand && (
          <Tooltip content="Expand terminal to full screen" side="bottom">
            <button
              onClick={onExpand}
              aria-label="Expand terminal to full screen"
              className="inline-flex items-center gap-1 rounded border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-dim transition-colors hover:border-matrix/40 hover:text-matrix"
            >
              <Maximize2 size={11} /> TUI
            </button>
          </Tooltip>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5">
        <span className="label-mono">cursor</span>
        <CursorToggle />
      </div>

      {/* quick navigation — click to run a command */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-line px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="label-mono shrink-0 pr-0.5">go</span>
        {QUICK_NAV.map((cmd) => (
          <button
            key={cmd}
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="shrink-0 rounded border border-line bg-bg-elevated/50 px-2 py-0.5 font-mono text-[11px] text-ink-dim transition-colors hover:border-matrix/50 hover:text-matrix"
          >
            {cmd}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="min-h-[200px] flex-1 overflow-y-auto px-3 py-2.5 font-mono text-[12.5px] leading-relaxed"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line) => (
          <TerminalLineView key={line.id} line={line} />
        ))}

        {selecting && (
          <div className="my-1.5 overflow-hidden rounded border border-matrix/30 bg-matrix/[0.04]">
            {selectItems.map((item, i) => {
              const on = i === selectIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => selectSet(i)}
                  onClick={() => selectConfirm(i)}
                  className={cn(
                    "flex w-full items-baseline gap-2 px-2.5 py-1.5 text-left font-mono text-[12px] transition-colors",
                    on ? "bg-matrix/15 text-matrix" : "text-ink-dim hover:bg-white/[0.03]"
                  )}
                >
                  <span className="w-3 shrink-0">{on ? "▸" : " "}</span>
                  <span className="shrink-0 text-matrix/60">{item.caseId}</span>
                  <span className="truncate text-ink">{item.title}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-1 flex items-center gap-1.5">
          <span className="select-none text-matrix">$</span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command input"
              className="w-full bg-transparent font-mono text-[12.5px] text-ink caret-transparent outline-none placeholder:text-ink-faint"
              placeholder="type a command…"
            />
            {cursorMode && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 h-[15px] w-[7px] -translate-y-1/2 animate-blink bg-matrix"
                style={{ left: `${value.length}ch` }}
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-1.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-dim">
          <StatusDot tone="ok" />
          <span className="text-matrix/80">ONLINE</span>
          <span className="text-ink-faint">·</span>
          <Uptime />
        </span>
        <div className="flex items-center gap-2.5">
          <Tooltip content="↑↓ history · Tab autocomplete · Enter run" side="top">
            <button
              aria-label="Keyboard shortcuts"
              className="text-ink-dim transition-colors hover:text-matrix"
            >
              <Keyboard size={13} />
            </button>
          </Tooltip>
          <button
            onClick={() => {
              runCommand("clear");
              inputRef.current?.focus();
            }}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-dim transition-colors hover:text-matrix"
            aria-label="Clear terminal"
          >
            <Eraser size={12} /> clear
          </button>
        </div>
      </div>
    </div>
  );
}

const LINK_RE = /^(→ [\w-]+:\s+)(\S+)$/;

function TerminalLineView({ line }: { line: TerminalLine }) {
  const m = line.tone === "ok" ? line.text.match(LINK_RE) : null;
  if (m && (m[2].startsWith("http") || m[2].startsWith("/"))) {
    const [, label, url] = m;
    return (
      <div className="whitespace-pre-wrap break-words text-matrix">
        {label}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-dotted underline-offset-2 hover:text-matrix-glow"
        >
          {url} [open ↗]
        </a>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "whitespace-pre-wrap break-words",
        toneClass[line.tone]
      )}
    >
      {line.text}
    </div>
  );
}
