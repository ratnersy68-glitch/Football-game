"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { auditCta, mainNav, site } from "@/config/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Keep keyboard and screen reader users inside the header while the menu covers the page.
    const covered = [...document.querySelectorAll<HTMLElement>("main, footer")];
    covered.forEach((element) => (element.inert = true));

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      covered.forEach((element) => (element.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={close} aria-label={`${site.name}, home`} className="shrink-0 rounded-sm">
          <Logo className="h-7 sm:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-sm px-3.5 py-2.5 text-[0.9375rem] transition-colors hover:text-text",
                isCurrent(item.href)
                  ? "text-text after:absolute after:inset-x-3.5 after:-bottom-[0.7rem] after:h-0.5 after:bg-accent"
                  : "text-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href={auditCta.href} size="md" className="ml-4">{auditCta.navLabel}</ButtonLink>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2.5 grid size-11 place-items-center rounded-sm lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink lg:hidden"
          >
            <div className="shell flex min-h-full flex-col pt-4 pb-8">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={cn("border-b border-line py-4 font-display text-2xl font-semibold", isCurrent(item.href) ? "text-text" : "text-muted")}
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink href={auditCta.href} onClick={close} className="mt-8 w-full">{auditCta.label}</ButtonLink>
              <p className="mt-3 text-center text-muted">100% free. No obligation.</p>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
