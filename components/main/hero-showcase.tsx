"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroCards, CARDS } from "./hero-cards";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroShowcase — pinned card stack that spreads out while scrolling.
 * Sits directly after the hero as its own clean section.
 */
const HeroShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(max-width: 767px)", () => {
        // No pinning on touch — the stacked pile gently fans open
        // as the section scrolls through the viewport.
        gsap.to(cardsRef.current, {
          x: (i) => CARDS[i].x * 1.25,
          y: (i) => CARDS[i].y * 0.6,
          rotation: (i) => CARDS[i].initialRotation * 1.1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 40%",
            scrub: 1,
          },
        });
      });

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 1.5,
          },
        });

        const spreadMultiplier = 230;
        tl.to(cardsRef.current, {
          x: (i) => (i - (CARDS.length - 1) / 2) * spreadMultiplier,
          rotation: 0,
          y: 0,
          scale: 1,
          stagger: {
            each: 0.02,
            from: "center",
          },
          ease: "power2.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70svh] md:min-h-[100svh] w-full overflow-hidden bg-muted flex flex-col items-center justify-center gap-12 md:gap-16 py-16 md:py-0"
    >
      {/* Header */}
      <div className="relative z-20 w-full max-w-7xl mx-auto common-padding flex flex-col items-center text-center gap-2">
        <div className="header-label">What We Build</div>
        <h2 className="font-black max-w-3xl leading-[1.05] tracking-tight text-foreground text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem]">
          Everything your product needs, <br className="hidden md:block" />
          under one frame
        </h2>
      </div>

      {/* Card stack — spreads while scrolling */}
      <div className="relative z-20 w-full max-w-7xl mx-auto h-[clamp(260px,38vh,380px)] flex items-center justify-center">
        <HeroCards cardsRef={cardsRef} />
      </div>
    </section>
  );
};

export default HeroShowcase;
