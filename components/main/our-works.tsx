"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomButton from "../ui/custom-button";
import { Badge } from "@/components/ui/badge";
import { useLenis } from "@/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    url: string;
    domain: string;
}

const projects: Project[] = [
    {
        id: "1",
        title: "Nala Armoire",
        description: "E-commerce store for custom embroidered fashion and apparel.",
        image: "/works/nala-armoire.jpg",
        tags: ["E-Commerce", "Fashion"],
        url: "https://nalaarmoire.com",
        domain: "nalaarmoire.com",
    },
    {
        id: "2",
        title: "TreeKart",
        description: "Online store for mango fruits, tree saplings and plants.",
        image: "/works/treekart.png",
        tags: ["E-Commerce", "Agriculture"],
        url: "https://treekart.in",
        domain: "treekart.in",
    },
    {
        id: "3",
        title: "Creonex",
        description: "Business platform website built for creators and learners.",
        image: "/works/creonex.jpg",
        tags: ["Business", "Education"],
        url: "https://creonex.in",
        domain: "creonex.in",
    },
];

/* ─── Project Card ─────────────────────────────────────────── */
const ProjectCard = ({
    project,
    index,
}: {
    project: Project;
    index: number;
}) => {
    return (
        <Link
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "work-card group flex flex-col gap-4 opacity-0",
                // editorial stagger — right column starts lower on desktop
                index % 2 === 1 && "md:mt-20"
            )}
        >
            {/* Image — subtle zoom only, no distortion */}
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-border aspect-[4/3]">
                <div className="work-img absolute -inset-[8%] will-change-transform">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        draggable={false}
                    />
                </div>

                {/* Arrow chip — appears on hover */}
                <div
                    className={cn(
                        "absolute top-4 right-4 z-10 w-10 h-10 rounded-full",
                        "bg-background/80 backdrop-blur-sm text-foreground",
                        "flex items-center justify-center",
                        "opacity-0 translate-y-1 transition-all duration-300",
                        "group-hover:opacity-100 group-hover:translate-y-0"
                    )}
                >
                    <ArrowUpRight size={16} />
                </div>
            </div>

            {/* Meta */}
            <div className="flex items-start justify-between gap-4 px-1">
                <div className="flex flex-col gap-2.5">
                    <h4 className="font-bold leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                        {project.title}
                    </h4>
                    <p className="p-sm text-muted-foreground max-w-md">
                        {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="outline">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </div>
                <span className="p-xs text-muted-foreground tracking-[0.15em] shrink-0 pt-1.5 uppercase">
                    {project.domain}
                </span>
            </div>
        </Link>
    );
};

/* ─── Section ──────────────────────────────────────────────── */
const OurWorks = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const lenis = useLenis();

    useGSAP(
        () => {
            const cards = gsap.utils.toArray<HTMLElement>(".work-card");

            // Staggered reveal on scroll
            gsap.fromTo(
                cards,
                { y: 60, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 1.0,
                    stagger: 0.14,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 85%",
                        toggleActions: "play none none none",
                        once: true,
                    },
                }
            );

            // Gentle per-image parallax while scrolling
            cards.forEach((card) => {
                const img = card.querySelector(".work-img");
                if (!img) return;
                gsap.fromTo(
                    img,
                    { yPercent: -5 },
                    {
                        yPercent: 5,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    }
                );
            });
        },
        { scope: sectionRef }
    );

    return (
        <section id="portfolio" ref={sectionRef} className="section common-padding w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="section-header">
                <div className="flex flex-col gap-2">
                    <div className="header-label">Our Work</div>
                    <h4 className="font-black max-w-3xl leading-[1.05] tracking-tight text-foreground">
                        Real projects, live{" "}
                        <br className="hidden md:block" />
                        for real clients
                    </h4>
                </div>
                <CustomButton
                    className="self-start md:self-auto"
                    onClick={() => lenis?.scrollTo("#contact", { offset: -120 })}
                >
                    Start a Project
                </CustomButton>
            </div>

            {/* Grid */}
            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 md:gap-y-14"
            >
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

export default OurWorks;
