import { forwardRef } from "react";
import { Download, ExternalLink, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { GlowButton } from "@/components/GlowButton";
import { StatusDot } from "@/components/StatusDot";
import { resume } from "@/data/resume";
import { RESUME_URL, RESUME_FILENAME } from "@/data/socialLinks";
import { openExternal } from "@/utils/clipboard";

export const ResumeSection = forwardRef<HTMLElement>((_props, ref) => {
  const download = () => {
    const a = document.createElement("a");
    a.href = RESUME_URL;
    a.download = RESUME_FILENAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <SectionShell
      ref={ref}
      id="resume"
      index="05 / DOCUMENT"
      title="Resume Module"
      subtitle="Live document — readable preview; download the PDF for the original."
    >
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* formatted resume preview */}
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-line bg-bg-panel/60 px-4 py-2.5">
            <span className="inline-flex items-center gap-2 label-mono text-matrix/80">
              {RESUME_FILENAME}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <StatusDot tone="ok" />
              <span className="font-mono text-[11px] text-matrix">DECRYPTED</span>
            </span>
          </div>

          <div className="h-[460px] overflow-y-auto px-5 py-5 sm:h-[560px]">
            <ResumeDocument />
          </div>
        </div>

        {/* metadata + actions */}
        <div className="panel flex flex-col p-5">
          <span className="label-mono">file metadata</span>
          <dl className="mt-3 space-y-2.5 font-mono text-xs">
            {[
              ["filename", RESUME_FILENAME],
              ["format", "PDF / 1 page"],
              ["owner", resume.name],
              ["title", "Software Developer"],
              ["location", resume.contact.location],
              ["state", "AVAILABLE"],
              ["access", "PUBLIC"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between gap-3 border-b border-line/60 pb-2"
              >
                <dt className="text-ink-faint">{k}</dt>
                <dd className="max-w-[60%] truncate text-right text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            <GlowButton icon={Download} onClick={download}>
              Download PDF
            </GlowButton>
            <GlowButton
              variant="cyan"
              icon={ExternalLink}
              onClick={() => openExternal(RESUME_URL)}
            >
              Open PDF
            </GlowButton>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded border border-matrix/25 bg-matrix/5 px-3 py-2.5 text-[11px] text-matrix/90">
            <ShieldCheck size={14} className="mt-0.5 shrink-0" />
            <span>
              Preview is rendered text; download delivers the original PDF.
            </span>
          </div>
        </div>
      </div>
    </SectionShell>
  );
});

ResumeSection.displayName = "ResumeSection";

function DocHeading({ children }: { children: string }) {
  return (
    <h4 className="mt-5 mb-2 border-b border-line pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-matrix/80">
      {children}
    </h4>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 space-y-1.5">
      {items.map((b, i) => (
        <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-ink-dim">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-matrix/60" />
          {b}
        </li>
      ))}
    </ul>
  );
}

function ResumeDocument() {
  return (
    <article className="mx-auto max-w-2xl">
      {/* header */}
      <header className="text-center">
        <h3 className="font-mono text-xl font-bold text-ink">{resume.name}</h3>
        <p className="mt-1 text-sm text-cyan/90">{resume.title}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-ink-faint">
          <span className="inline-flex items-center gap-1">
            <Phone size={11} /> {resume.contact.phone}
          </span>
          <span className="inline-flex items-center gap-1">
            <Mail size={11} /> {resume.contact.email}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={11} /> {resume.contact.location}
          </span>
        </div>
      </header>

      <DocHeading>Summary</DocHeading>
      <p className="text-[13px] leading-relaxed text-ink-dim">{resume.summary}</p>

      <DocHeading>Work Experience</DocHeading>
      {resume.experience.map((e) => (
        <div key={e.role} className="mb-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="font-mono text-sm font-semibold text-ink">
              {e.role}
            </span>
            <span className="font-mono text-[11px] text-ink-faint">{e.period}</span>
          </div>
          <p className="text-[12px] text-cyan/80">
            {e.org} · {e.domain}
          </p>
          <Bullets items={e.bullets} />
        </div>
      ))}

      <DocHeading>Projects</DocHeading>
      {resume.projects.map((p) => (
        <div key={p.name} className="mb-3">
          <span className="font-mono text-sm font-semibold text-ink">{p.name}</span>
          <p className="text-[12px] text-cyan/80">{p.stack}</p>
          <Bullets items={p.bullets} />
        </div>
      ))}

      <DocHeading>Skills</DocHeading>
      <dl className="space-y-1.5">
        {resume.skills.map((s) => (
          <div key={s.label} className="text-[13px] leading-relaxed">
            <dt className="inline font-mono font-semibold text-ink">
              {s.label}:{" "}
            </dt>
            <dd className="inline text-ink-dim">{s.value}</dd>
          </div>
        ))}
      </dl>

      <DocHeading>Education & Achievements</DocHeading>
      {resume.education.map((ed) => (
        <div key={ed.degree}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="font-mono text-sm font-semibold text-ink">
              {ed.degree}
            </span>
            <span className="font-mono text-[11px] text-ink-faint">{ed.detail}</span>
          </div>
          <p className="text-[12px] text-cyan/80">{ed.institution}</p>
          <Bullets items={ed.bullets} />
        </div>
      ))}
    </article>
  );
}
