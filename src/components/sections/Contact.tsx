import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import ThemedImage from "@/components/ui/ThemedImage";
import { resume } from "@/content/resume";

export default function Contact() {
  const { contact, contactNote, location, name } = resume;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-wall pt-section-sm md:pt-section">
      <div className="mx-auto grid w-full max-w-page items-end gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8 lg:col-span-7 lg:pb-14">
          <Image
            src="/images/portrait.jpg"
            alt={`Portrait of ${name}`}
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 192px, 160px"
            className="h-auto w-32 shrink-0 rounded-card sm:w-40 lg:w-48"
          />
          <div>
            <h2 id="contact-heading" className="font-display text-title font-bold">
              Pass me a note
            </h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
              {contactNote} {location}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {contact.map((link, index) => (
                <li key={link.href}>
                  <ButtonLink
                    link={link.href.startsWith("mailto:") ? { ...link, label: link.href.slice(7) } : link}
                    variant={index === 0 ? "primary" : "secondary"}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Feet on the wood below. */}
        <div className="relative z-10 -mb-8 lg:col-span-5">
          <ThemedImage
            light="/images/desk/robots-light.svg"
            dark="/images/desk/robots-dark.svg"
            alt="Three small robots passing a note"
            width={276}
            height={128}
            className="mx-auto h-auto w-full max-w-md"
          />
        </div>
      </div>
      <div aria-hidden="true" className="h-24 border-t-4 border-wood-top bg-wood" />
    </section>
  );
}
