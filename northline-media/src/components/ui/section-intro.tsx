import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionIntro({ title, children, className, id }: { title: string; children?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-heading">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

export function PageHeader({ title, children, actions }: { title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="shell pt-14 pb-12 sm:pt-24 sm:pb-16">
      <h1 className="max-w-5xl text-title">{title}</h1>
      {children && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{children}</p>}
      {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}

/** Marks anything invented for demonstration purposes. */
export function DemoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-sm border border-accent/60 px-2.5 py-1 text-[0.8125rem] leading-tight text-text", className)}>
      {children}
    </span>
  );
}
