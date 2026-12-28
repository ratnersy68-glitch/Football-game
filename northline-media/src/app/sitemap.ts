import type { MetadataRoute } from "next";
import { servicePath, services } from "@/config/services";
import { site, siteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", ...services.map((service) => servicePath(service.id)),
    "/pricing", "/about", "/contact", "/free-audit",
    ...(site.legal.isDraft ? [] : ["/privacy", "/terms"]),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl()).toString() }));
}
