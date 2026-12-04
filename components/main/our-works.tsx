"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomButton from "../ui/custom-button";
import { Badge } from "@/components/ui/badge";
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
        image: "/works/nala-armoire-page.webp",
        tags: ["E-Commerce", "Fashion"],
        url: "https://nalaarmoire.com",
        domain: "nalaarmoire.com",
    },
    {
        id: "2",
        title: "TreeKart",
        description: "Online store for mango fruits, tree saplings and plants.",
        image: "/works/treekart-page.webp",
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
const ProjectCard = ({ project }: { project: Project }) => {
    return (
        <Link
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="work-card group flex flex-col gap-4 opacity-0"
        >
            {/* Image — subtle zoom only. The square Creonex logo is contained, screenshots fill. */}
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-border aspect-video bg-white">
                <div className="absolute inset-0">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1023px) 100vw, 33vw"
                        className={cn(
                            "transition-transform duration-700 ease-out group-hover:scale-[1.04]",
                            project.image.endsWith(".webp") ? "object-cover object-top" : "object-contain p-4"
                        )}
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
            <div className="flex flex-col gap-3 px-1">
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

        },
        { scope: sectionRef }
    );

    return (
        <section id="portfolio" ref={sectionRef} className="section common-padding w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="section-header">
                <div className="flex flex-col gap-2">
                    <div className="header-label">Our Work</div>
                    <h2 className="font-black max-w-3xl leading-[1.05] tracking-tight text-foreground text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem]">
                        Real projects, live{" "}
                        <br className="hidden md:block" />
                        for real clients
                    </h2>
                </div>
                <CustomButton href="/contactus" className="self-start md:self-auto">
                    Start a Project
                </CustomButton>
            </div>

            {/* Grid */}
            <div
                ref={gridRef}
                className="mx-auto grid max-w-xl grid-cols-1 gap-x-5 gap-y-10 lg:max-w-none lg:grid-cols-3"
            >
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
};

export default OurWorks;
