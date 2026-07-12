"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  isFlowing?: boolean;
  /** When set, renders as a Next.js Link instead of a <button>. */
  href?: string;
}

const CustomButton = ({ children, className, isFlowing, href, ...props }: CustomButtonProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const swapRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP({ scope: rootRef });

  const onMouseEnter = contextSafe(() => {
    gsap.to(fillRef.current, { y: "0%", duration: 0.4, ease: "power3.out" });

    if (isFlowing && swapRef.current) {
      gsap.to(swapRef.current, {
        yPercent: -100,
        color: "var(--primary)",
        duration: 0.45,
        ease: "power3.out",
      });
    } else if (textRef.current) {
      gsap.to(textRef.current, { color: "var(--primary)", duration: 0.4, ease: "power3.out" });
    }

    gsap.to(rootRef.current, { scale: 1.02, duration: 0.3, ease: "back.out(1.7)" });
  });

  const onMouseLeave = contextSafe(() => {
    gsap.to(fillRef.current, { y: "100%", duration: 0.4, ease: "power3.inOut" });

    if (isFlowing && swapRef.current) {
      gsap.to(swapRef.current, {
        yPercent: 0,
        color: "currentColor",
        duration: 0.45,
        ease: "power3.inOut",
      });
    } else if (textRef.current) {
      gsap.to(textRef.current, {
        color: "var(--primary-foreground)",
        duration: 0.4,
        ease: "power3.inOut",
      });
    }

    gsap.to(rootRef.current, { scale: 1, duration: 0.3, ease: "power3.inOut" });
  });

  const rootClass = cn(
    "relative inline-block overflow-hidden group rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 px-8 py-4 border border-primary text-center",
    isFlowing ? "bg-gold text-gold-foreground" : "bg-primary text-primary-foreground",
    className
  );

  const inner = (
    <>
      {/* Fill Layer — theme background token, slides up on hover */}
      <div
        ref={fillRef}
        className="absolute inset-0 bg-background translate-y-[100%] pointer-events-none"
      />

      {isFlowing ? (
        /* Vertical text-swap on hover — current line rolls up, duplicate rolls in */
        <span className="relative block overflow-hidden whitespace-nowrap z-10">
          <span ref={swapRef} className="relative block will-change-transform">
            <span className="block">{children}</span>
            <span className="absolute inset-x-0 top-full block" aria-hidden>
              {children}
            </span>
          </span>
        </span>
      ) : (
        <span ref={textRef} className="relative z-10">
          {children}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        ref={rootRef as React.Ref<HTMLAnchorElement>}
        className={rootClass}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={rootRef as React.Ref<HTMLButtonElement>}
      className={rootClass}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {inner}
    </button>
  );
};

export default CustomButton;
