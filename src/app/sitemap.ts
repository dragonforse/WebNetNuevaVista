import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

const routes = [
  "",
  "/services",
  "/industries",
  "/methodology",
  "/case-studies",
  "/about",
  "/faq",
  "/contact",
  "/schedule"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/schedule" ? 0.9 : 0.8
  }));
}
