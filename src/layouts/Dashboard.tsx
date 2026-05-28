import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { TerminalSquare } from "lucide-react";
import { TopBar } from "./TopBar";
import { NavRail } from "@/components/NavRail";
import { Terminal } from "@/terminal/Terminal";
import { TUIOverlay } from "@/terminal/TUIOverlay";
import { OnboardingHints } from "@/components/OnboardingHints";
import { ProfileSection } from "@/sections/ProfileSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ResumeSection } from "@/sections/ResumeSection";
import { ContactSection } from "@/sections/ContactSection";
import { useOS } from "@/hooks/useOS";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { SectionId } from "@/data/terminalCommands";
import { cn } from "@/utils/cn";

const SECTION_ORDER: SectionId[] = [
  "profile",
  "skills",
  "projects",
  "experience",
  "resume",
  "contact",
];

export function Dashboard() {
  const { registerNavigator, scanlines, tuiMode, setTuiMode } = useOS();
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<SectionId>("profile");

  const refs = useRef<Record<SectionId, HTMLElement | null>>({
    profile: null,
    skills: null,
    projects: null,
    experience: null,
    resume: null,
    contact: null,
  });

  const setRef = useCallback(
    (id: SectionId) => (el: HTMLElement | null) => {
      refs.current[id] = el;
    },
    []
  );

  const scrollTo = useCallback(
    (id: SectionId) => {
      refs.current[id]?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      setActive(id);
    },
    [reduced]
  );

  useEffect(() => {
    registerNavigator((section) => scrollTo(section));
  }, [registerNavigator, scrollTo]);

  // active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    SECTION_ORDER.forEach((id) => {
      const el = refs.current[id];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const sections = useMemo(
    () => (
      <>
        <ProfileSection ref={setRef("profile")} />
        <SkillsSection ref={setRef("skills")} />
        <ProjectsSection ref={setRef("projects")} />
        <ExperienceSection ref={setRef("experience")} />
        <ResumeSection ref={setRef("resume")} />
        <ContactSection ref={setRef("contact")} />
      </>
    ),
    [setRef]
  );

  return (
    <div className={cn("min-h-screen", scanlines && "scanlines")}>
      <TopBar />

      <div className="mx-auto max-w-[1500px] px-4 py-5">
        {isMobile ? (
          <div className="space-y-4">
            <NavRail active={active} onNavigate={scrollTo} />
            <main>{sections}</main>
          </div>
        ) : (
          <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-5">
            {/* left rail */}
            <aside className="sticky top-[64px] flex h-[calc(100vh-84px)] flex-col gap-4">
              <NavRail active={active} onNavigate={scrollTo} />
              <div className="min-h-0 flex-1">
                <Terminal
                  className="h-full"
                  onExpand={() => setTuiMode(true)}
                />
              </div>
            </aside>

            {/* content */}
            <main className="min-w-0">{sections}</main>
          </div>
        )}
      </div>

      <footer className="border-t border-line py-5 text-center font-mono text-[11px] text-ink-faint">
        secure-dev-os // built with react · vite · canvas · framer-motion
      </footer>

      {/* mobile floating shell trigger → opens full-screen TUI */}
      {isMobile && !tuiMode && (
        <button
          onClick={() => setTuiMode(true)}
          aria-label="Open full-screen terminal"
          className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full border border-matrix/50 bg-bg-panel/90 px-4 py-2.5 font-mono text-xs text-matrix shadow-glow backdrop-blur"
        >
          <TerminalSquare size={15} /> shell
        </button>
      )}

      <AnimatePresence>{tuiMode && <TUIOverlay />}</AnimatePresence>

      <OnboardingHints />
    </div>
  );
}
