import { siteConfig } from "@/config/site";

export type Crumb = { label: string; path: string };

type SeoInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  crumbs?: Crumb[];
  jsonLd?: Record<string, unknown>[];
  /** Absolute URL or site path (e.g. /images/og/naesten-share.webp). */
  ogImage?: string;
  robots?: string;
  /** When false, omit the canonical link (e.g. soft 404 pages). */
  canonical?: boolean;
};

export const abs = (path: string) => `${siteConfig.canonicalOrigin}${path === "/" ? "" : path}`;

const defaultOgImage = `${siteConfig.canonicalOrigin}${siteConfig.ogImage}`;

/** Builds the head() result for a content route: unique meta, canonical and structured data. */
export function seo({
  title,
  description,
  path,
  type = "website",
  crumbs,
  jsonLd = [],
  ogImage = siteConfig.ogImage,
  robots,
  canonical = true,
}: SeoInput) {
  const blocks = [...jsonLd];
  if (crumbs && crumbs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ label: "Home", path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: abs(c.path),
      })),
    });
  }

  const imageUrl = ogImage.startsWith("http") ? ogImage : abs(ogImage);
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: abs(path) },
    { property: "og:locale", content: "nl_NL" },
    { property: "og:site_name", content: siteConfig.name },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: siteConfig.ogImageAlt },
    ...(siteConfig.ogImage.endsWith(".png")
      ? [
          { property: "og:image:type", content: "image/png" },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
  ];
  if (robots) {
    meta.push({ name: "robots", content: robots });
  }

  return {
    meta,
    links: canonical ? [{ rel: "canonical", href: abs(path) }] : [],
    scripts: blocks.map((b) => ({ type: "application/ld+json", children: JSON.stringify(b) })),
  };
}

export { defaultOgImage };