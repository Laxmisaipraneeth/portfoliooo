import { useCallback, useEffect, useRef, useState } from "react";
import {
  commandSpecs,
  getCommand,
  type SectionId,
} from "@/data/terminalCommands";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { resume } from "@/data/resume";
import { EMAIL, RESUME_URL, getSocial } from "@/data/socialLinks";
import { useOS } from "@/hooks/useOS";
import { openExternal } from "@/utils/clipboard";

export type LineTone = "input" | "output" | "ok" | "warn" | "error" | "muted";

export interface TerminalLine {
  id: number;
  tone: LineTone;
  text: string;
}

let lineId = 0;
const makeLine = (tone: LineTone, text: string): TerminalLine => ({
  id: lineId++,
  tone,
  text,
});

const welcome: TerminalLine[] = [
  makeLine("muted", "secure-dev-os v1.0.0 — interactive shell"),
  makeLine("muted", 'Type "help" for available commands.'),
];

const BOX_W = 37;
const boxBorder = (l: string, r: string) => `${l}${"─".repeat(BOX_W)}${r}`;
const boxRow = (content: string) =>
  `│ ${content}${" ".repeat(Math.max(0, BOX_W - content.length - 1))}│`;

/** Full case-file rendered as terminal lines (used in full-screen TUI). */
function caseFileLines(p: Project): TerminalLine[] {
  const out: TerminalLine[] = [];
  out.push(makeLine("ok", `${p.caseId} // ${p.title}`));
  out.push(makeLine("muted", `  ${p.classification}`));
  out.push(makeLine("output", "PROBLEM"));
  out.push(makeLine("muted", `  ${p.problem}`));
  out.push(makeLine("output", "ARCHITECTURE"));
  p.architecture.forEach((a) => out.push(makeLine("muted", `  • ${a}`)));
  out.push(makeLine("output", "HIGHLIGHTS"));
  p.highlights.forEach((h) => out.push(makeLine("muted", `  ▸ ${h}`)));
  out.push(makeLine("output", "METRICS"));
  p.metrics.forEach((m) =>
    out.push(makeLine("muted", `  ${m.label}: ${m.value}`))
  );
  out.push(makeLine("output", "TECH"));
  out.push(makeLine("muted", `  ${p.tech.join(", ")}`));
  out.push(makeLine("ok", `→ github: ${p.github}`));
  return out;
}

export interface SelectItem {
  id: string;
  caseId: string;
  title: string;
  subtitle: string;
}

const projectItems: SelectItem[] = projects.map((p) => ({
  id: p.id,
  caseId: p.caseId,
  title: p.title,
  subtitle: p.subtitle,
}));

