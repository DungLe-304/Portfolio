import IntervalChart from "@/components/ui/IntervalChart";
import OutcomeExplorer from "@/components/ui/OutcomeExplorer";
import { ProjectLinks, StackTags } from "@/components/ui/ProjectMeta";
import ReportSection from "@/components/ui/ReportSection";
import { resume } from "@/content/resume";

interface NoteListProps {
  heading: string;
  items: string[];
}

function NoteList({ heading, items }: NoteListProps) {
  return (
    <div>
      <h3 className="font-display text-item-title font-bold">{heading}</h3>
      <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Research() {
  const { slug, title, context, date, question, data, chart, outcomes, findings, approach, limits, stack, links } = resume.research;

  return (
    <ReportSection id="research" title={question} lead={`${data} Switch the hospital and the model to see who gets caught.`} ground="screen">
      <article id={slug} aria-label={title}>
        <OutcomeExplorer data={outcomes} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <IntervalChart data={chart} />
          </div>
          <div className="lg:col-span-5">
            <NoteList heading="What I found" items={findings} />
          </div>
          <div className="lg:col-span-7">
            <NoteList heading="How I tested it" items={approach} />
          </div>
          <div className="lg:col-span-5">
            <NoteList heading="Limits" items={limits} />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-rule pt-4">
          <p className="text-muted">
            {title}. {context}, {date}.
          </p>
          <ProjectLinks links={links} />
          <StackTags stack={stack} />
        </div>
      </article>
    </ReportSection>
  );
}
