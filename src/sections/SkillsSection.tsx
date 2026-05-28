import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionShell } from "@/components/SectionShell";
import { skillGroups, type Skill } from "@/data/skills";
import { getProject } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/utils/cn";

function SignalBars({ level }: { level: number }) {
  const bars = 10;
  const active = Math.round((level / 100) * bars);
  return (
    <div className="flex items-end gap-0.5" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "w-1 rounded-sm transition-colors",
            i < active ? "bg-matrix" : "bg-bg-elevated"
          )}
          style={{ height: `${6 + i * 1.6}px` }}
        />
      ))}
    </div>
  );
}

function SkillNode({ skill }: { skill: Skill }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const projectTitles = skill.projects
    .map((id) => getProject(id)?.title)
    .filter(Boolean) as string[];

  return (
    <div
      className="group rounded-md border border-line bg-bg-elevated/40 p-3 transition-colors hover:border-matrix/40 hover:bg-matrix/[0.04]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      role="group"
      aria-label={`${skill.name}, proficiency ${skill.level} percent`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-sm text-ink">{skill.name}</span>
        <span className="font-mono text-[11px] text-matrix/70">
          {skill.level}%
        </span>
      </div>
      <div className="mt-2">
        <SignalBars level={skill.level} />
      </div>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: reduced ? 0 : 0.22 }}
        className="overflow-hidden"
      >
        <div className="mt-3 space-y-1.5 border-t border-line pt-2.5 text-[11px]">
          <p className="text-ink-dim">{skill.experience}</p>
          <p className="text-ink-faint">
            <span className="text-cyan/70">rel:</span>{" "}
            {skill.related.join(" · ")}
          </p>
          {projectTitles.length > 0 && (
            <p className="text-ink-faint">
              <span className="text-matrix/70">used in:</span>{" "}
              {projectTitles.join(", ")}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export const SkillsSection = forwardRef<HTMLElement>((_props, ref) => {
  return (
    <SectionShell
      ref={ref}
      id="skills"
      index="02 / CAPABILITY"
      title="Capability Matrix"
      subtitle="Signal strength per system. Hover or focus a node for context, related tech, and linked case files."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.category} className="panel p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-matrix/30 bg-matrix/5 font-mono text-xs text-matrix">
                {group.glyph}
              </span>
              <div>
                <h3 className="font-mono text-sm font-semibold text-ink">
                  {group.category}
                </h3>
                <p className="text-[11px] text-ink-faint">{group.summary}</p>
              </div>
            </div>
            <div className="mt-3 grid gap-2">
              {group.skills.map((s) => (
                <SkillNode key={s.name} skill={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
});

SkillsSection.displayName = "SkillsSection";
