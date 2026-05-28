import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { SectionId } from "@/data/terminalCommands";

export type MatrixIntensity = "off" | "low" | "high";

interface OSState {
  cursorMode: boolean;
  setCursorMode: (v: boolean | ((p: boolean) => boolean)) => void;
  /** User's saved preference (controls the TopBar toggle). */
  matrixIntensity: MatrixIntensity;
  setMatrixIntensity: (v: MatrixIntensity) => void;
  /** What the canvas should actually render: override ?? preference. */
  effectiveMatrix: MatrixIntensity;
  cycleMatrix: () => void;
  /** Transient override (boot/mantra/TUI) — null clears it. Not persisted. */
  setMatrixOverride: (v: MatrixIntensity | null) => void;
  /** Rain visibility, 0.1–1. Persisted. */
  matrixOpacity: number;
  setMatrixOpacity: (v: number) => void;
  scanlines: boolean;
  toggleScanlines: () => void;
  tuiMode: boolean;
  setTuiMode: (v: boolean | ((p: boolean) => boolean)) => void;
  focusedProject: string | null;
  setFocusedProject: (id: string | null) => void;
  navigate: (section: SectionId, project?: string) => void;
  registerNavigator: (fn: (section: SectionId) => void) => void;
}

const OSContext = createContext<OSState | null>(null);

export function OSProvider({ children }: { children: ReactNode }) {
  const [cursorMode, setCursorMode] = useLocalStorage<boolean>(
    "os.cursorMode",
    true
  );
  const [matrixIntensity, setMatrixIntensity] =
    useLocalStorage<MatrixIntensity>("os.matrix", "low");
  const [matrixOverride, setMatrixOverride] =
    useState<MatrixIntensity | null>(null);
  const [matrixOpacity, setMatrixOpacityRaw] = useLocalStorage<number>(
    "os.matrixOpacity",
    0.45
  );
  const setMatrixOpacity = useCallback(
    (v: number) => setMatrixOpacityRaw(Math.min(1, Math.max(0.1, v))),
    [setMatrixOpacityRaw]
  );
  const [scanlines, setScanlines] = useLocalStorage<boolean>(
    "os.scanlines",
    true
  );
  const [tuiMode, setTuiMode] = useState(false);
  const [focusedProject, setFocusedProject] = useState<string | null>(null);
  const [navigator, setNavigator] = useState<
    ((section: SectionId) => void) | null
  >(null);

  const cycleMatrix = useCallback(() => {
    setMatrixIntensity((prev) =>
      prev === "off" ? "low" : prev === "low" ? "high" : "off"
    );
  }, [setMatrixIntensity]);

  const toggleScanlines = useCallback(
    () => setScanlines((p) => !p),
    [setScanlines]
  );

  const registerNavigator = useCallback(
    (fn: (section: SectionId) => void) => setNavigator(() => fn),
    []
  );

  const navigate = useCallback(
    (section: SectionId, project?: string) => {
      if (project !== undefined) setFocusedProject(project);
      navigator?.(section);
    },
    [navigator]
  );

  const effectiveMatrix = matrixOverride ?? matrixIntensity;

  const value = useMemo<OSState>(
    () => ({
      cursorMode,
      setCursorMode,
      matrixIntensity,
      setMatrixIntensity,
      effectiveMatrix,
      cycleMatrix,
      setMatrixOverride,
      matrixOpacity,
      setMatrixOpacity,
      scanlines,
      toggleScanlines,
      tuiMode,
      setTuiMode,
      focusedProject,
      setFocusedProject,
      navigate,
      registerNavigator,
    }),
    [
      cursorMode,
      setCursorMode,
      matrixIntensity,
      setMatrixIntensity,
      effectiveMatrix,
      cycleMatrix,
      matrixOpacity,
      setMatrixOpacity,
      scanlines,
      toggleScanlines,
      tuiMode,
      focusedProject,
      navigate,
      registerNavigator,
    ]
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS(): OSState {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used within OSProvider");
  return ctx;
}
