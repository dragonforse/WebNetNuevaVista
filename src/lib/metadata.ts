import type { Metadata } from "next";
import { site } from "./content";

export function pageMetadata(
  title: string,
  description: string,
  path = ""
): Metadata {
  const url = `${site.url}${path}`;

  return {
    title: `${title} | ${site.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type: "website"
    },
    robots: {
      index: true,
      follow: true
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description
    }
  };
}
