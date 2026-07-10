"use client";

import React, { useRef } from "react";
import Image from "next/image";
import CustomButton from "@/components/ui/custom-button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroMission Component
 * Restyled as a premium centered pill with a custom background color.
 */
export const HeroMission = () => {
  const globeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(() => {
    // Scroll-triggered rotation for the globe
    gsap.to(globeRef.current, {
      rotation: 180,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="w-full min-h-[100svh] flex items-center justify-center common-padding py-16 md:py-0">
      <div className="relative w-full max-w-7xl mx-auto h-auto py-12 md:py-0 md:h-[500px] bg-surface rounded-[3rem] md:rounded-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 px-8 md:px-24 overflow-hidden shadow-2xl">
        {/* Subtle texture or glow could be added here */}
        
        <div ref={globeRef} className="relative w-[clamp(140px,18vw,240px)] aspect-square shrink-0">
          <Image 
            src="/hero/globe.png" 
            alt="Rotating Globe" 
            fill 
            className="object-contain brightness-110 contrast-125" 
            priority 
          />
        </div>
        
        <div className="flex flex-col gap-10 max-w-2xl text-center md:text-left items-center md:items-start">
          <p className="text-surface-foreground/80 p-xl font-medium leading-[1.4] tracking-tight">
            We started Upframe in our final year of B.Tech because we&rsquo;d
            rather build real products than just read about them. Websites, apps,
            the occasional AI experiment — we build them properly, and we&rsquo;re
            genuinely invested in yours.
          </p>

          <CustomButton
            isFlowing
            onClick={() => lenis?.scrollTo("#contact", { offset: -120 })}
            className="w-[clamp(180px,22vw,240px)] h-auto py-5 md:py-6 border-none"
          >
            let&rsquo;s talk
          </CustomButton>
        </div>
      </div>
    </section>
  );
};
