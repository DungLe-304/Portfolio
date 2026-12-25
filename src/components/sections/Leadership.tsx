import ReportSection from "@/components/ui/ReportSection";
import RoleRow from "@/components/ui/RoleRow";
import { resume } from "@/content/resume";

export default function Leadership() {
  return (
    <ReportSection id="leadership" title="Leadership" ground="wall" variant="sub">
      <ol>
        {resume.leadership.map((role) => (
          <RoleRow key={role.title} period={role.period} title={role.title} org={role.org}>
            <p className="mt-3 max-w-prose leading-relaxed">{role.bullets.join(" ")}</p>
          </RoleRow>
        ))}
      </ol>
    </ReportSection>
  );
}
