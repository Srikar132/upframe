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

          <CustomButton href="/contactus" className="w-fit">
            Contact Us
          </CustomButton>
        </div>

      </div>
    </section>
  );
};

export default About;