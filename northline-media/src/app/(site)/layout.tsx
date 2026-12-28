import { SiteShell } from "@/components/layout/site-shell";
import { OrganizationJsonLd } from "@/components/seo/json-ld";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      <OrganizationJsonLd />
    </>
  );
}
