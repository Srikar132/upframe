import type { Metadata } from "next";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import Contact from "@/components/main/contact";
import Confetti from "@/components/shared/confetti";

const description = "Tell us about your project. We reply to every message within one business day.";
// Defining openGraph here replaces the layout's, so the shared image is listed again.
const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "UPFRAME — websites, apps and software" };

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contactus" },
  openGraph: {
    type: "website",
    siteName: "UPFRAME",
    url: "/contactus",
    title: "Contact | UPFRAME",
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title: "Contact | UPFRAME", description, images: [image] },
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
