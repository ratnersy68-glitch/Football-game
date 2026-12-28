import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import { AnalyticsEvents } from "@/components/layout/analytics-events";
import { site } from "@/config/site";
import { isIndexable, siteUrl } from "@/lib/env";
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
  robots: isIndexable() ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: site.colors.background, colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${archivo.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        {children}
        <AnalyticsEvents />
      </body>
    </html>
  );
}
