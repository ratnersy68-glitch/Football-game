import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { servicePath, services } from "@/config/services";
import { auditCta, site } from "@/config/site";

const groups = [
  { title: "Services", links: services.map((service) => ({ label: service.title, href: servicePath(service.id) })) },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: auditCta.label, href: auditCta.href },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo variant="stacked" className="h-24" />
          <p className="mt-7 max-w-xs leading-relaxed text-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="font-medium">{group.title}</p>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block rounded-sm py-1.5 text-muted transition-colors hover:text-text">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell border-t border-line py-6 text-sm text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
