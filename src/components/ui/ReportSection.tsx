import type { ReactNode } from "react";

const GROUNDS = {
  paper: "bg-paper",
  wall: "bg-wall",
  screen: "screen bg-paper",
};

interface ReportSectionProps {
  id: string;
  title: string;
  lead?: string;
  ground?: keyof typeof GROUNDS;
  // "sub" is a smaller section that continues the one above it.
  variant?: "page" | "sub";
  children: ReactNode;
}

// Full-width section: a colored ground, a heading, and an optional lead beside it.
export default function ReportSection({ id, title, lead, ground = "paper", variant = "page", children }: ReportSectionProps) {
  const headingId = `${id}-heading`;
  const isPage = variant === "page";

  return (
    <section id={id} aria-labelledby={headingId} className={`${GROUNDS[ground]} text-ink`}>
      <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${isPage ? "py-section-sm md:py-section" : "pb-section-sm md:pb-section"}`}>
        <div className={`grid gap-x-12 gap-y-4 ${lead ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <h2 id={headingId} className={`text-balance font-display font-bold lg:col-span-7 ${isPage ? "text-title" : "text-card-title"}`}>
            {title}
          </h2>
          {lead && <p className="max-w-prose text-lg leading-relaxed text-muted lg:col-span-5">{lead}</p>}
        </div>
        <div className={isPage ? "mt-8 md:mt-10" : "mt-5"}>{children}</div>
      </div>
    </section>
  );
}
