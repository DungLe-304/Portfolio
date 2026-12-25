import ReportSection from "@/components/ui/ReportSection";
import RoleRow from "@/components/ui/RoleRow";
import { resume } from "@/content/resume";

export default function Education() {
  const { school, degree, gpa, period, location } = resume.education;

  return (
    <ReportSection id="education" title="Education" ground="wall" variant="sub">
      <ol>
        <RoleRow period={period} title={degree} org={`${school}, ${location}`}>
          <p className="mt-3">GPA {gpa}</p>
        </RoleRow>
      </ol>
    </ReportSection>
  );
}
