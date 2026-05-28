import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

type Variant = "matrix" | "cyan" | "ghost" | "warn";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: LucideIcon;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  matrix:
    "border-matrix/40 text-matrix hover:bg-matrix/10 hover:shadow-glow hover:border-matrix/70",
  cyan: "border-cyan/40 text-cyan hover:bg-cyan/10 hover:shadow-glow-cyan hover:border-cyan/70",
  ghost:
    "border-line text-ink-dim hover:text-ink hover:border-matrix/40 hover:bg-white/5",
  warn: "border-warn/40 text-warn hover:bg-warn/10 hover:border-warn/70",
};

export function GlowButton({
  variant = "matrix",
  icon: Icon,
  children,
  className,
  ...rest
}: Props) {
  return (
    <button
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded border bg-bg-elevated/40 px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.98]",
        variants[variant],
        className
      )}
      {...rest}
    >
      {Icon && <Icon size={14} className="shrink-0" />}
      <span>{children}</span>
    </button>
  );
}
