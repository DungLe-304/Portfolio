import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import type { ContentLink } from "@/content/resume";

interface ButtonLinkProps {
  link: ContentLink;
  variant?: "primary" | "secondary";
}

const variants = {
  primary: "border-accent bg-accent text-on-accent hover:border-ink hover:bg-ink hover:text-paper",
  secondary: "border-ink/70 text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

// Pill-shaped link. The icon says what happens: download, new tab, or email.
export default function ButtonLink({ link, variant = "secondary" }: ButtonLinkProps) {
  const isExternal = link.href.startsWith("http");
  const Icon = link.download ? ArrowDownToLine : link.href.startsWith("mailto:") ? Mail : ArrowUpRight;

  return (
    <a
      href={link.href}
      download={link.download}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-medium xl:px-5 transition-colors [overflow-wrap:anywhere] ${variants[variant]}`}
    >
      <Icon size={17} aria-hidden="true" className="shrink-0" />
      {link.label}
    </a>
  );
}
