import type { LucideIcon } from "lucide-react";
import { Github, Linkedin, Mail, FileText } from "lucide-react";

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  icon: LucideIcon;
  external: boolean;
}

export const EMAIL = "praneeth.b@inncircles.com";

/** Served from /public. */
export const RESUME_URL = "/Bairi-Laxmi-Sai-Praneeth-Resume.pdf";
export const RESUME_FILENAME = "Bairi-Laxmi-Sai-Praneeth-Resume.pdf";

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Laxmisaipraneeth",
    handle: "Laxmisaipraneeth",
    icon: Github,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laxmisaipraneeth/",
    handle: "in/laxmisaipraneeth",
    icon: Linkedin,
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${EMAIL}`,
    handle: EMAIL,
    icon: Mail,
    external: false,
  },
  {
    id: "resume",
    label: "Resume",
    href: "#resume",
    handle: "secure-file",
    icon: FileText,
    external: false,
  },
];

export const getSocial = (id: string) =>
  socialLinks.find((s) => s.id === id);
