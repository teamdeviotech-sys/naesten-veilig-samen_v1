import { createFileRoute, Link } from "@tanstack/react-router";

import { ClosingCta } from "@/components/home/ClosingCta";
import { FaqList } from "@/components/home/FaqList";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/content/faq";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () =>
    seo({
      title: "Veelgestelde vragen | Digitale kluis | Naesten",
      description:
        "Antwoorden op veelgestelde vragen over Naesten: wat een digitale kluis is, wie je gegevens kan bekijken, wat het kost en hoe vertrouwenspersonen werken.",
      path: "/faq",
      crumbs: [{ label: "Veelgestelde vragen", path: "/faq" }],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Veelgestelde vragen" }]}
        eyebrow="Veelgestelde vragen"
        title="Goed om te weten."
        intro="De vragen die we het vaakst krijgen, kort en duidelijk beantwoord."
      />
      <section className="pb-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <FaqList items={faqItems} />
          <aside className="self-start rounded-xl bg-forest p-8 text-ivory lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold text-ivory">Staat je vraag er niet bij?</h2>
            <p className="mt-3 text-ivory/80">Stuur ons een bericht. We denken graag met je mee.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button asChild variant="gold" size="md">
                <Link to="/contact" className="inline-flex min-h-6 items-center">
                  Neem contact op
                </Link>
              </Button>
              <Button asChild variant="onDark" size="md">
                <Link to="/uitleg">Bekijk de uitlegvideo's</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
