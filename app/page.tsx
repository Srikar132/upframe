import Navbar from "@/components/shared/navbar";
import Hero from "@/components/main/hero";
import HeroShowcase from "@/components/main/hero-showcase";
import About from "@/components/main/about";
import Footer from "@/components/shared/footer";
import OurServices from "@/components/main/our-services";
import OurWorks from "@/components/main/our-works";
import { HeroMission } from "@/components/main/hero-mission";
import HashScroll from "@/components/shared/hash-scroll";

export default async function Home() {
  return (
    <>
      <main className="w-full min-h-screen relative bg-background">
        <HashScroll />
        <Navbar />

        {/* hero section */}
        <Hero />

        {/* card showcase */}
        <HeroShowcase />

        <HeroMission />

        <OurServices />

        {/* what we build */}
        {/* <HowWeApproach /> */}

        {/* our works */}
        <OurWorks />

        {/* about */}
        <About />


        {/* say yes */}
        {/* <SayOkay /> */}

        {/* footer */}
        <Footer />
      </main>
    </>
  );
}
