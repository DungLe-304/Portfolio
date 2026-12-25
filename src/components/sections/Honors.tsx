import Image from "next/image";
import ImageDialog from "@/components/ui/ImageDialog";
import ReportSection from "@/components/ui/ReportSection";
import TextLink from "@/components/ui/TextLink";
import { resume } from "@/content/resume";

export default function Honors() {
  return (
    <ReportSection id="honors" title="Honors and certifications" lead="Open a frame to see it full size." variant="sub">
      <ul className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {resume.honors.map(({ title, issuer, date, detail, links, image, imageLabel }) => (
          <li key={title}>
            <div className="flex h-60 items-end justify-center border-b-[14px] border-wood px-4">
              {image && imageLabel && (
                <ImageDialog
                  image={image}
                  triggerLabel={imageLabel}
                  title={title}
                  className="block border-[7px] border-ink bg-white p-1.5 shadow-frame transition-transform duration-slow hover:-translate-y-1 dark:border-chart"
                >
                  <Image
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    sizes="220px"
                    className="h-auto max-h-48 w-auto max-w-full"
                  />
                </ImageDialog>
              )}
            </div>
            <div className="pt-4 sm:pr-6">
              <h3 className="text-balance font-display text-xl font-bold leading-tight">{title}</h3>
              <p className="mt-1 text-muted">
                {issuer}, {date}
              </p>
              {detail && <p className="mt-2 leading-snug">{detail}</p>}
              {links.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 font-medium">
                  {links.map((link) => (
                    <li key={link.href}>
                      <TextLink link={link} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </ReportSection>
  );
}
