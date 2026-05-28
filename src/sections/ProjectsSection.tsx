import { forwardRef, useMemo, useState } from "react";
import { Search, FolderSearch } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { ProjectCard } from "./projects/ProjectCard";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { useOS } from "@/hooks/useOS";
import { cn } from "@/utils/cn";

export const ProjectsSection = forwardRef<HTMLElement>((_props, ref) => {
  const { focusedProject } = useOS();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ProjectCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat =
        active === "All" || p.categories.includes(active as ProjectCategory);
      const matchQuery =
        !q ||
        [p.title, p.subtitle, p.problem, ...p.tech, ...p.highlights]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
  }, [query, active]);

  return (
    <SectionShell
      ref={ref}
      id="projects"
      index="03 / ARCHIVE"
      title="Project Archive"
      subtitle="Classified case files. Search, filter, and expand a record to decrypt full details."
    >
      {/* controls */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search case files…"
            aria-label="Search projects"
            className="w-full rounded border border-line bg-bg-elevated/50 py-2 pl-9 pr-3 font-mono text-xs text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-matrix/50"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {(["All", ...projectCategories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide transition-colors",
                active === c
                  ? "border-matrix/60 bg-matrix/10 text-matrix"
                  : "border-line text-ink-dim hover:border-matrix/40 hover:text-ink"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel flex flex-col items-center gap-2 py-12 text-center">
          <FolderSearch size={28} className="text-ink-faint" />
          <p className="font-mono text-sm text-ink-dim">
            no case files match the current query
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              focused={focusedProject === p.id}
              onboardId={i === 0 ? "project-first" : undefined}
            />
          ))}
        </div>
      )}
    </SectionShell>
  );
});

ProjectsSection.displayName = "ProjectsSection";
