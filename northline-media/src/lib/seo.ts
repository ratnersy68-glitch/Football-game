import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as written, without appending the brand name. */
  absoluteTitle?: boolean;
  index?: boolean;
  image?: string;
};

export function pageMetadata({ title, description, path, absoluteTitle, index = true, image = "/opengraph-image" }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", title: fullTitle, description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
