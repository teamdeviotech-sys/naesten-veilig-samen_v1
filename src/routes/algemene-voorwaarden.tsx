import { createFileRoute, notFound } from "@tanstack/react-router";

import { LegalDocumentPage } from "@/components/site/LegalDocumentPage";
import { getLegalPage } from "@/content/legal-pages";
import { seo } from "@/lib/seo";

const slug = "algemene-voorwaarden" as const;

export const Route = createFileRoute("/algemene-voorwaarden")({
  loader: () => {
    const page = getLegalPage(slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page ?? getLegalPage(slug);
    if (!page) return { meta: [{ title: "Pagina niet gevonden | Naesten" }] };
    return seo({
      title: `${page.title} | Naesten`,
      description: page.description,
      path: "/algemene-voorwaarden",
      crumbs: [{ label: page.crumbLabel, path: "/algemene-voorwaarden" }],
    });
  },
  component: TermsPage,
});

function TermsPage() {
  const { page } = Route.useLoaderData();
  return <LegalDocumentPage page={page} />;
}