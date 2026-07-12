import type { Metadata } from "next";
import { Tomorrow, Indie_Flower, Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

const barlowCondensed = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

const inter = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const dancingScript = Indie_Flower({
  subsets: ["latin"],
  variable: "--font-cursive",
  weight: ["400"],
})

const tomorrow = Tomorrow({
  subsets: ["latin"],
  variable: "--font-tomorrow",
  weight: ["400", "500", "600", "700"],
})



const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://upframe.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UPFRAME — Websites & apps, built by students",
    template: "%s | UPFRAME",
  },
  description:
    "A small team of final-year B.Tech students from Bhimavaram building fast, modern websites and apps for real businesses.",
  applicationName: "UPFRAME",
  keywords: [
    "UPFRAME",
    "web design",
    "web development",
    "Next.js agency",
    "student developers",
    "Bhimavaram",
    "brand identity",
  ],
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "UPFRAME",
    title: "UPFRAME — Websites & apps, built by students",
    description:
      "A small team of final-year B.Tech students from Bhimavaram building fast, modern websites and apps for real businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPFRAME — Websites & apps, built by students",
    description:
      "Fast, modern websites and apps for real businesses — built by a small student team from Bhimavaram.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        barlowCondensed.variable,
        inter.variable,
        dancingScript.variable,
        tomorrow.variable,
      )}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="theme"
        >
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}