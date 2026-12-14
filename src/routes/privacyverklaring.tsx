import { createFileRoute, notFound } from "@tanstack/react-router";

import { LegalDocumentPage } from "@/components/site/LegalDocumentPage";
import { getLegalPage } from "@/content/legal-pages";
import { seo } from "@/lib/seo";

const slug = "privacyverklaring" as const;

export const Route = createFileRoute("/privacyverklaring")({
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
      path: "/privacyverklaring",
      crumbs: [{ label: page.crumbLabel, path: "/privacyverklaring" }],
    });
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const { page } = Route.useLoaderData();
  return <LegalDocumentPage page={page} />;
}