import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const BLOCK_CLASS = {
  yellow: "bg-yellow",
  lilac: "bg-lilac",
  lime: "bg-lime",
  orange: "bg-orange",
  coral: "bg-coral",
  paper: "bg-paper",
} as const;

export type BlockColor = keyof typeof BLOCK_CLASS;

export interface Art {
  color: BlockColor;
  icon: LucideIcon;
  /** Custom artwork, see docs/image-prompts.md. The icon shows until it is set. */
  image?: string;
  alt: string;
}

interface ArtBlockProps {
  art: Art;
  sizes: string;
  className?: string;
  /** Load at once, for artwork above the fold. */
  eager?: boolean;
}

/** Flat color area holding a piece of artwork. The parent controls its size. */
export default function ArtBlock({ art, sizes, className, eager }: ArtBlockProps) {
  const Icon = art.icon;

  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden text-ink", BLOCK_CLASS[art.color], className)}>
      {art.image ? (
        <Image
          src={art.image}
          alt={art.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          className="object-cover"
        />
      ) : (
        <Icon aria-hidden="true" className="size-1/3 max-h-24 max-w-24" strokeWidth={1.75} />
      )}
    </div>
  );
}
