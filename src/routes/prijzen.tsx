import { createFileRoute } from "@tanstack/react-router";

import { ClosingCta } from "@/components/home/ClosingCta";
import { FaqList } from "@/components/home/FaqList";
import { Pricing } from "@/components/home/Pricing";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { formatEuro, siteConfig } from "@/config/site";
import { faqItems } from "@/content/faq";
import { abs, seo } from "@/lib/seo";

export const Route = createFileRoute("/prijzen")({
  head: () =>
    seo({
      title: `Prijzen | Digitale kluis ${formatEuro(siteConfig.pricing.yearly)}/jaar | Naesten`,
      description: `Een Naesten-abonnement kost ${formatEuro(siteConfig.pricing.yearly)} per jaar. Vertrouwenspersonen die alleen toegang willen tot jouw gegevens betalen niets.`,
      path: "/prijzen",
      crumbs: [{ label: "Prijzen", path: "/prijzen" }],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: `${siteConfig.name} digitale kluis`,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Web",
          offers: {
            "@type": "Offer",
            price: siteConfig.pricing.yearly,
            priceCurrency: siteConfig.pricing.currency,
            url: abs("/prijzen"),
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: siteConfig.pricing.yearly,
              priceCurrency: siteConfig.pricing.currency,
              unitText: "YEAR",
              referenceQuantity: {
                "@type": "QuantitativeValue",
                value: 1,
                unitCode: "ANN",
              },
            },
          },
        },
      ],
    }),
  component: Page,
});

function Page() {
  const related = faqItems.filter((f) =>
    ["kosten", "gratis-toegang", "account-verwijderen", "abonnement-beeindigen"].includes(f.id),
  );
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Prijzen" }]}
        eyebrow="Prijzen"
        title={
          <>
            Een klein bedrag voor <span className="serif-accent text-gold-deep">meer rust.</span>
          </>
        }
        intro="Eén abonnement waarin alles zit. Je betaalt per jaar en je vertrouwenspersonen kijken gratis mee."
      />
      <section className="pb-24">
        <div className="container-site">
          <Pricing />
        </div>
      </section>
      <section className="section-y bg-sand">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading eyebrow="Veelgestelde vragen" title="Over kosten en je abonnement." />
          <FaqList items={related} />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
