import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHeader } from "@/components/ui/section-intro";

export const metadata: Metadata = { title: "Page not found", description: "This page doesn't exist." };

export default function NotFound() {
  return (
    <SiteShell>
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 right-0 h-full w-1/4 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%)] sm:w-1/3" />
      <div className="relative pb-20 sm:pb-32">
        <PageHeader
          title="We can't find that page"
          actions={<><ButtonLink href="/">Go to the homepage</ButtonLink><ButtonLink href="/services" variant="secondary">See what we do</ButtonLink></>}
        >
          Error 404. The address may be mistyped, or the page may have moved.
        </PageHeader>
      </div>
    </div>
    </SiteShell>
  );
}
