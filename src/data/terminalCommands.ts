export type CommandKind =
  | "info"
  | "navigate"
  | "project"
  | "external"
  | "effect"
  | "control";

export interface CommandSpec {
  name: string;
  kind: CommandKind;
  description: string;
  /** section id to navigate to, if any */
  section?: string;
  /** project id to focus, if any */
  project?: string;
  /** external url to open, if any */
  url?: string;
  hidden?: boolean;
}

export type SectionId =
  | "profile"
  | "skills"
  | "projects"
  | "experience"
  | "resume"
  | "contact";

export const commandSpecs: CommandSpec[] = [
  { name: "help", kind: "info", description: "List all available commands" },
  { name: "whoami", kind: "navigate", description: "Show identity / profile", section: "profile" },
  { name: "skills", kind: "navigate", description: "Open the capability matrix", section: "skills" },
  { name: "projects", kind: "navigate", description: "Open the project archive", section: "projects" },
  { name: "experience", kind: "navigate", description: "Open the experience log", section: "experience" },
  { name: "resume", kind: "navigate", description: "Open the resume module", section: "resume" },
  { name: "contact", kind: "navigate", description: "Open the transmission module", section: "contact" },
  {
    name: "github",
    kind: "external",
    description: "Open GitHub profile in a new tab",
    url: "https://github.com/Laxmisaipraneeth",
  },
  {
    name: "linkedin",
    kind: "external",
    description: "Open LinkedIn profile in a new tab",
    url: "https://www.linkedin.com/in/laxmisaipraneeth/",
  },
  { name: "scan", kind: "effect", description: "Run a system diagnostics scan" },
  { name: "diagnostics", kind: "effect", description: "Print system diagnostics" },
  { name: "matrix", kind: "effect", description: "Toggle Matrix rain intensity" },
  { name: "retro", kind: "effect", description: "Toggle scanline / retro overlay" },
  { name: "clear", kind: "control", description: "Clear the terminal output" },
  {
    name: "tyresonhighway",
    kind: "project",
    description: "Focus the TyresOnHighway case file",
    project: "tyresonhighway",
    section: "projects",
  },
  {
    name: "medical-report-generator",
    kind: "project",
    description: "Focus the Medical Report Generator case file",
    project: "medical-report-generator",
    section: "projects",
  },
  {
    name: "token-asset-trading-platform",
    kind: "project",
    description: "Focus the Token Asset Trading Platform case file",
    project: "token-asset-trading-platform",
    section: "projects",
  },
];

export const commandNames = commandSpecs.map((c) => c.name);

export const getCommand = (name: string) =>
  commandSpecs.find((c) => c.name === name.toLowerCase());

export const bootLines: string[] = [
  "Initializing portfolio system...",
  "Mounting /dev/secure-core ............ [ OK ]",
  "Loading backend modules ............. [ OK ]",
  "Verifying distributed systems ....... [ OK ]",
  "Establishing Redis coordination ..... [ OK ]",
  "Initializing AI pipelines ........... [ OK ]",
  "Calibrating computer-vision models .. [ OK ]",
  "Negotiating gRPC channels ........... [ OK ]",
  "Decrypting case files ............... [ OK ]",
  "Access granted.",
];
