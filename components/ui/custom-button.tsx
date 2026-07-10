"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  isFlowing?: boolean;
}

const CustomButton = ({ children, className, isFlowing, ...props }: CustomButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const swapRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP({ scope: buttonRef });

  const onMouseEnter = contextSafe(() => {
    // Fill Animation
    gsap.to(fillRef.current, {
      y: "0%",
      duration: 0.4,
      ease: "power3.out",
    });

    // Text slides up, duplicate rolls in from below
    if (isFlowing && swapRef.current) {
      gsap.to(swapRef.current, {
        yPercent: -100,
        color: "var(--primary)",
        duration: 0.45,
        ease: "power3.out",
      });
    } else if (textRef.current) {
      gsap.to(textRef.current, {
        color: "var(--primary)",
        duration: 0.4,
        ease: "power3.out",
      });
    }

    gsap.to(buttonRef.current, {
      scale: 1.02,
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  });

  const onMouseLeave = contextSafe(() => {
    // Fill Reset
    gsap.to(fillRef.current, {
      y: "100%",
      duration: 0.4,
      ease: "power3.inOut",
    });

    // Text rolls back down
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

    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power3.inOut",
    });
  });

  return (
    <button
      ref={buttonRef}
      className={cn(
        "relative overflow-hidden group rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 px-8 py-4 border border-primary",
        isFlowing ? "bg-[#D4F242] text-black" : "bg-primary text-primary-foreground",
        className
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {/* Fill Layer - Responsive to theme via CSS variables or classes */}
      <div
        ref={fillRef}
        className="absolute inset-0 bg-white dark:bg-zinc-900 translate-y-[100%] pointer-events-none"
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
        <span 
          ref={textRef}
          className="relative z-10"
        >
          {children}
        </span>
      )}
    </button>
  );
};

export default CustomButton;
