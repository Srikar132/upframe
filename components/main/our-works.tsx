"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLOCK_CLASS, type BlockColor } from "@/components/shared/art-block";
import CustomButton from "@/components/ui/custom-button";
import { Badge } from "@/components/ui/badge";
import tokens from "@/design/tokens.json";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    /** "page" fills the frame; "logo" sits contained on the block color. */
    imageType: "page" | "logo";
    color: BlockColor;
    tags: string[];
    url: string;
}

const projects: Project[] = [
    {
        id: "1",
        title: "Nala Armoire",
        description: "E-commerce store for custom embroidered fashion and apparel.",
        image: "/works/nala-armoire-page.webp",
        imageType: "page",
        color: "lilac",
        tags: ["E-Commerce", "Fashion"],
        url: "https://nalaarmoire.com",
    },
    {
        id: "2",
        title: "TreeKart",
        description: "Online store for mango fruits, tree saplings and plants.",
        image: "/works/treekart-page.webp",
        imageType: "page",
        color: "lime",
        tags: ["E-Commerce", "Agriculture"],
        url: "https://treekart.in",
    },
    {
        id: "3",
        title: "Creonex",
        description: "Business platform website built for creators and learners.",
        image: "/works/creonex.jpg",
        imageType: "logo",
        color: "yellow",
        tags: ["Business", "Education"],
        url: "https://creonex.in",
    },
];

/* ─── Project image ────────────────────────────────────────── */
const ProjectImage = ({ project }: { project: Project }) => (
    // pointer shortcut only: the "Visit site" button is the keyboard and screen reader link
    <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-lg bg-card text-card-foreground nb-border nb-press"
    >
        <div className={cn("relative aspect-video", BLOCK_CLASS[project.color])}>
            {project.imageType === "page" ? (
                <Image src={project.image} alt="" fill sizes="(max-width: 1023px) 100vw, 400px" className="object-cover object-top" />
            ) : (
                <div className="absolute inset-y-[12%] left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-lg bg-paper nb-border nb-shadow-md">
                    <Image src={project.image} alt="" fill sizes="220px" className="object-contain p-3" />
                </div>
            )}
        </div>
    </a>
);

/* ─── Project ──────────────────────────────────────────────── */
const ProjectItem = ({ project }: { project: Project }) => (
    <article className="work-card flex flex-col gap-6">
        <ProjectImage project={project} />

        <div className="flex flex-1 flex-col items-start gap-4">
            <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                        {tag}
                    </Badge>
                ))}
            </div>
            <h3>{project.title}</h3>
            <p className="p-base text-muted-foreground">{project.description}</p>
            {/* mt-auto lines the buttons up across the row */}
            <CustomButton
                href={project.url}
                className="mt-auto nb-press-sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} website`}
            >
                Visit site
            </CustomButton>
        </div>
    </article>
);

/* ─── Section ──────────────────────────────────────────────── */
const OurWorks = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".work-card", {
                    autoAlpha: 0,
                    y: parseFloat(tokens.motion.revealOffset),
                    duration: parseFloat(tokens.motion.reveal) / 1000,
                    stagger: parseFloat(tokens.motion.stagger) / 1000,
                    ease: tokens.motion.gsapEase,
                    clearProps: "all",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 85%",
                        once: true,
                    },
                });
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
                    <h2 className="max-w-3xl">
                        Real projects, live <br className="hidden md:block" />
                        for real clients
                    </h2>
                </div>
                <CustomButton href="/contactus" className="self-start md:self-auto">
                    Start a Project
                </CustomButton>
            </div>

            {/* One row from 1024 px, a single column below */}
            <div ref={gridRef} className="mx-auto grid max-w-xl grid-cols-1 gap-x-6 gap-y-16 lg:max-w-none lg:grid-cols-3">
                {projects.map((project) => (
                    <ProjectItem key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
};

export default OurWorks;
