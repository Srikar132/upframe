"use client";

import Image from "next/image";
import CustomButton from "@/components/ui/custom-button";
import { useLenis } from "@/providers/SmoothScrollProvider";

const HeroSection = () => {
  const lenis = useLenis();

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-background flex flex-col items-center justify-center pt-20">
      {/* Smoke edge accents (light theme only) */}
      <div className="absolute -left-18 top-0 bottom-0 w-[200px] md:w-[300px] pointer-events-none opacity-60 dark:hidden">
        <Image src="/hero/smoke-left.png" alt="" fill className="object-contain object-left" priority />
      </div>
      <div className="absolute -right-20 top-30 bottom-0 w-[200px] md:w-[300px] pointer-events-none opacity-60 dark:hidden">
        <Image src="/hero/smoke-right.png" alt="" fill className="object-contain object-right" priority />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto common-padding flex flex-col items-center text-center gap-6 md:gap-8">
        {/* Headline */}
        <h1 className="max-w-5xl text-foreground tracking-tight text-[clamp(3rem,14vw,4.5rem)] leading-[0.95] md:text-[5.5rem] md:leading-[0.9] lg:text-[6rem] lg:leading-[0.88] xl:text-[7.5rem] xl:leading-[0.87]">
          We design &amp; build <br className="hidden md:block" />
          <span className="text-primary">digital products</span>
        </h1>

        {/* Supporting copy */}
        <p className="p-xl max-w-2xl text-foreground/60 font-medium">
          We&rsquo;re a small crew of final-year B.Tech students who build fast,
          modern websites and apps for real businesses — and we treat your
          project like it&rsquo;s our own.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-2">
          <CustomButton onClick={() => lenis?.scrollTo("#contact", { offset: -120 })}>
            Start a Project
          </CustomButton>
          <a
            href="#portfolio"
            className="group relative inline-flex items-center gap-2 p-sm font-bold uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors"
          >
            See Our Work
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            <span className="absolute left-0 -bottom-1 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
          </a>
        </div>
      </div>

      {/* ── Bottom info bar ── */}
      <div className="absolute bottom-5 left-0 right-0 z-30 w-full max-w-7xl mx-auto common-padding flex justify-between items-end">
        <div className="flex flex-col gap-2">
          <span className="p-xs uppercase tracking-[0.3em] text-foreground/60">Scroll to explore</span>
          <div className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>

        <p className="hidden md:block text-foreground/30 p-xs font-bold tracking-[0.2em] uppercase text-right leading-relaxed">
          Built by students. <br /> Shipped like professionals.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
