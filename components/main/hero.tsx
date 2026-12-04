"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MonitorSmartphone } from "lucide-react";
import ArtBlock, { type Art } from "@/components/shared/art-block";
import Starburst from "@/components/shared/starburst";
import CustomButton from "@/components/ui/custom-button";
import tokens from "@/design/tokens.json";

// Set `image` to "/hero/hero.webp" once the artwork exists (docs/image-prompts.md).
const heroArt: Art = {
  color: "lilac",
  icon: MonitorSmartphone,
  alt: "Illustration of a website shown on a laptop and a phone",
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reveal]", {
          autoAlpha: 0,
          y: parseFloat(tokens.motion.revealOffset),
          duration: parseFloat(tokens.motion.reveal) / 1000,
          stagger: parseFloat(tokens.motion.stagger) / 1000,
          ease: tokens.motion.gsapEase,
          clearProps: "all",
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden border-b-[length:var(--nb-border-base)] bg-yellow pt-28 pb-16 text-ink md:pt-36 lg:pt-36 lg:pb-16 dark:bg-background dark:text-foreground"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 common-padding lg:grid-cols-12">
        {/* Headline and actions */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div data-reveal className="relative">
            <h1>
              <span className="block rounded-lg bg-card px-5 pt-8 pb-16 text-card-foreground nb-border sm:mr-12 sm:px-8 sm:pt-10 sm:pb-20">
                We design &amp; build
              </span>{" "}
              <span className="relative -mt-10 mr-1 ml-3 block rounded-lg bg-lilac px-4 py-4 text-ink nb-border nb-shadow-lg sm:mr-2 sm:ml-6 sm:px-6">
                digital products
              </span>
            </h1>
            <Starburst className="absolute -top-6 -left-3 size-14 fill-orange sm:-left-6 sm:size-20" />
          </div>

          <p data-reveal className="max-w-xl p-xl font-medium">
            Websites, apps and software for businesses. Built properly, launched fast, and looked after.
          </p>

          <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <CustomButton href="/contactus">Start a project</CustomButton>
            <CustomButton href="/#portfolio" className="bg-card text-card-foreground">
              See our work
            </CustomButton>
          </div>
        </div>

        {/* Hero artwork */}
        <div data-reveal className="lg:col-span-5">
          <div className="rounded-lg bg-card p-3 nb-border nb-shadow-lg sm:p-4">
            <ArtBlock
              art={heroArt}
              eager
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="aspect-[3/2] rounded-md nb-border lg:aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
