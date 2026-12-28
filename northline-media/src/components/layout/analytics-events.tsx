"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { auditCta } from "@/config/site";
import { track } from "@/lib/analytics";

/** Page and call-to-action events. Does nothing until analytics is configured. */
export function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/pricing") track({ name: "pricing_view" });
    const service = pathname.match(/^\/services\/([a-z-]+)$/)?.[1];
    if (service) track({ name: "service_view", service });
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a")?.getAttribute("href");
      if (href?.split("?")[0] === auditCta.href) track({ name: "audit_cta_click", from: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
