import { createFileRoute } from "@tanstack/react-router";

import { siteConfig } from "@/config/site";
import { articles } from "@/content/articles";

const pages = [
  "/",
  "/hoe-het-werkt",
  "/mogelijkheden",
  "/vertrouwenspersonen",
  "/veiligheid",
  "/prijzen",
  "/over-ons",
  "/faq",
  "/uitleg",
  "/contact",
  "/kennisbank",
  "/privacyverklaring",
  "/cookieverklaring",
  "/algemene-voorwaarden",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [...pages, ...articles.map((a) => `/kennisbank/${a.slug}`)];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteConfig.canonicalOrigin}${p === "/" ? "" : p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
