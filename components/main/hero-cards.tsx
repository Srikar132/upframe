"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export const CARDS = [
  {
    id: 1,
    image: "/services/brand-design.png",
    label: "Brand Identity",
    alt: "3D purple brand identity sculpture with lightbulb concept",
    initialRotation: -20,
    x: -100,
    y: 15,
    zIndex: 10,
  },
  {
    id: 2,
    image: "/services/ux-design.png",
    label: "UI / UX Design",
    alt: "Glass UI screens of a product dashboard floating in dark space",
    initialRotation: -10,
    x: -60,
    y: 0,
    zIndex: 20,
  },
  {
    id: 3,
    image: "/services/web-apps.png",
    label: "Web Development",
    alt: "Glowing code panels with HTML and script tags on glass layers",
    initialRotation: -5,
    x: -20,
    y: 5,
    zIndex: 30,
  },
  {
    id: 4,
    image: "/services/startup-branding.png",
    label: "Startup Launch",
    alt: "Futuristic network structure with blue and green data streams",
    initialRotation: 5,
    x: 20,
    y: -5,
    zIndex: 40,
  },
  {
    id: 5,
    image: "/services/strategy.png",
    label: "Digital Strategy",
    alt: "Elegant flowing gold and green growth curve artwork",
    initialRotation: 10,
    x: 60,
    y: 0,
    zIndex: 50,
  },
  {
    id: 6,
    image: "/services/creative-coding.png",
    label: "Creative Coding",
    alt: "Generative geometric sculpture in a gallery, wireframes and spirals",
    initialRotation: 20,
    x: 100,
    y: 15,
    zIndex: 60,
  },
];

interface HeroCardsProps {
  cardsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

export const HeroCards = ({ cardsRef }: HeroCardsProps) => {
  return (
    <>
      {CARDS.map((card, i) => (
        <div
          key={card.id}
          ref={(el) => {
            if (cardsRef.current) {
              cardsRef.current[i] = el;
            }
          }}
          className={cn(
            "absolute w-[clamp(150px,25vw,210px)] aspect-[3/4] rounded-[1rem] overflow-hidden",
            "border border-foreground/10 bg-card shadow-2xl",
            "transition-shadow duration-500 hover:shadow-primary/20 hover:border-primary/20 group"
          )}
          style={{
            zIndex: card.zIndex,
            transform: `rotate(${card.initialRotation}deg) translate(${card.x}px, ${card.y}px) scale(0.95)`,
          }}
        >
          <Image
            src={card.image}
            alt={card.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 180px, 210px"
          />
          {/* Label chip */}
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
            <span className="p-xs font-bold uppercase tracking-[0.15em] text-white/90">
              {card.label}
            </span>
          </div>
        </div>
      ))}
    </>
  );
};
