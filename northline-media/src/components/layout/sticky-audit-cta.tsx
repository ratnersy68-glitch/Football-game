"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { auditCta, site } from "@/config/site";
import { cn } from "@/lib/cn";

const HIDDEN_ON = ["/free-audit", "/contact", "/privacy", "/terms"];

/** Phone and tablet only. Steps aside for the first screen, the footer, open menus and typing. */
export function StickyAuditCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const enabled = site.features.stickyMobileCta && !HIDDEN_ON.includes(pathname);

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const typing = document.activeElement?.matches("input, textarea, select") ?? false;
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 700;
      setVisible(window.scrollY > window.innerHeight * 0.9 && !nearEnd && !typing);
    };
    update();
    const later = () => requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", later);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", later);
    };
  }, [enabled, pathname]);

  if (!enabled) return null;
  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink px-5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition duration-200 lg:hidden",
        visible ? "translate-y-0" : "invisible translate-y-full",
      )}
    >
      <ButtonLink href={auditCta.href} size="md" className="w-full">{auditCta.label}</ButtonLink>
    </div>
  );
}
