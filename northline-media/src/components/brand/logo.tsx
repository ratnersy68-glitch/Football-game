import Image from "next/image";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { markPaths } from "./logo-paths";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox={markPaths.viewBox} className={className} aria-hidden="true" focusable="false">
      <path d={markPaths.stroke} fill="currentColor" />
      <path d={markPaths.corner} className="fill-accent" />
    </svg>
  );
}

/** Supplied logo artwork, with a text fallback for when the brand name changes. */
export function Logo({ variant = "horizontal", className }: { variant?: "horizontal" | "stacked"; className?: string }) {
  const src = site.logo[variant];
  if (src) {
    const [width, height] = variant === "horizontal" ? [1606, 218] : [1259, 473];
    return (
      <Image src={src} alt={site.name} width={width} height={height} unoptimized loading={variant === "horizontal" ? "eager" : "lazy"} className={cn("w-auto", className)} />
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Mark className="h-full max-h-8 w-auto" />
      <span className="font-display text-base font-semibold tracking-wide">{site.name}</span>
    </span>
  );
}
