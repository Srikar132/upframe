"use client";

import { useEffect } from "react";
import { useLenis } from "@/providers/SmoothScrollProvider";

/**
 * Scrolls to the URL hash after navigating to the homepage from another route
 * (e.g. clicking "/#services" from /contactus). Mounts with the home route, so
 * it fires on every navigation into `/`. Falls back to native scroll if Lenis
 * is disabled (reduced-motion).
 */
export default function HashScroll() {
  const lenis = useLenis();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const target = document.querySelector(hash);
    if (!target) return;

    const id = setTimeout(() => {
      if (lenis) {
        lenis.scrollTo(hash, { offset: -120 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 120);

    return () => clearTimeout(id);
  }, [lenis]);

  return null;
}
