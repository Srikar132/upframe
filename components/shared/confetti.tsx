"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

/**
 * One-shot celebration burst fired on mount (used on /contactus).
 * A center pop plus two side "paper cannons". Respects reduced-motion.
 */
export default function Confetti() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Brand palette — violet primary + lime gold + paper white
    const colors = ["#8b5cf6", "#a78bfa", "#D4F242", "#ffffff"];

    // Center pop
    confetti({
      particleCount: 140,
      spread: 100,
      startVelocity: 48,
      origin: { y: 0.55 },
      colors,
      scalar: 1.15,
      ticks: 250,
    });

    // Side paper cannons for ~1s
    const end = Date.now() + 1000;
    let raf = 0;
    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 60,
        startVelocity: 55,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 60,
        startVelocity: 55,
        origin: { x: 1, y: 0.65 },
        colors,
      });
      if (Date.now() < end) raf = requestAnimationFrame(frame);
    };
    frame();

    return () => cancelAnimationFrame(raf);
  }, []);

  return null;
}
