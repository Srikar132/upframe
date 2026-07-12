import type { Metadata } from "next";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import Contact from "@/components/main/contact";
import Confetti from "@/components/shared/confetti";

export const metadata: Metadata = {
  title: "Contact — UPFRAME",
  description:
    "Tell us about your project. A small team of final-year B.Tech students from Bhimavaram, building fast, modern websites and apps for real businesses.",
};

export default function ContactUsPage() {
  return (
    <main className="w-full min-h-screen relative bg-background flex flex-col">
      <Confetti />
      <Navbar />

      {/* offset below the fixed navbar */}
      <div className="pt-28 md:pt-36 flex-1">
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
