"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface ProjectFilterProps {
  types: string[];
  // Cards in page order. The type decides which filter keeps a card.
  cards: { slug: string; type: string; card: ReactNode }[];
}

const ALL = "All";

export default function ProjectFilter({ types, cards }: ProjectFilterProps) {
  const [active, setActive] = useState(ALL);
  const gridRef = useRef<HTMLDivElement>(null);

  // A link elsewhere on the page may point at a card that the filter hides, so show every card first.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const card = id ? document.getElementById(id) : null;
      if (!card || !gridRef.current?.contains(card) || card.offsetParent !== null) return;
      event.preventDefault();
      setActive(ALL);
      requestAnimationFrame(() => {
        card.scrollIntoView();
        history.replaceState(null, "", `#${id}`);
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="mb-7 flex flex-wrap gap-2 print:hidden">
        {[ALL, ...types].map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={type === active}
            onClick={() => setActive(type)}
            className={`min-h-11 rounded-full border-2 px-4 font-medium transition-colors ${
              type === active ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
      <div ref={gridRef} className="grid gap-7 has-[details[open]]:items-start lg:grid-cols-2">
        {cards.map(({ slug, type, card }) => (
          <div key={slug} className={`min-w-0 print:block ${active === ALL || type === active ? "grid" : "hidden"}`}>
            {card}
          </div>
        ))}
      </div>
    </>
  );
}
