import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  /** Lime highlight variant with a text roll on hover. */
  isFlowing?: boolean;
  /** When set, renders as a Next.js Link instead of a <button>. */
  href?: string;
  /** Link-only attributes, used with `href`. */
  target?: string;
  rel?: string;
}

const CustomButton = ({ children, className, isFlowing, href, ...props }: CustomButtonProps) => {
  const rootClass = cn(
    "group inline-flex min-h-12 items-center justify-center rounded-md px-7 py-3 text-center text-sm font-bold uppercase tracking-widest nb-border nb-press",
    isFlowing ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground",
    className
  );

  const inner = isFlowing ? (
    <span className="relative block overflow-hidden whitespace-nowrap">
      <span className="relative block transition-transform duration-300 group-hover:-translate-y-full motion-reduce:transform-none motion-reduce:transition-none">
        <span className="block">{children}</span>
        <span className="absolute inset-x-0 top-full block" aria-hidden>
          {children}
        </span>
      </span>
    </span>
  ) : (
    <span>{children}</span>
  );

  if (href) {
    return (
      <Link href={href} className={rootClass} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={rootClass} {...props}>
      {inner}
    </button>
  );
};

export default CustomButton;
