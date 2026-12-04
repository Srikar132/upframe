"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Starburst from "@/components/shared/starburst";
import CustomButton from "@/components/ui/custom-button";

gsap.registerPlugin(ScrollTrigger);

// Set to "/mission/globe.png" once the artwork exists (docs/image-prompts.md).
const globeImage: string | undefined = undefined;

export const HeroMission = () => {
  const globeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(globeRef.current, {
          rotation: 180,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="flex w-full items-center justify-center border-b-[length:var(--nb-border-base)] bg-lilac py-16 common-padding md:py-24 dark:bg-background"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 rounded-xl bg-card px-6 py-12 text-card-foreground nb-border nb-shadow-lg md:flex-row md:gap-16 md:px-16 md:py-16">
        <div className="relative aspect-square w-[clamp(180px,26vw,300px)] shrink-0 overflow-hidden rounded-full bg-yellow nb-border">
          <div ref={globeRef} className="absolute inset-0 flex items-center justify-center">
            {globeImage ? (
              <Image
                src={globeImage}
                alt="Illustrated globe with connection lines"
                fill
                sizes="300px"
                className="object-cover"
              />
            ) : (
              <Starburst className="size-3/4 fill-coral" />
            )}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 text-center md:items-start md:text-left">
          <p className="font-heading text-2xl font-bold leading-snug tracking-tight md:text-3xl">
            We build websites, apps and the software around them. You talk to the people doing the work, from the first
            call to launch and after.
          </p>

          <CustomButton isFlowing href="/contactus" className="min-w-52">
            Let&rsquo;s talk
          </CustomButton>
        </div>
      </div>
    </section>
  );
};
