"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import CustomButton from "@/components/ui/custom-button";

const LINKS = ["Home", "Services", "Portfolio", "About"];

type Props = {
    open: boolean;
    onClose: () => void;
    className?: string;
};

const Menu = ({ open, onClose, className = "" }: Props) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

    useGSAP(
        () => {
            if (open) {
                gsap.set(overlayRef.current, { display: "flex" });
                gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.4, ease: "power3.out" });
                gsap.fromTo(
                    itemsRef.current,
                    { autoAlpha: 0, y: 30 },
                    { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power3.out", delay: 0.1 }
                );
            } else {
                gsap.to(overlayRef.current, {
                    autoAlpha: 0,
                    duration: 0.35,
                    ease: "power3.inOut",
                    onComplete: () => {
                        gsap.set(overlayRef.current, { display: "none" });
                    },
                });
            }
        },
        { dependencies: [open], scope: overlayRef }
    );

    return (
        <div
            ref={overlayRef}
            className={cn(
                "fixed inset-0 z-[60] min-h-[100svh] hidden opacity-0 flex-col items-center justify-center gap-10 bg-background/95 backdrop-blur-2xl common-padding lg:hidden",
                className
            )}
        >
            <nav className="flex flex-col items-center gap-6">
                <ul className="flex flex-col items-center gap-6">
                    {LINKS.map((item, i) => (
                        <li
                            key={item}
                            ref={(el) => {
                                itemsRef.current[i] = el;
                            }}
                        >
                            <Link
                                href={`/#${item.toLowerCase()}`}
                                onClick={onClose}
                                className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground/80 hover:text-foreground transition-colors"
                            >
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="mt-6">
                    <CustomButton href="/contactus" onClick={onClose}>
                        CONTACT US
                    </CustomButton>
                </div>
            </nav>
        </div>
    );
};

export default Menu;
