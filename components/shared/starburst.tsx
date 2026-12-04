import { cn } from "@/lib/utils";

const POINTS = 12;
const OUTER = 47;
const INNER = 35;

const path = Array.from({ length: POINTS * 2 }, (_, i) => {
  const radius = i % 2 === 0 ? OUTER : INNER;
  const angle = (Math.PI * i) / POINTS;
  const x = (50 + radius * Math.sin(angle)).toFixed(2);
  const y = (50 - radius * Math.cos(angle)).toFixed(2);
  return `${i === 0 ? "M" : "L"}${x} ${y}`;
}).join(" ");

/** Decorative sticker. Set size, position, and fill (`fill-coral`, `fill-orange`) via className. */
export default function Starburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={cn("pointer-events-none", className)}>
      <path
        d={`${path} Z`}
        className="stroke-ink"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: "var(--nb-border-base)" }}
      />
    </svg>
  );
}
