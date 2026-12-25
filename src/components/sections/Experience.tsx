import ReportSection from "@/components/ui/ReportSection";
import RoleRow from "@/components/ui/RoleRow";
import type { Role } from "@/content/resume";
import { resume } from "@/content/resume";

interface BulletsProps {
  items: string[];
}

function Bullets({ items }: BulletsProps) {
  return (
    <ul className="mt-3 max-w-prose list-disc space-y-2.5 pl-5 leading-relaxed marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

interface RoleBodyProps {
  role: Role;
}

function RoleBody({ role: { bullets, summary, stats } }: RoleBodyProps) {
  if (!stats) {
    return bullets.length > 1 ? <Bullets items={bullets} /> : <p className="mt-3 max-w-prose leading-relaxed">{bullets[0]}</p>;
  }

  return (
    <>
      {summary && <p className="mt-3 max-w-prose text-lg leading-relaxed">{summary}</p>}
      <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-3">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 max-w-56 leading-snug text-muted">{label}</dt>
            <dd className="font-display text-card-title font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <details className="mt-3">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-accent underline underline-offset-4">
          Read all {bullets.length} results
        </summary>
        <Bullets items={bullets} />
      </details>
    </>
  );
}

export default function Experience() {
  return (
    <ReportSection id="experience" title="Experience" ground="wall">
      <ol>
        {resume.experience.map((role) => (
          <RoleRow key={`${role.title}-${role.org}`} period={role.period} title={role.title} org={role.org}>
            <RoleBody role={role} />
          </RoleRow>
        ))}
      </ol>
    </ReportSection>
  );
}
