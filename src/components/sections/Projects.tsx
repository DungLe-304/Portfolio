import Image from "next/image";
import BarChart from "@/components/ui/BarChart";
import { ProjectLinks, StackTags } from "@/components/ui/ProjectMeta";
import ReportSection from "@/components/ui/ReportSection";
import Reveal from "@/components/ui/Reveal";
import SectionGlyph from "@/components/ui/SectionGlyph";
import type { Project } from "@/content/resume";
import { resume } from "@/content/resume";

interface ProjectPartProps {
  project: Project;
}

function CompactProject({ project }: ProjectPartProps) {
  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="group grid overflow-hidden rounded-card border border-rule bg-surface transition duration-slow hover:border-accent lg:grid-cols-[minmax(0,1fr)_20rem]"
    >
      <div className="p-cell">
        <p className="font-mono text-xs text-muted">
          {project.context ? `${project.context} · ` : ""}
          {project.date}
        </p>
        <h3 id={`${project.slug}-title`} className="mt-1.5 text-item-title font-medium">
          {project.title}
        </h3>
        <p className="mt-3 max-w-prose text-base leading-relaxed">{project.approach}</p>
        <ul className="mt-3 max-w-prose list-disc space-y-1.5 pl-5 text-base leading-relaxed marker:text-accent">
          {project.results.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>
        {project.chart && (
          <div className="max-w-prose">
            <BarChart data={project.chart} />
          </div>
        )}
        <div className="mt-5 grid gap-3">
          <StackTags stack={project.stack} />
          <ProjectLinks links={project.links} />
        </div>
      </div>
      {project.image && (
        <div className="border-t border-rule bg-paper p-3 lg:border-l lg:border-t-0">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1024px) 320px, 92vw"
            className="h-auto w-full rounded-control"
          />
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <ReportSection index="03" id="projects" label="Projects" aside="Other work" glyph={<SectionGlyph name="path" />}>
      <div className="grid gap-4">
        {[...resume.projects, ...resume.moreProjects].map((project) => (
          <Reveal key={project.slug}>
            <CompactProject project={project} />
          </Reveal>
        ))}
      </div>
    </ReportSection>
  );
}
