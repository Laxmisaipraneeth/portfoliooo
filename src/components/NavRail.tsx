import {
  User,
  Boxes,
  FolderLock,
  ScrollText,
  FileText,
  Radio,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SectionId } from "@/data/terminalCommands";
import { Tooltip } from "@/components/Tooltip";
import { cn } from "@/utils/cn";

interface NavItem {
  id: SectionId;
  label: string;
  icon: LucideIcon;
  index: string;
  hint: string;
}

const items: NavItem[] = [
  {
    id: "profile",
    label: "Identity",
    icon: User,
    index: "01",
    hint: "Profile, bio, and engineering focus",
  },
  {
    id: "skills",
    label: "Capability",
    icon: Boxes,
    index: "02",
    hint: "Skills as a signal-strength matrix — hover to expand",
  },
  {
    id: "projects",
    label: "Archive",
    icon: FolderLock,
    index: "03",
    hint: "Three classified projects — expand to read full breakdowns",
  },
  {
    id: "experience",
    label: "Event Log",
    icon: ScrollText,
    index: "04",
    hint: "Work history as a structured system event log",
  },
  {
    id: "resume",
    label: "Document",
    icon: FileText,
    index: "05",
    hint: "Resume module — request access or connect via LinkedIn",
  },
  {
    id: "contact",
    label: "Transmission",
    icon: Radio,
    index: "06",
    hint: "Contact form — hands off to your mail client",
  },
];

interface Props {
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
}

export function NavRail({ active, onNavigate }: Props) {
  return (
    <nav className="panel p-2" aria-label="Section navigation" data-onboard="nav">
      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <Tooltip content={item.hint} side="right" block>
                <button
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-left transition-colors",
                    isActive
                      ? "bg-matrix/10 text-matrix"
                      : "text-ink-dim hover:bg-white/[0.04] hover:text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      isActive ? "text-matrix/70" : "text-ink-faint"
                    )}
                  >
                    {item.index}
                  </span>
                  <item.icon size={15} className="shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-wide">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-matrix shadow-glow" />
                  )}
                </button>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
