import type { ReactNode } from "react";
import { MotionProvider } from "./motion-provider";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StickyAuditCta } from "./sticky-audit-cta";

/** Header, footer and mobile call to action around every agency page. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-sm bg-text px-4 py-3 font-medium text-ink focus:translate-y-0">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <SiteFooter />
      <StickyAuditCta />
    </MotionProvider>
  );
}
