import { cn } from "@/utils/cn";

type Tone = "ok" | "warn" | "idle" | "cyan";

const tones: Record<Tone, string> = {
  ok: "bg-matrix shadow-[0_0_8px_2px_rgba(57,255,117,0.6)]",
  cyan: "bg-cyan shadow-[0_0_8px_2px_rgba(59,232,255,0.6)]",
  warn: "bg-warn shadow-[0_0_8px_2px_rgba(255,180,84,0.6)]",
  idle: "bg-ink-faint",
};

export function StatusDot({
  tone = "ok",
  pulse = true,
  className,
}: {
  tone?: Tone;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2 w-2 rounded-full",
        tones[tone],
        pulse && "animate-pulse-glow",
        className
      )}
    />
  );
}
