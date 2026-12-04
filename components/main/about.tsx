"use client";
import Image from "next/image";
import CustomButton from "@/components/ui/custom-button";

const About = () => {
  return (
    <section id="about" className="section bg-foreground text-background min-h-screen flex items-center rounded-2xl!">
      <div className="w-full max-w-7xl common-padding mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">

        {/* Left: Image Stack */}
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] md:aspect-[3/2] lg:aspect-[4/5] border border-background/10 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1582005450386-52b25f82d9bb?q=75&w=1600&auto=format&fit=crop"
              alt="Our team collaborating in the studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover brightness-90 contrast-110"
            />
          </div>

        </div>

        {/* Right: Content Column */}
        <div className="flex flex-col gap-10 order-1 lg:order-2">
          {/* Reusing section-header pattern */}
          <div className="section-header !flex-col !items-start !mb-0 !gap-4">
            <div className="header-label text-background/50 ">
              About Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
              A small studio, <br className="hidden md:block" /> close to your project
            </h2>
          </div>

          <div className="flex flex-col gap-8 max-w-xl">
            <p className="text-lg md:text-xl text-background/70 leading-relaxed font-medium">
              UPFRAME builds websites, apps and tools for businesses from Bhimavaram.
              We care about work that goes live and gets used every day.
            </p>
            <p className="text-base md:text-lg text-background/50 leading-relaxed">
              We keep the team small on purpose. You talk to the people writing the
              code and designing the screens, with no account managers and no
              hand-offs.
            </p>
          </div>

          <CustomButton href="/contactus" className="w-fit">
            Contact Us
          </CustomButton>
        </div>

      </div>
    </section>
  );
};

export default About;