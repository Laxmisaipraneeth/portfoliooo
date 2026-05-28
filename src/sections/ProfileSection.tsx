import { forwardRef } from "react";
import { Github, Linkedin, FileText, Mail, MapPin } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { GlowButton } from "@/components/GlowButton";
import { StatusDot } from "@/components/StatusDot";
import { StatCounter, accentMap } from "@/components/StatCounter";
import { profile } from "@/data/profile";
import { systemCounters } from "@/data/stats";
import { getSocial } from "@/data/socialLinks";
import { openExternal } from "@/utils/clipboard";
import { useOS } from "@/hooks/useOS";

export const ProfileSection = forwardRef<HTMLElement>((_props, ref) => {
  const { navigate } = useOS();
  const gh = getSocial("github")!;
  const li = getSocial("linkedin")!;

  return (
    <SectionShell
      ref={ref}
      id="profile"
      index="01 / IDENTITY"
      title="System Identity"
      subtitle="Operator metadata and clearance record."
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {/* identity card */}
        <div className="panel p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <StatusDot tone="ok" />
                <span className="label-mono text-matrix/80">
                  authenticated
                </span>
              </div>
              <h3 className="mt-2 font-mono text-xl font-bold text-ink">
                {profile.name}
              </h3>
              <p className="mt-0.5 text-sm text-matrix/90">{profile.role}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-dim">
                <MapPin size={12} /> {profile.location}
              </p>
            </div>
            <div className="hidden shrink-0 grid-cols-2 gap-x-4 gap-y-1 text-right font-mono text-[11px] sm:grid">
              {profile.metadata.map((m) => (
                <div key={m.label} className="contents">
                  <span className="text-ink-faint">{m.label}</span>
                  <span className="text-matrix/80">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-dim">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <GlowButton icon={Github} onClick={() => openExternal(gh.href)}>
              GitHub
            </GlowButton>
            <GlowButton
              variant="cyan"
              icon={Linkedin}
              onClick={() => openExternal(li.href)}
            >
              LinkedIn
            </GlowButton>
            <GlowButton
              variant="ghost"
              icon={FileText}
              onClick={() => navigate("resume")}
            >
              Resume
            </GlowButton>
            <GlowButton
              variant="ghost"
              icon={Mail}
              onClick={() => navigate("contact")}
            >
              Contact
            </GlowButton>
          </div>
        </div>

        {/* focus / specialization */}
        <div className="panel p-5">
          <span className="label-mono">current focus</span>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {profile.currentFocus}
          </p>

          <div className="mt-4 hairline pt-4">
            <span className="label-mono">specialization vectors</span>
            <ul className="mt-3 space-y-2.5">
              {profile.specializations.map((s) => (
                <li key={s.label}>
                  <div className="flex items-center gap-2">
                    <span className="text-matrix/70">▸</span>
                    <span className="font-mono text-xs uppercase tracking-wide text-cyan">
                      {s.label}
                    </span>
                  </div>
                  <p className="ml-4 mt-0.5 text-xs text-ink-dim">{s.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* telemetry band — real, provided metrics */}
      <div className="mt-4 panel p-4">
        <div className="mb-3 flex items-center gap-2">
          <StatusDot tone="cyan" />
          <span className="label-mono text-cyan/80">system telemetry</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {systemCounters.map((c) => (
            <div
              key={c.id}
              className="rounded border border-line bg-bg-elevated/30 p-3"
            >
              <div className={`font-mono text-lg font-bold ${accentMap[c.accent]}`}>
                <StatCounter value={c.value} prefix={c.prefix} suffix={c.suffix} />
              </div>
              <div className="mt-0.5 text-[11px] uppercase tracking-wide text-ink-faint">
                {c.label}
              </div>
              <div className="mt-1 text-[11px] leading-snug text-ink-dim">
                {c.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
});

ProfileSection.displayName = "ProfileSection";
