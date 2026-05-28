import { forwardRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  Send,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { GlowButton } from "@/components/GlowButton";
import { StatusDot } from "@/components/StatusDot";
import { EMAIL, getSocial } from "@/data/socialLinks";
import { copyToClipboard, openExternal } from "@/utils/clipboard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Phase = "idle" | "transmitting" | "sent";

const transmitLines = [
  "establishing secure channel…",
  "negotiating handshake…",
  "encrypting payload…",
  "transmitting…",
  "ack received.",
];

export const ContactSection = forwardRef<HTMLElement>((_props, ref) => {
  const reduced = useReducedMotion();
  const gh = getSocial("github")!;
  const li = getSocial("linkedin")!;
  const [copied, setCopied] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    const ok = await copyToClipboard(EMAIL);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (phase === "transmitting") return;
    setPhase("transmitting");
    setStep(0);

    const advance = (i: number) => {
      if (i >= transmitLines.length) {
        setPhase("sent");
        // hand off to the real mail client with prefilled content
        const subject = encodeURIComponent(
          `Transmission from ${form.name || "visitor"}`
        );
        const body = encodeURIComponent(
          `${form.message}\n\n— ${form.name}${
            form.email ? ` (${form.email})` : ""
          }`
        );
        window.setTimeout(() => {
          openExternal(`mailto:${EMAIL}?subject=${subject}&body=${body}`);
        }, 400);
        return;
      }
      setStep(i);
      window.setTimeout(() => advance(i + 1), reduced ? 60 : 380);
    };
    advance(0);
  };

  return (
    <SectionShell
      ref={ref}
      id="contact"
      index="06 / TRANSMISSION"
      title="Transmission Module"
      subtitle="Open a secure channel. Messages hand off to your mail client; no data is stored."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        {/* form */}
        <div className="panel p-5">
          <div className="mb-4 flex items-center gap-2">
            <Radio size={15} className="text-matrix" />
            <span className="label-mono text-matrix/80">compose message</span>
          </div>

          <form onSubmit={onSubmit} className="space-y-3">
            <Field
              label="callsign / name"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
              required
            />
            <Field
              label="return address / email"
              type="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
            />
            <div>
              <label className="label-mono mb-1.5 block">payload</label>
              <textarea
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                required
                rows={4}
                className="w-full resize-none rounded border border-line bg-bg-elevated/50 px-3 py-2 font-mono text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-matrix/50"
                placeholder="message contents…"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <GlowButton
                type="submit"
                icon={phase === "sent" ? Check : Send}
                disabled={phase === "transmitting"}
              >
                {phase === "sent" ? "Transmitted" : "Transmit"}
              </GlowButton>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
                <ShieldCheck size={12} className="text-matrix/70" /> client-side
                only
              </span>
            </div>
          </form>

          <AnimatePresence>
            {phase !== "idle" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 overflow-hidden rounded border border-line bg-bg-soft/70 p-3 font-mono text-[11px]"
              >
                {transmitLines.slice(0, step + 1).map((l, i) => (
                  <div
                    key={i}
                    className={
                      l === "ack received." ? "text-matrix" : "text-ink-dim"
                    }
                  >
                    <span className="text-matrix/50">›</span> {l}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* channels */}
        <div className="panel flex flex-col p-5">
          <div className="flex items-center gap-2">
            <StatusDot tone="ok" />
            <span className="label-mono text-matrix/80">
              availability: open to opportunities
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            <ChannelRow
              icon={Mail}
              label="direct"
              value={EMAIL}
              onCopy={copyEmail}
              copied={copied}
              onOpen={() => openExternal(`mailto:${EMAIL}`)}
            />
            <ChannelRow
              icon={Github}
              label="github"
              value={gh.handle}
              onOpen={() => openExternal(gh.href)}
            />
            <ChannelRow
              icon={Linkedin}
              label="linkedin"
              value={li.handle}
              onOpen={() => openExternal(li.href)}
            />
          </div>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-2">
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
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
});

ContactSection.displayName = "ContactSection";

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="label-mono mb-1.5 block">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-line bg-bg-elevated/50 px-3 py-2 font-mono text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-matrix/50"
      />
    </div>
  );
}

function ChannelRow({
  icon: Icon,
  label,
  value,
  onOpen,
  onCopy,
  copied,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  onOpen: () => void;
  onCopy?: () => void;
  copied?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded border border-line bg-bg-elevated/40 px-3 py-2.5">
      <Icon size={15} className="shrink-0 text-cyan/80" />
      <div className="min-w-0 flex-1">
        <div className="label-mono text-[10px]">{label}</div>
        <button
          onClick={onOpen}
          className="block max-w-full truncate font-mono text-xs text-ink transition-colors hover:text-matrix"
        >
          {value}
        </button>
      </div>
      {onCopy && (
        <button
          onClick={onCopy}
          aria-label={`Copy ${label}`}
          className="shrink-0 rounded border border-line p-1.5 text-ink-dim transition-colors hover:border-matrix/40 hover:text-matrix"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
        </button>
      )}
    </div>
  );
}
