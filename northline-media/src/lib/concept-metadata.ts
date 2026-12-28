import { conceptPath, getConcept, type Concept } from "@/config/concepts";
import { pageMetadata } from "@/lib/seo";

/** Concept businesses don't exist, so their pages stay out of search results. */
export function conceptMetadata(slug: Concept["slug"]) {
  const concept = getConcept(slug);
  return pageMetadata({
    title: `${concept.business}, a ${concept.trade.toLowerCase()} website concept`,
    description: `A fictional ${concept.trade.toLowerCase()} website designed to demonstrate our work. ${concept.idea}`,
    path: conceptPath(slug),
    index: false,
  });
}
