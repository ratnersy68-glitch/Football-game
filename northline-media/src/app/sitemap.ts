import type { MetadataRoute } from "next";
import { servicePath, services } from "@/config/services";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", ...services.map((service) => servicePath(service.id)),
    "/examples", "/pricing", "/about", "/contact", "/free-audit",
    ...(site.legal.isDraft ? [] : ["/privacy", "/terms"]),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl()).toString() }));
}
