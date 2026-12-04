import { Users } from "lucide-react";
import ArtBlock, { type Art } from "@/components/shared/art-block";
import Starburst from "@/components/shared/starburst";
import CustomButton from "@/components/ui/custom-button";

// Set `image` to "/about/team.jpg" (a real photo, preferred) or "/about/workspace.png".
const aboutArt: Art = { color: "lilac", icon: Users, alt: "The UPFRAME workspace" };

const About = () => (
  <section
    id="about"
    className="w-full border-y-[length:var(--nb-border-base)] bg-coral py-16 md:py-24 dark:bg-background"
  >
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 common-padding lg:grid-cols-2 lg:gap-16">
      {/* Text first in reading order, right column on desktop */}
      <div className="flex flex-col items-start gap-6 rounded-xl bg-card p-6 text-card-foreground nb-border nb-shadow-lg md:p-12 lg:order-2">
        <div className="header-label">About us</div>
        <h2>A small studio, close to your project</h2>
        <p className="p-xl">
          UPFRAME builds websites, apps and tools for businesses from Bhimavaram. We care about work that goes live and
          gets used every day.
        </p>
        <p className="p-base text-muted-foreground">
          We keep the team small on purpose. You talk to the people writing the code and designing the screens, with no
          account managers and no hand-offs.
        </p>
        <CustomButton href="/contactus">Contact us</CustomButton>
      </div>

      <div className="relative rounded-xl bg-card p-3 nb-border nb-shadow-lg sm:p-4 lg:order-1">
        <ArtBlock art={aboutArt} sizes="(max-width: 1023px) 100vw, 600px" className="aspect-[4/5] rounded-lg nb-border" />
        <Starburst className="absolute -top-6 -right-2 size-14 fill-orange sm:-right-6 sm:size-20" />
      </div>
    </div>
  </section>
);

export default About;
