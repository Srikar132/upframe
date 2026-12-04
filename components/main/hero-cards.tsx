"use client";

import type { RefObject } from "react";
import { ChartColumn, Code, Lightbulb, PanelsTopLeft, Rocket, Shapes } from "lucide-react";
import ArtBlock, { type Art } from "@/components/shared/art-block";

interface ShowcaseCard {
  label: string;
  /** Tilt while the cards are still piled up. */
  pileRotation: number;
  art: Art;
}

// Artwork prompts: docs/image-prompts.md.
export const CARDS: ShowcaseCard[] = [
  { label: "Brand Identity", pileRotation: -14, art: { color: "lilac", icon: Lightbulb, image: "/showcase/brand.webp", alt: "Illustration of a lightbulb, color swatches and a pen nib" } },
  { label: "UI / UX Design", pileRotation: -8, art: { color: "yellow", icon: PanelsTopLeft, image: "/showcase/ui-ux.webp", alt: "Illustration of interface panels and a cursor" } },
  { label: "Web Development", pileRotation: -3, art: { color: "lime", icon: Code, image: "/showcase/web-dev.webp", alt: "Illustration of stacked browser windows" } },
  { label: "Startup Launch", pileRotation: 3, art: { color: "coral", icon: Rocket, image: "/showcase/launch.webp", alt: "Illustration of a rocket leaving a browser window" } },
  { label: "Digital Strategy", pileRotation: 8, art: { color: "orange", icon: ChartColumn, image: "/showcase/strategy.webp", alt: "Illustration of a rising bar chart and target" } },
  { label: "Creative Coding", pileRotation: 14, art: { color: "paper", icon: Shapes, image: "/showcase/creative-code.webp", alt: "Illustration of spirals and geometric shapes" } },
];

interface HeroCardsProps {
  cardsRef: RefObject<(HTMLLIElement | null)[]>;
}

export const HeroCards = ({ cardsRef }: HeroCardsProps) => (
  <ul className="relative grid w-full grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
    {CARDS.map((card, i) => (
      <li
        key={card.label}
        ref={(el) => {
          cardsRef.current[i] = el;
        }}
      >
        <div className="flex flex-col overflow-hidden rounded-lg bg-card text-card-foreground nb-border nb-shadow-md odd:-rotate-2 even:rotate-2 lg:odd:rotate-0 lg:even:rotate-0">
          <ArtBlock art={card.art} sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 200px" className="aspect-[2/3] w-full" />
          <div className="flex min-h-16 items-center justify-center border-t-[length:var(--nb-border-base)] px-2 text-center">
            <span className="p-xs font-bold uppercase tracking-wider">{card.label}</span>
          </div>
        </div>
      </li>
    ))}
  </ul>
);
