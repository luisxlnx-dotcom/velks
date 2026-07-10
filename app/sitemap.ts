import type { MetadataRoute } from "next";
import { platforms, blogPosts } from "@/lib/data";

const base = "https://aegissocial.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/pricing",
    "/faq",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/sign-in",
    "/sign-up",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const platformRoutes = platforms.map((p) => ({
    url: `${base}/services/${p.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...platformRoutes, ...blogRoutes];
}
