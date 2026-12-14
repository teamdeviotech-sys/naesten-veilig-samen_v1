import { createFileRoute, notFound } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/site/NotFoundPage";
import { seo } from "@/lib/seo";

/**
 * Catch-all for unknown single-segment paths. Must throw notFound() so the response is HTTP 404,
 * not a soft 200 (v2 QA regression).
 */
export const Route = createFileRoute("/$")({
  head: () =>
    seo({
      title: "Pagina niet gevonden | Naesten",
      description: "De pagina die je zoekt bestaat niet of is verplaatst.",
      path: "/",
      canonical: false,
      robots: "noindex, nofollow",
      jsonLd: [],
    }),
  beforeLoad: () => {
    throw notFound();
  },
  notFoundComponent: NotFoundPage,
});