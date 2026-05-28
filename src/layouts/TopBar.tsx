import { useEffect } from "react";
import { ScanLine, Github, Linkedin, SquareTerminal } from "lucide-react";
import { useOS } from "@/hooks/useOS";
import { StatusDot } from "@/components/StatusDot";
import { Tooltip } from "@/components/Tooltip";
import { MatrixControl } from "./MatrixControl";
import { getSocial } from "@/data/socialLinks";
import { openExternal } from "@/utils/clipboard";
import { cn } from "@/utils/cn";

export function TopBar() {
  const { scanlines, toggleScanlines, tuiMode, setTuiMode } = useOS();
  const gh = getSocial("github")!;
  const li = getSocial("linkedin")!;

  // Global "T" shortcut to open the TUI (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "t" || e.metaKey || e.ctrlKey || e.altKey)
        return;
      const el = document.activeElement;
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable);
      if (typing || tuiMode) return;
      e.preventDefault();
      setTuiMode(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tuiMode, setTuiMode]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <StatusDot tone="ok" />
          <span className="font-mono text-sm font-bold tracking-tight text-ink">
            secure<span className="text-matrix">-dev-</span>os
          </span>
          <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
            // bairi laxmi sai praneeth
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Tooltip content="Full-screen terminal mode — keyboard shortcut: T" side="bottom">
            <button
              data-onboard="tui"
              onClick={() => setTuiMode(true)}
              aria-label="Open full-screen terminal (shortcut T)"
              className="inline-flex items-center gap-1.5 rounded border border-matrix/40 bg-matrix/5 px-2.5 py-2 font-mono text-[11px] uppercase tracking-wider text-matrix transition-colors hover:bg-matrix/10 hover:shadow-glow"
            >
              <SquareTerminal size={14} /> TUI
            </button>
          </Tooltip>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <MatrixControl />
          <Tooltip content="Toggle CRT scanline overlay" side="bottom">
            <IconToggle
              active={scanlines}
              onClick={toggleScanlines}
              label="Toggle scanline overlay"
            >
              <ScanLine size={15} />
            </IconToggle>
          </Tooltip>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <Tooltip content="Open GitHub profile" side="bottom">
            <IconToggle onClick={() => openExternal(gh.href)} label="Open GitHub">
              <Github size={15} />
            </IconToggle>
          </Tooltip>
          <Tooltip content="Open LinkedIn profile" side="bottom">
            <IconToggle
              onClick={() => openExternal(li.href)}
              label="Open LinkedIn"
            >
              <Linkedin size={15} />
            </IconToggle>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}

function IconToggle({
  children,
  active,
  onClick,
  label,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center justify-center rounded border p-2 transition-colors",
        active
          ? "border-matrix/50 bg-matrix/10 text-matrix"
          : "border-line text-ink-dim hover:border-matrix/40 hover:text-ink"
      )}
    >
      {children}
    </button>
  );
}
