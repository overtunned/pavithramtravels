import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { packages } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/home",
    "/packages",
    "/tempo-traveller-hire",
    "/book",
    "/contact",
    ...packages.map((p) => `/packages/${p.slug}`)
  ];
  return paths.map((path) => ({ url: `${business.url}${path}` }));
}
