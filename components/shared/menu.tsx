"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import CustomButton from "@/components/ui/custom-button";
import tokens from "@/design/tokens.json";

const LINKS = ["Home", "Services", "Portfolio", "About"];

type Props = {
    open: boolean;
    onClose: () => void;
    className?: string;
};

const Menu = ({ open, onClose, className = "" }: Props) => {
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    useGSAP(
        () => {
            if (!open) return;
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("li", {
                    autoAlpha: 0,
                    y: parseFloat(tokens.motion.revealOffset),
                    duration: parseFloat(tokens.motion.reveal) / 1000,
                    stagger: parseFloat(tokens.motion.stagger) / 1000,
                    ease: tokens.motion.gsapEase,
                    clearProps: "all",
                });
            });
        },
        { dependencies: [open], scope: overlayRef, revertOnUpdate: true }
    );

    return (
        <div
            ref={overlayRef}
            data-lenis-prevent
            className={cn(
                "fixed inset-0 z-[60] flex-col overflow-y-auto bg-yellow pt-28 pb-8 text-ink common-padding md:pt-36 lg:hidden",
                open ? "flex" : "hidden",
                className
            )}
        >
            <nav aria-label="Mobile" className="mx-auto flex w-full max-w-xl flex-col gap-6">
                <ul className="flex flex-col gap-4">
                    {LINKS.map((item) => (
                        <li key={item}>
                            <Link
                                href={`/#${item.toLowerCase()}`}
                                onClick={onClose}
                                className="block rounded-md bg-paper px-6 py-4 font-heading text-3xl font-bold tracking-tight text-ink nb-border nb-press"
                            >
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>

                <CustomButton href="/contactus" onClick={onClose} className="w-full">
                    Start a project
                </CustomButton>
            </nav>
        </div>
    );
};

export default Menu;
