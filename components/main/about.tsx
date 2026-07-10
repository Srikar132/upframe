"use client";
import Image from "next/image";
import CustomButton from "@/components/ui/custom-button";
import { useLenis } from "@/providers/SmoothScrollProvider";

const About = () => {
  const lenis = useLenis();

  return (
    <section id="about" className="section bg-foreground text-background min-h-screen flex items-center rounded-2xl!">
      <div className="w-full max-w-7xl common-padding mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">

        {/* Left: Image Stack */}
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] md:aspect-[3/2] lg:aspect-[4/5] border border-background/10 shadow-2xl">
            <Image
              src="/about/office-team.png"
              alt="Modern Office Team"
              fill
              className="object-cover brightness-90 contrast-110"
            />
          </div>

          {/* Floating Purple Balls with Parallax */}
          {/* <div
            ref={ballsRef}
            className="absolute -top-16 -right-16 md:-top-24 md:-right-24 w-64 h-64 md:w-96 md:h-96 z-20 pointer-events-none filter drop-shadow-[0_20px_50px_rgba(124,93,250,0.4)]"
          >
            <Image
              src="/about/purple-balls.png"
              alt="Digital Connectivity Asset"
              fill
              className="object-contain"
            />
          </div> */}
        </div>

        {/* Right: Content Column */}
        <div className="flex flex-col gap-10 order-1 lg:order-2">
          {/* Reusing section-header pattern */}
          <div className="section-header !flex-col !items-start !mb-0 !gap-4">
            <div className="header-label text-background/50 ">
              About Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
              A student team that <br className="hidden md:block" /> builds like a studio
            </h2>
          </div>

          <div className="flex flex-col gap-8 max-w-xl">
            <p className="text-lg md:text-xl text-background/70 leading-relaxed font-medium">
              We&rsquo;re final-year B.Tech students from Bhimavaram who got tired of
              building things only for marks. Upframe is where we build for real —
              websites, apps and tools that go live and get used every day.
            </p>
            <p className="text-base md:text-lg text-background/50 leading-relaxed">
              We keep the team small on purpose. You talk to the people actually
              writing the code and pushing the pixels — no account managers, no
              hand-offs, no runaround. Just work we&rsquo;re proud to put our name on.
            </p>
          </div>

          <CustomButton
            className="w-fit"
            onClick={() => lenis?.scrollTo("#contact", { offset: -120 })}
          >
            Contact Us
          </CustomButton>
        </div>

      </div>
    </section>
  );
};

export default About;