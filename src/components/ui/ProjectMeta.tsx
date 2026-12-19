import { ArrowUpRight } from "lucide-react";
import type { ContentLink } from "@/content/resume";

interface ProjectLinksProps {
  links: ContentLink[];
}

export function ProjectLinks({ links }: ProjectLinksProps) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex min-h-11 items-center gap-1 text-accent"
          >
            <span className="link-grow">{link.label}</span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-fast group-hover/link:-translate-y-px group-hover/link:translate-x-px"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

interface StackTagsProps {
  stack: string[];
}

export function StackTags({ stack }: StackTagsProps) {
  return (
    <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
      {stack.map((item) => (
        <li key={item} className="rounded-tag border border-rule bg-paper px-2 py-0.5 font-mono text-xs leading-5">
          {item}
        </li>
      ))}
    </ul>
  );
}
