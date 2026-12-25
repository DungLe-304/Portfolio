import Image from "next/image";
import BarChart from "@/components/ui/BarChart";
import ProjectFilter from "@/components/ui/ProjectFilter";
import { ProjectLinks, StackTags } from "@/components/ui/ProjectMeta";
import ReportSection from "@/components/ui/ReportSection";
import ThemedImage from "@/components/ui/ThemedImage";
import type { Project } from "@/content/resume";
import { resume } from "@/content/resume";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, context, date, problem, cover, approach, results, chart, image, stack, links } = project;

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="flex min-w-0 flex-col overflow-hidden rounded-card border-2 border-rule bg-paper transition-colors duration-slow hover:border-ink"
    >
      <div className="bg-surface px-5 py-4 sm:px-7">
        <ThemedImage {...cover} width={720} height={380} className="aspect-cover h-auto w-full" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 id={`${slug}-title`} className="text-balance font-display text-item-title font-bold">
          {title}
        </h3>
        <p className="mt-1 text-sm text-muted">{context ? `${context}, ${date}` : date}</p>
        <p className="mt-3 text-lg leading-snug">{problem}</p>
        <p className="mt-2 leading-relaxed text-muted">{results[0]}</p>

        <details className="mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-accent underline underline-offset-4">
            How I did it
          </summary>
          <div className="pb-3 pt-1">
            <p className="leading-relaxed">{approach}</p>
            {results.length > 1 && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
                {results.slice(1).map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            )}
            {chart && <BarChart data={chart} />}
            {image && (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 520px, 88vw"
                className="mt-5 h-auto w-full rounded-control border border-rule"
              />
            )}
          </div>
        </details>

        <div className="mt-auto grid gap-2 pt-3">
          <StackTags stack={stack} />
          <ProjectLinks links={links} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { projects } = resume;
  const types = [...new Set(projects.map(({ type }) => type))];

  return (
    <ReportSection
      id="projects"
      title="More from the desk"
      lead="A hackathon agent, an open-source toolkit, a sales pipeline and a regression study."
    >
      <ProjectFilter
        types={types}
        cards={projects.map((project) => ({ slug: project.slug, type: project.type, card: <ProjectCard project={project} /> }))}
      />
    </ReportSection>
  );
}
