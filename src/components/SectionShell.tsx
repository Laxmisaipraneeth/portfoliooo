import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface Props {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export const SectionShell = forwardRef<HTMLElement, Props>(
  ({ id, index, title, subtitle, children, className }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        aria-labelledby={`${id}-heading`}
        className={cn("scroll-mt-6 py-10 first:pt-2", className)}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <header className="mb-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-matrix/70">
                {index}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-matrix/30 to-transparent" />
            </div>
            <h2
              id={`${id}-heading`}
              className="mt-2 font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1.5 max-w-2xl text-sm text-ink-dim">
                {subtitle}
              </p>
            )}
          </header>
          {children}
        </motion.div>
      </section>
    );
  }
);

SectionShell.displayName = "SectionShell";
