"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { List, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Menu from "./menu";
import { ThemeToggle } from "./theme-toggle";
import CustomButton from "@/components/ui/custom-button";
import { useLenis } from "@/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastScrollY = useRef(0);
    const closeMenu = useCallback(() => setMenuOpen(false), []);
    const lenis = useLenis();

    // Lock scroll while the mobile menu is open
    useEffect(() => {
        if (menuOpen) lenis?.stop();
        else lenis?.start();
        return () => lenis?.start();
    }, [menuOpen, lenis]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const scrollingDown = currentScrollY > lastScrollY.current;

            if (scrollingDown && currentScrollY > 150) {
                setHidden(true);
            } else if (!scrollingDown || currentScrollY < 50) {
                setHidden(false);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                aria-label="Main"
                onFocus={() => setHidden(false)}
                className={cn(
                    "fixed top-4 left-0 w-full px-4 transition-transform duration-500 motion-reduce:transition-none md:top-6",
                    menuOpen ? "z-[70]" : "z-50",
                    hidden && !menuOpen && "-translate-y-[160%]"
                )}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-lg bg-card px-3 text-card-foreground nb-border nb-shadow-md md:h-20 md:px-5">

                    {/* LEFT - LOGO */}
                    <Link href="/#home" className="flex min-h-11 items-center gap-3 rounded-sm">
                        <span className="flex size-11 items-center justify-center rounded-sm bg-yellow font-bold text-ink nb-border-thin">
                            UF
                        </span>
                        <span className="hidden text-xl font-bold tracking-tight sm:block">UPFRAME</span>
                    </Link>

                    {/* CENTER - LINKS */}
                    <div className="hidden items-center gap-2 lg:flex">
                        {["Home", "Services", "Portfolio", "About"].map((item) => (
                            <Link
                                key={item}
                                href={`/#${item.toLowerCase()}`}
                                className="flex min-h-11 items-center rounded-sm px-4 text-sm font-bold underline-offset-8 hover:underline hover:decoration-2"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* RIGHT - CTA & MENU */}
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <CustomButton href="/contactus" className="hidden min-h-11 px-5 py-2 nb-press-sm lg:inline-flex">
                            Start a project
                        </CustomButton>

                        <Button
                            onClick={() => setMenuOpen(!menuOpen)}
                            variant="default"
                            size="icon"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            className="size-11 lg:hidden"
                        >
                            {menuOpen ? <X className="size-5" /> : <List className="size-5" />}
                        </Button>
                    </div>
                </div>
            </nav>

            <Menu open={menuOpen} onClose={closeMenu} />
        </>
    );
};

export default Navbar;