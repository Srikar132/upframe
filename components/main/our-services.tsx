"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Bot, Lightbulb, Megaphone, MonitorSmartphone, ShieldCheck } from "lucide-react";
import ArtBlock, { type Art } from "@/components/shared/art-block";
import CustomButton from "@/components/ui/custom-button";
import tokens from "@/design/tokens.json";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface Service {
    title: string;
    description: string;
    href: string;
    art: Art;
    /** grid placement */
    className?: string;
    /** horizontal layout — text left, art right */
    horizontal?: boolean;
}

// To add artwork, set `art.image`, for example "/services/brand.png".
const services: Service[] = [
    {
        title: "Brand Identity",
        description:
            "A full visual identity — logo, colours and type — that makes your product look established from day one.",
        href: "/contactus",
        art: { color: "yellow", icon: Lightbulb, alt: "Illustration of a design desk with swatches and a business card" },
        className: "md:row-span-2",
    },
    {
        title: "Startup Websites & Apps",
        description:
            "A great product still gets ignored without a solid site. We build fast, modern web apps that make early-stage startups look ready.",
        href: "/contactus",
        art: { color: "lilac", icon: MonitorSmartphone, alt: "Illustration of a laptop and a phone with matching layouts" },
        className: "md:col-span-1 lg:col-span-2",
        horizontal: true,
    },
    {
        title: "Digital Marketing Campaigns",
        description: "Campaigns built on what we'd actually click — clear, honest and made to convert.",
        href: "/contactus",
        art: { color: "coral", icon: Megaphone, alt: "Illustration of a megaphone with speech bubbles" },
    },
    {
        title: "AI Integrations",
        description: "We're engineers first. We wire in AI where it genuinely helps, and skip it where it's just hype.",
        href: "/contactus",
        art: { color: "lime", icon: Bot, alt: "Illustration of a robot head connected to an app window" },
    },
    {
        title: "Data Security",
        description:
            "Sensible, solid protection for your data and your users — built in from the start, not bolted on later.",
        href: "/contactus",
        art: { color: "orange", icon: ShieldCheck, alt: "Illustration of a shield, padlock and server stack" },
        className: "md:col-span-2 lg:col-span-3",
        horizontal: true,
    },
];

/* ─── Service Card ──────────────────────────────────────── */
const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
    const { title, description, href, art, className, horizontal } = service;

    return (
        // the wrapper takes the scroll reveal, the link takes the hover and press
        <div className={cn("service-card", className)}>
            <Link
                href={href}
                className={cn(
                    "group flex h-full min-h-[380px] flex-col overflow-hidden rounded-lg bg-card text-card-foreground nb-border nb-press",
                    horizontal && "md:flex-row"
                )}
            >
                <div className={cn("flex flex-col gap-4 p-6 md:p-8", horizontal && "md:w-[45%] md:shrink-0")}>
                    <div className="flex items-center justify-between gap-4">
                        <span className="rounded-sm bg-background px-3 py-1 p-xs font-bold text-foreground nb-border-thin">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                            aria-hidden="true"
                            className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground nb-border-thin"
                        >
                            <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                        </span>
                    </div>
                    <h4>{title}</h4>
                    <p className="p-sm text-muted-foreground">{description}</p>
                </div>

                <ArtBlock
                    art={art}
                    sizes={horizontal ? "(max-width: 767px) 100vw, 55vw" : "(max-width: 767px) 100vw, 33vw"}
                    className={cn(
                        "m-3 mt-0 min-h-[220px] flex-1 rounded-md nb-border md:m-4 md:mt-0",
                        horizontal && "md:mt-4 md:ml-0 md:min-h-0"
                    )}
                />
            </Link>
        </div>
    );
};

/* ─── Section ───────────────────────────────────────────── */
const OurServices = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".service-card", {
                    autoAlpha: 0,
                    y: parseFloat(tokens.motion.revealOffset),
                    duration: parseFloat(tokens.motion.reveal) / 1000,
                    stagger: parseFloat(tokens.motion.stagger) / 1000,
                    ease: tokens.motion.gsapEase,
                    clearProps: "all",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                        once: true,
                    },
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section id="services" ref={sectionRef} className="section common-padding w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="section-header">
                <div className="flex flex-col gap-2">
                    <div className="header-label">Our Services</div>
                    <h2 className="max-w-3xl">
                        Everything we can <br className="hidden md:block" />
                        build for you
                    </h2>
                </div>
                <CustomButton href="/contactus" className="self-start md:self-auto">
                    Start a Project
                </CustomButton>
            </div>

            {/* Bento Grid */}
            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {services.map((service, index) => (
                    <ServiceCard key={service.title} service={service} index={index} />
                ))}
            </div>
        </section>
    );
};

export default OurServices;
