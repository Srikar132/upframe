"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroCards, CARDS } from "./hero-cards";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroShowcase — the markup is the finished row or grid. On desktop, with motion
 * allowed, the cards start as a pile and spread out while the section is pinned.
 */
const HeroShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLLIElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(cardsRef.current, {
          // distance from each card's place in the row to the middle of the row
          x: (_, card: HTMLElement) =>
            (card.parentElement?.clientWidth ?? 0) / 2 - (card.offsetLeft + card.offsetWidth / 2),
          y: (i) => Math.abs(i - (CARDS.length - 1) / 2) * 8,
          rotation: (i) => CARDS[i].pileRotation,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center justify-center gap-12 overflow-hidden border-b-[length:var(--nb-border-base)] bg-muted py-16 md:gap-16 lg:min-h-[100svh]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 text-center common-padding">
        <div className="header-label">What We Build</div>
        <h2 className="max-w-4xl">
          Everything your product needs, <br className="hidden md:block" />
          under one frame
        </h2>
      </div>

      <div className="mx-auto w-full max-w-7xl common-padding">
        <HeroCards cardsRef={cardsRef} />
      </div>
    </section>
  );
};

export default HeroShowcase;