export function useTerminal() {
  const { navigate, cycleMatrix, toggleScanlines, tuiMode, setTuiMode } =
    useOS();
  const [lines, setLines] = useState<TerminalLine[]>(welcome);
  const history = useRef<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [selectIndex, setSelectIndex] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    },
    []
  );

  const push = useCallback((newLines: TerminalLine[]) => {
    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const runScan = useCallback(() => {
    const steps = [
      "checking backend modules ......... [ OK ]",
      "checking gRPC services ........... [ OK ]",
      "checking DB indexes .............. [ OK ]",
      "checking AI pipelines ............ [ OK ]",
      "─────────────────────────────────────",
      "tenants: 50+ │ p99 Δ: -30% │ accuracy: 93%+",
    ];
    steps.forEach((line, i) => {
      const t = window.setTimeout(() => {
        const tone: LineTone =
          i === steps.length - 1 ? "ok" : i === steps.length - 2 ? "muted" : "muted";
        push([makeLine(tone, `  ${line}`)]);
      }, 200 * (i + 1));
      timers.current.push(t);
    });
  }, [push]);

  const runCommand = useCallback(
    (raw: string) => {
      const input = raw.trim();
      const echoed = makeLine("input", `$ ${input || ""}`);
      if (!input) {
        push([echoed]);
        return;
      }
      history.current.push(input);
      setHistoryIndex(-1);
      setSelectIndex(null);

      const [name] = input.toLowerCase().split(/\s+/);

      // TUI control commands (not listed in help)
      if (name === "exit" || name === "quit") {
        push([echoed, makeLine("ok", "closing terminal session…")]);
        window.setTimeout(() => setTuiMode(false), 160);
        return;
      }

      const spec = getCommand(name);

      if (!spec) {
        push([
          echoed,
          makeLine("error", `command not found: ${name}`),
          makeLine("muted", 'Type "help" to list available commands.'),
        ]);
        return;
      }

      const out: TerminalLine[] = [echoed];

      switch (spec.name) {
        case "help": {
          out.push(makeLine("output", "AVAILABLE COMMANDS"));
          commandSpecs
            .filter((c) => !c.hidden)
            .forEach((c) =>
              out.push(
                makeLine("muted", `  ${c.name.padEnd(28)} ${c.description}`)
              )
            );
          out.push(makeLine("muted", `  ${"exit".padEnd(28)} Leave full-screen terminal`));
          break;
        }
        case "whoami": {
          out.push(makeLine("output", `  ${boxBorder("┌", "┐")}`));
          out.push(makeLine("ok", `  ${boxRow(profile.name)}`));
          out.push(
            makeLine(
              "output",
              `  ${boxRow(`${profile.role} // ${profile.location.split(",")[0]}`)}`
            )
          );
          out.push(
            makeLine("muted", `  ${boxRow("Backend · Distributed · AI/CV")}`)
          );
          out.push(makeLine("output", `  ${boxBorder("└", "┘")}`));
          out.push(makeLine("muted", "→ opening profile module"));
          break;
        }
        case "skills": {
          skillGroups.forEach((g) =>
            out.push(
              makeLine(
                "output",
                `  ${g.category}: ${g.skills.map((s) => s.name).join(", ")}`
              )
            )
          );
          out.push(makeLine("muted", "→ opening capability matrix"));
          break;
        }
        case "projects": {
          out.push(makeLine("output", "PROJECT ARCHIVE — browse mode"));
          out.push(
            makeLine("muted", "  ↑/↓ to browse · Enter to open · Esc to cancel")
          );
          push(out);
          setSelectIndex(0);
          if (!tuiMode) window.setTimeout(() => navigate("projects"), 120);
          return;
        }
        case "experience": {
          if (tuiMode) {
            out.push(makeLine("output", "SYSTEM EVENT LOG"));
            experience.forEach((e) => {
              out.push(makeLine("ok", `  ${e.timestamp}`));
              out.push(makeLine("muted", `    ${e.summary}`));
            });
          } else {
            out.push(
              makeLine("output", "→ opening experience log (system events)")
            );
          }
          break;
        }
        case "resume": {
          if (tuiMode) {
            out.push(makeLine("ok", `${resume.name} — résumé`));
            out.push(makeLine("muted", `  ${resume.summary}`));
            out.push(makeLine("output", "SKILLS"));
            resume.skills.forEach((s) =>
              out.push(makeLine("muted", `  ${s.label}: ${s.value}`))
            );
            out.push(makeLine("ok", `→ resume: ${RESUME_URL}`));
          } else {
            out.push(makeLine("output", "→ opening resume module"));
          }
          break;
        }
        case "contact": {
          if (tuiMode) {
            out.push(makeLine("output", "TRANSMISSION CHANNELS"));
            out.push(makeLine("muted", `  email: ${EMAIL}`));
            out.push(makeLine("ok", `→ github: ${getSocial("github")?.href}`));
            out.push(
              makeLine("ok", `→ linkedin: ${getSocial("linkedin")?.href}`)
            );
          } else {
            out.push(makeLine("output", "→ opening transmission module"));
          }
          break;
        }
        case "scan":
        case "diagnostics": {
          out.push(makeLine("ok", "running system diagnostics…"));
          push(out);
          runScan();
          return;
        }
        case "matrix": {
          cycleMatrix();
          out.push(makeLine("ok", "matrix rain intensity cycled."));
          break;
        }
        case "retro": {
          toggleScanlines();
          out.push(makeLine("ok", "retro scanline overlay toggled."));
          break;
        }
        case "clear": {
          setLines([]);
          return;
        }
        default: {
          // kind-driven handling for project & external commands
          if (spec.kind === "external" && spec.url) {
            openExternal(spec.url);
            out.push(makeLine("ok", `opening ${spec.url}`));
          } else if (spec.kind === "project") {
            const p = projects.find((pr) => pr.command === spec.project);
            if (p) {
              out.push(makeLine("ok", `decrypting ${p.caseId}: ${p.title}`));
              if (tuiMode) {
                // full case file inline — no dashboard redirect in TUI
                out.push(...caseFileLines(p));
              } else {
                out.push(
                  makeLine("muted", `→ focusing case file ${p.command}`)
                );
                out.push(makeLine("ok", `→ github: ${p.github}`));
              }
            }
          } else {
            out.push(makeLine("output", spec.description));
          }
        }
      }

      push(out);

      // Scroll the dashboard only when NOT in full-screen TUI.
      if (spec.section && !tuiMode) {
        const section = spec.section as SectionId;
        window.setTimeout(() => navigate(section, spec.project), 120);
      }
    },
    [push, navigate, cycleMatrix, toggleScanlines, tuiMode, setTuiMode, runScan]
  );

  const selectMove = useCallback((dir: 1 | -1) => {
    setSelectIndex((i) =>
      i === null ? i : (i + dir + projectItems.length) % projectItems.length
    );
  }, []);

  const selectSet = useCallback((i: number) => setSelectIndex(i), []);

  const selectConfirm = useCallback(
    (override?: number) => {
      const idx = override ?? selectIndex;
      if (idx === null || idx === undefined) return;
      const item = projectItems[idx];
      const full = projects.find((p) => p.id === item.id);
      setSelectIndex(null);
      if (tuiMode && full) {
        // render the case file inline rather than leaving the TUI
        push([makeLine("input", `$ open ${item.id}`), ...caseFileLines(full)]);
      } else {
        push([makeLine("ok", `opening ${item.caseId}: ${item.title}`)]);
        window.setTimeout(() => navigate("projects", item.id), 120);
      }
    },
    [selectIndex, tuiMode, navigate, push]
  );

  const selectCancel = useCallback(() => {
    setSelectIndex(null);
    push([makeLine("muted", "browse cancelled")]);
  }, [push]);

  const recall = useCallback(
    (dir: 1 | -1): string | null => {
      const h = history.current;
      if (h.length === 0) return null;
      let next: number;
      if (historyIndex === -1) {
        next = dir === -1 ? h.length - 1 : -1;
      } else {
        next = historyIndex + dir;
      }
      if (next < 0) {
        setHistoryIndex(-1);
        return "";
      }
      if (next >= h.length) {
        setHistoryIndex(-1);
        return "";
      }
      setHistoryIndex(next);
      return h[next];
    },
    [historyIndex]
  );

  const complete = useCallback((partial: string): string | null => {
    if (!partial) return null;
    const matches = commandSpecs
      .map((c) => c.name)
      .filter((n) => n.startsWith(partial.toLowerCase()));
    return matches.length === 1 ? matches[0] : null;
  }, []);

  return {
    lines,
    runCommand,
    recall,
    complete,
    selectIndex,
    selectItems: projectItems,
    selectMove,
    selectSet,
    selectConfirm,
    selectCancel,
  };
}
