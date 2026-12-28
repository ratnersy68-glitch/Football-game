import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Look = { variant?: "primary" | "secondary"; size?: "md" | "lg" };

// Dark text on the accent: white on #0085FF falls short of the 4.5:1 contrast minimum.
export function buttonClass({ variant = "primary", size = "lg" }: Look = {}, className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-sm font-medium whitespace-nowrap transition duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
    size === "lg" ? "min-h-12 px-6 text-base" : "min-h-11 px-4 text-[0.9375rem]",
    variant === "primary"
      ? "bg-accent text-ink hover:bg-accent-hover hover:shadow-[0_0_0_3px_rgb(0_133_255/0.28)]"
      : "border border-line-strong text-text hover:border-text hover:bg-panel",
    className,
  );
}

export function ButtonLink({ variant, size, className, children, ...props }: ComponentProps<typeof Link> & Look & { children: ReactNode }) {
  return (
    <Link className={buttonClass({ variant, size }, className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, type = "button", ...props }: ComponentProps<"button"> & Look) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}
