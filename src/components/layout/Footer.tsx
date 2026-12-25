import { ArrowUp } from "lucide-react";
import { resume } from "@/content/resume";

export default function Footer() {
  return (
    <footer className="bg-wood-edge text-white">
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <span className="font-display text-lg font-bold">{resume.name}</span>
        <a href="#top" className="group inline-flex min-h-11 items-center gap-1.5 font-medium">
          <span className="link-grow">Back to top</span>
          <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-fast group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
