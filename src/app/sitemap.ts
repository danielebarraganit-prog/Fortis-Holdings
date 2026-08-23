import { MetadataRoute } from "next";
import { units } from "@/config/units";

const BASE_URL = "https://www.fortisholdings.com"; // update once the real domain is confirmed

const staticRoutes = ["", "/about", "/ecosystem", "/transformation", "/newsletter", "/global-presence", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const unitRoutes = units.map((u) => (u.parentSlug ? `/${u.parentSlug}/${u.slug}` : `/${u.slug}`));

  return [...staticRoutes, ...unitRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
