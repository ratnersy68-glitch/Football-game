import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/layout/motion-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

// Archivo at its widest setting echoes the lettering in the logo.
const archivo = localFont({
  src: "../fonts/ArchivoExpanded-latin.woff2",
  variable: "--font-archivo",
  weight: "500 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: site.colors.background, colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${archivo.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-sm bg-text px-4 py-3 font-medium text-ink focus:translate-y-0">Skip to content</a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <SiteFooter />
        </MotionProvider>
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
