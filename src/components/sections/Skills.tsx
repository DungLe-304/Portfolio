import ReportSection from "@/components/ui/ReportSection";
import { resume } from "@/content/resume";

// One spine per skill group. Uneven margins make the pile look stacked by hand.
const SPINES = [
  "bg-book-rust mr-[4%]",
  "bg-book-teal ml-[3%]",
  "bg-book-ochre ml-[1%] mr-[6%]",
  "bg-book-moss ml-[5%] mr-[2%]",
  "bg-book-plum mr-[1%]",
];

export default function Skills() {
  return (
    <ReportSection id="skills" title="On the shelf" lead="The methods and tools I reach for, one book per subject.">
      <ul className="border-b-[16px] border-wood">
        {resume.skills.map((group, index) => (
          <li
            key={group.name}
            className={`rounded-lg border-x-[10px] border-black/15 px-4 py-4 text-book-page transition-transform duration-slow hover:translate-x-2 sm:px-6 md:grid md:min-h-20 md:grid-cols-[15rem_minmax(0,1fr)] md:items-center md:gap-5 ${SPINES[index % SPINES.length]}`}
          >
            <h3 className="font-display text-item-title font-bold">{group.name}</h3>
            <p className="mt-1 leading-relaxed md:mt-0">{group.items.join(", ")}</p>
          </li>
        ))}
      </ul>
    </ReportSection>
  );
}
