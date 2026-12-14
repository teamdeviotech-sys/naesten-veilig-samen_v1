import { createFileRoute } from "@tanstack/react-router";

import { ClosingCta } from "@/components/home/ClosingCta";
import { LifeEvents } from "@/components/home/LifeEvents";
import { VaultDemo } from "@/components/home/VaultDemo";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/mogelijkheden")({
  head: () =>
    seo({
      title: "Mogelijkheden | Wat je bewaart in je digitale kluis | Naesten",
      description:
        "Verzekeringen, bankzaken, wonen, abonnementen, documenten, online accounts en wensen: ontdek wat je overzichtelijk vastlegt in je Naesten-kluis.",
      path: "/mogelijkheden",
      crumbs: [{ label: "Mogelijkheden", path: "/mogelijkheden" }],
    }),
  component: Page,
});

const categories = [
  "Betaal- en spaarrekeningen",
  "Bestaande leningen",
  "Belasting, uitkeringen en toeslagen",
  "Automatische overschrijvingen",
  "Contracten, abonnementen en lidmaatschappen",
  "Social media en andere internetaccounts",
  "Donorregistratie",
  "Overig",
];

function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Mogelijkheden" }]}
        eyebrow="Mogelijkheden"
        title={
          <>
            Alles wat ertoe doet, <span className="serif-accent text-gold-deep">bij elkaar.</span>
          </>
        }
        intro="In je kluis leg je vast aan welke diensten je administratief verbonden bent. En je bewaart er documenten, notities en foto's."
      />

      <section className="section-y bg-sand">
        <div className="container-site">
          <SectionHeading
            eyebrow="Probeer het uit"
            title="Bekijk een voorbeeldkluis."
            intro="Klik op een categorie om te zien wat je er zoal in kwijt kunt. Alle gegevens zijn verzonnen."
          />
          <Reveal className="mt-12">
            <VaultDemo />
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Categorieën"
            title="Elke dienst op zijn plek."
            intro="Je geeft een dienst een naam, bijvoorbeeld die van je verzekeraar, en kiest de categorie die erbij hoort."
          />
          <Reveal delay={0.1}>
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {categories.map((c, i) => (
                <li key={c} className="flex items-baseline gap-4 border-t border-border py-5">
                  <span className="font-serif text-xl italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg font-semibold text-forest">{c}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="container-site">
          <SectionHeading
            eyebrow="Voor nu en later"
            title="Voor iedere fase van je leven."
            intro="Kies een moment en zie wat je dan handig kunt vastleggen."
          />
          <Reveal className="mt-12">
            <LifeEvents />
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
