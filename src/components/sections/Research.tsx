import IntervalChart from "@/components/ui/IntervalChart";
import { ProjectLinks, StackTags } from "@/components/ui/ProjectMeta";
import ReportSection from "@/components/ui/ReportSection";
import Reveal from "@/components/ui/Reveal";
import SectionGlyph from "@/components/ui/SectionGlyph";
import type { BeforeAfterTable } from "@/content/resume";
import { resume } from "@/content/resume";

interface ImpactTableProps {
  data: BeforeAfterTable;
}

function ImpactTable({ data }: ImpactTableProps) {
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="pb-3 text-left text-base font-medium">
          {data.title}
          <span className="mt-0.5 block text-sm font-normal text-muted">{data.note}</span>
        </caption>
        <thead>
          <tr className="border-b border-rule text-sm text-muted">
            <th scope="col" className="py-2 pr-3 font-normal">
              <span className="sr-only">Measure</span>
            </th>
            {data.columns.map((column) => (
              <th key={column} scope="col" className="py-2 pl-3 font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={row.label} className="border-b border-rule align-top last:border-b-0">
              <th scope="row" className="py-4 pr-3 text-sm font-normal leading-snug">
                {row.label}
              </th>
              {row.cells.map((cell, index) => (
                <td key={data.columns[index]} className="whitespace-nowrap py-4 pl-3 font-mono tabular-nums">
                  <span className="block text-sm text-muted">
                    {cell.before}
                    <span aria-hidden="true"> →</span>
                    <span className="sr-only"> to</span>
                  </span>
                  <span className={`block text-2xl tracking-tight ${cell.highlight ? "text-accent" : ""}`}>{cell.after}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-base leading-relaxed">{data.takeaway}</p>
    </div>
  );
}

interface NoteListProps {
  heading: string;
  items: string[];
}

function NoteList({ heading, items }: NoteListProps) {
  return (
    <div>
      <h4 className="text-base font-medium">{heading}</h4>
      <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-accent">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Research() {
  const { slug, title, context, date, question, data, chart, impact, findings, approach, limits, stack, links } = resume.research;

  return (
    <ReportSection index="01" id="research" label="Research" aside={context} glyph={<SectionGlyph name="chart" />}>
      <Reveal>
        <article id={slug} aria-labelledby={`${slug}-title`} className="overflow-hidden rounded-card border border-rule bg-surface">
          <div className="p-cell lg:p-10">
            <p className="font-mono text-xs text-muted">{date}</p>
            <h3 id={`${slug}-title`} className="mt-2 text-item-title font-medium">
              {title}
            </h3>
            <p className="mt-4 max-w-4xl font-display text-title">{question}</p>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted">{data}</p>
          </div>

          <div className="grid border-t border-rule lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="p-cell lg:p-10">
              <IntervalChart data={chart} />
            </div>
            <div className="border-t border-rule p-cell lg:border-l lg:border-t-0 lg:p-10">
              <ImpactTable data={impact} />
            </div>
          </div>

          <div className="grid gap-8 border-t border-rule p-cell lg:grid-cols-3 lg:gap-10 lg:p-10">
            <NoteList heading="What I found" items={findings} />
            <NoteList heading="How I tested it" items={approach} />
            <NoteList heading="Limits" items={limits} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-rule px-cell py-4 lg:px-10">
            <ProjectLinks links={links} />
            <StackTags stack={stack} />
          </div>
        </article>
      </Reveal>
    </ReportSection>
  );
}
