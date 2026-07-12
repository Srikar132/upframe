"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CustomButton from "@/components/ui/custom-button";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Service {
    title: string;
    description: string;
    image: string;
    href: string;
    /** grid placement */
    className?: string;
    /** horizontal layout — text left, image right */
    horizontal?: boolean;
}

const services: Service[] = [
    {
        title: "Brand Identity",
        description:
            "A full visual identity — logo, colours and type — that makes your product look established from day one.",
        image: "https://images.unsplash.com/photo-1622737133809-d95047b9e673?q=75&w=1600&auto=format&fit=crop",
        href: "/contactus",
        className: "md:row-span-2",
    },
    {
        title: "Startup Websites & Apps",
        description:
            "A great product still gets ignored without a solid site. We build fast, modern web apps that make early-stage startups look ready.",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=75&w=1600&auto=format&fit=crop",
        href: "/contactus",
        className: "md:col-span-1 lg:col-span-2",
        horizontal: true,
    },
    {
        title: "Digital Marketing Campaigns",
        description:
            "Campaigns built on what we'd actually click — clear, honest and made to convert.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=75&w=1600&auto=format&fit=crop",
        href: "/contactus",
    },
    {
        title: "AI Integrations",
        description:
            "We're engineers first. We wire in AI where it genuinely helps, and skip it where it's just hype.",
        image: "https://images.unsplash.com/photo-1773332585788-9104ec6f38ef?q=75&w=1600&auto=format&fit=crop",
        href: "/contactus",
    },
    {
        title: "Data Security",
        description:
            "Sensible, solid protection for your data and your users — built in from the start, not bolted on later.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=75&w=1600&auto=format&fit=crop",
        href: "/contactus",
        className: "md:col-span-2 lg:col-span-3",
        horizontal: true,
    },
];

/* ─── Service Card ──────────────────────────────────────── */
const ServiceCard = ({
    service,
    index,
}: {
    service: Service;
    index: number;
}) => {
    const { title, description, image, href, className, horizontal } = service;

    return (
        <Link
            href={href}
            className={cn(
                "service-card group relative block overflow-hidden rounded-[2rem] opacity-0",
                "bg-card ring-1 ring-border transition-all duration-500",
                "hover:ring-primary/40 hover:shadow-xl hover:shadow-primary/5",
                className
            )}
        >
            {/* Arrow */}
            <Button
                size="icon"
                variant="ghost"
                className={cn(
                    "absolute top-5 right-5 z-20 rounded-full shrink-0 text-foreground",
                    "bg-foreground/5 backdrop-blur-sm",
                    "transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                )}
                aria-label={`View ${title}`}
            >
                <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
            </Button>

            <div
                className={cn(
                    "flex h-full min-h-[380px]",
                    horizontal ? "flex-col md:flex-row" : "flex-col"
                )}
            >
                {/* Text */}
                <div
                    className={cn(
                        "flex flex-col gap-3 p-7 md:p-8",
                        horizontal && "md:w-[45%] md:shrink-0 md:justify-between"
                    )}
                >
                    <span className="p-xs font-bold tracking-[0.25em] text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4 className="font-black leading-tight tracking-tight text-foreground pr-10">
                        {title}
                    </h4>
                    <p className="p-sm text-muted-foreground leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Image — consistent cover treatment on every card */}
                <div
                    className={cn(
                        "relative flex-1 overflow-hidden",
                        horizontal
                            ? "min-h-[220px] md:min-h-0 m-3 md:m-4 md:ml-0 rounded-[1.4rem]"
                            : "min-h-[220px] m-3 md:m-4 mt-0 md:mt-0 rounded-[1.4rem]"
                    )}
                >
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                </div>
            </div>
        </Link>
    );
};

/* ─── Section ───────────────────────────────────────────── */
const OurServices = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const cards = gsap.utils.toArray<HTMLElement>(".service-card");
            gsap.fromTo(
                cards,
                { y: 60, autoAlpha: 0, scale: 0.96 },
                {
                    y: 0,
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1.0,
                    stagger: 0.12,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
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
        <section id="services" ref={sectionRef} className="section common-padding w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="section-header">
                <div className="flex flex-col gap-2">
                    <div className="header-label">Our Services</div>
                    <h2 className="font-black max-w-3xl leading-[1.05] tracking-tight text-foreground text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem]">
                        Everything we can{" "}
                        <br className="hidden md:block" />
                        build for you
                    </h2>
                </div>
                <CustomButton href="/contactus" className="self-start md:self-auto">
                    Start a Project
                </CustomButton>
            </div>

            {/* Bento Grid */}
            <div
                ref={containerRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
            >
                {services.map((service, index) => (
                    <ServiceCard key={service.title} service={service} index={index} />
                ))}
            </div>
        </section>
    );
};

export default OurServices;
