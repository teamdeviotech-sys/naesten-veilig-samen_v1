import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ClosingCta } from "@/components/home/ClosingCta";
import { VaultIllustration } from "@/components/home/VaultIllustration";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/veiligheid")({
  head: () =>
    seo({
      title: "Veiligheid en privacy | Jouw gegevens, jouw regie | Naesten",
      description:
        "Lees hoe Naesten omgaat met je gegevens: jij bepaalt wie toegang krijgt, we gebruiken je gegevens nooit voor marketing en je kunt alles zelf verwijderen.",
      path: "/veiligheid",
      crumbs: [{ label: "Veiligheid", path: "/veiligheid" }],
    }),
  component: Page,
});

// Only statements published on the existing Naesten website. Add technical claims here
// only after Naesten has confirmed them.
const principles = [
  {
    title: "Jij bepaalt wie toegang krijgt",
    text: "Bij elk gegeven zie je wie het mag inzien. Je geeft toegang met een vinkje en trekt die net zo makkelijk weer in.",
  },
  {
    title: "Alleen mensen met een account",
    text: "Je vertrouwenspersonen hebben een eigen Naesten-account nodig om iets te kunnen inzien. Dat is voor ieders veiligheid.",
  },
  {
    title: "Nooit voor marketing",
    text: "We gebruiken je gegevens nooit voor marketingdoeleinden.",
  },
  {
    title: "Extra afschermen met 'Veilige waarde'",
    text: "Wil je iets versleuteld opslaan? Dat kan onder 'Veilige waarde' wanneer je een gegeven toevoegt of wijzigt.",
  },
  {
    title: "Je kunt alles zelf verwijderen",
    text: "Via je profiel verwijder je je account. Alle informatie die je hebt opgeslagen wordt dan verwijderd. Dit kan niet ongedaan worden gemaakt.",
  },
  {
    title: "Beveiliging blijft in beeld",
    text: "We houden de beveiliging van het platform nauwlettend in de gaten.",
  },
];

const documents = [
  { label: "Privacyverklaring", to: "/privacyverklaring" as const },
  { label: "Cookieverklaring", to: "/cookieverklaring" as const },
  { label: "Algemene voorwaarden", to: "/algemene-voorwaarden" as const },
];

function Page() {
  return (
    <>
      <PageHeader
        tone="forest"
        crumbs={[{ label: "Veiligheid" }]}
        eyebrow="Veiligheid en gegevensbescherming"
        title={
          <>
            Jouw gegevens. <span className="serif-accent text-gold">Jouw regie.</span>
          </>
        }
        intro="Je vertrouwt ons informatie toe die voor jou en je naasten belangrijk is. Daar gaan we zorgvuldig mee om."
        aside={<VaultIllustration className="mx-auto w-full max-w-sm" />}
      />

      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="Onze uitgangspunten" title="Zo gaan we met je gegevens om." />
          <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={(i % 2) * 0.08} className="flex gap-6 border-t border-border py-8">
                  <span className="font-serif text-3xl italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-forest">{p.title}</h3>
                    <p className="mt-2 text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Zelf doen"
              title="Wat je zelf kunt doen."
              intro="Veiligheid is iets van ons samen. Met een paar gewoontes houd je je kluis goed beschermd."
            />
            <ul className="mt-8 space-y-4 text-lg">
              <li className="border-l-2 border-gold pl-5">Kies een sterk wachtwoord dat je nergens anders gebruikt.</li>
              <li className="border-l-2 border-gold pl-5">Deel je inloggegevens met niemand, ook niet met je vertrouwenspersonen. Zij krijgen een eigen account.</li>
              <li className="border-l-2 border-gold pl-5">Loop af en toe na wie toegang heeft tot welke gegevens.</li>
            </ul>
          </div>
          <Reveal delay={0.1}>
            <p className="mb-10 border-l border-gold-deep pl-5 text-forest/85">
              <span className="font-semibold text-forest">Demonstratie of echte kluis?</span> De
              voorbeeldkluis en de check op deze website werken met verzonnen gegevens en slaan niets
              van jou op. Je eigen kluis open je door in te loggen bij Naesten.
            </p>
            <h2 className="text-2xl font-semibold text-forest">Documenten</h2>
            <p className="mt-2 text-muted-foreground">Hierin lees je precies wat we afspreken.</p>
            <ul className="mt-6 space-y-3">
              {documents.map((d) => (
                <li key={d.label}>
                  <Link
                    to={d.to}
                    className="group flex min-h-16 items-center justify-between rounded-lg border border-border bg-card px-6 py-4 font-display text-lg font-semibold text-forest transition-colors hover:bg-sage"
                  >
                    {d.label}
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">
              Heb je een vraag over veiligheid of privacy?{" "}
              <Link to="/contact" className="inline-flex min-h-6 items-center font-semibold text-forest underline underline-offset-4">
                Neem contact op
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
