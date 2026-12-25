"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import ThemedImage from "@/components/ui/ThemedImage";
import type { DeskQuestion, DeskSpot } from "@/content/desk";
import { DESK_SIZE } from "@/content/desk";
import { toggleTheme, useIsDark } from "@/lib/theme";

interface SpotProps {
  spot: DeskSpot;
  isDark: boolean;
  onAsk: () => void;
}

function Spot({ spot, isDark, onAsk }: SpotProps) {
  const [x, y, width, height] = spot.box;
  const { target } = spot;
  const shared = {
    className: "group absolute rounded-control hover:z-10 focus-visible:z-10",
    style: {
      left: `${(x / DESK_SIZE.width) * 100}%`,
      top: `${(y / DESK_SIZE.height) * 100}%`,
      width: `${(width / DESK_SIZE.width) * 100}%`,
      height: `${(height / DESK_SIZE.height) * 100}%`,
    },
  };
  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute -right-1 -top-1 h-3.5 w-3.5 animate-beacon rounded-full border-2 border-white bg-accent transition-transform group-hover:scale-125"
      />
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-max max-w-56 -translate-x-1/2 translate-y-1 rounded-control bg-ink px-3 py-2 text-left text-sm leading-snug text-paper opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="block font-semibold">{spot.name}</span>
        {spot.detail}
      </span>
    </>
  );

  if ("href" in target) {
    return (
      <a href={target.href} {...shared}>
        {content}
      </a>
    );
  }
  if (target.action === "theme") {
    return (
      <button type="button" onClick={toggleTheme} aria-pressed={isDark} {...shared}>
        {content}
      </button>
    );
  }
  return (
    <button type="button" onClick={onAsk} aria-haspopup="dialog" {...shared}>
      {content}
    </button>
  );
}

interface DeskProps {
  alt: string;
  spots: DeskSpot[];
  questions: DeskQuestion[];
}

// The desk picture with its objects as links. On phones it scrolls sideways inside its own frame.
export default function Desk({ alt, spots, questions }: DeskProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isDark = useIsDark();

  useEffect(() => {
    const stage = stageRef.current;
    if (stage) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <div ref={stageRef} className="desk-stage overflow-x-auto overflow-y-hidden md:overflow-visible">
        <div className="relative mx-auto w-full min-w-scene max-w-scene md:min-w-0">
          <ThemedImage
            light="/images/desk/desk-light.svg"
            dark="/images/desk/desk-dark.svg"
            alt={alt}
            {...DESK_SIZE}
            fetchPriority="high"
            className="h-auto w-full"
          />
          {spots.map((spot) => (
            <Spot key={spot.name} spot={spot} isDark={isDark} onAsk={() => dialogRef.current?.showModal()} />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="ask-heading"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-auto w-11/12 max-w-lg rounded-card border border-rule bg-paper p-0 text-ink shadow-lift backdrop:bg-black/50 open:animate-fade-in"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="ask-heading" className="font-display text-card-title font-bold">
              What do you want to know?
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2 -mt-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control hover:text-accent"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1 text-sm text-muted">Prepared answers. The orb only looks like an AI.</p>
          <div className="mt-4 grid gap-2">
            {questions.map((item) => (
              <details key={item.question} name="ask" className="rounded-control bg-surface">
                <summary className="flex min-h-12 cursor-pointer items-center px-4 py-2.5 font-medium">{item.question}</summary>
                <p className="px-4 pb-4 leading-relaxed">
                  {item.answer}{" "}
                  <a href={item.href} onClick={close} className="font-medium text-accent underline underline-offset-4">
                    {item.linkLabel}
                  </a>
                </p>
              </details>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
