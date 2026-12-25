import ButtonLink from "@/components/ui/ButtonLink";
import Desk from "@/components/ui/Desk";
import { deskQuestions, deskSpots } from "@/content/desk";
import { resume } from "@/content/resume";

const DESK_ALT =
  "Illustration of Tony at a desk with headphones on, under a glowing round light between two blueprints of neural networks. The monitor shows a rising line chart and a scatter plot, with an assistant orb beside it. On the left are a window with a brick campus hall and solar panels, a robot arm holding a chip, and a laptop with a sales chart. On the right are shelves with books, a trophy and an old computer that says hello, and three small robots passing a note.";

export default function Hero() {
  const { name, alias, tagline, intro, actions } = resume;
  // Both resumes and email. GitHub and LinkedIn are under Contact and in the command menu.
  const heroActions = actions.filter(({ href }) => !href.startsWith("http"));

  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-wall">
      <div className="mx-auto grid w-full max-w-page gap-6 px-5 pb-7 pt-6 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 id="hero-heading" className="text-balance font-display text-hero font-bold lg:col-span-6">
          {tagline}
        </h1>
        <div className="lg:col-span-6">
          <p className="max-w-prose text-lg leading-relaxed">
            <strong className="font-semibold">
              Hi, I&apos;m {name}, or {alias.split(" ")[0]}.
            </strong>{" "}
            {intro}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {heroActions.map((action, index) => (
              <li key={action.href}>
                <ButtonLink link={action} variant={index === 0 ? "primary" : "secondary"} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Desk alt={DESK_ALT} spots={deskSpots} questions={deskQuestions} />

      <p className="bg-wood-edge text-white">
        <span className="mx-auto block w-full max-w-page px-5 py-3 font-medium sm:px-8">
          Everything on this desk is something I made, use or like. Pick one up. The round light switches between day and night.
          <span className="md:hidden"> Swipe the picture to look around.</span>
        </span>
      </p>
    </section>
  );
}
