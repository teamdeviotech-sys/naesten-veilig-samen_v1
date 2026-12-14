import { createFileRoute, Link } from "@tanstack/react-router";

import { ClosingCta } from "@/components/home/ClosingCta";
import { FaqList } from "@/components/home/FaqList";
import { TrustedPeople } from "@/components/home/TrustedPeople";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { faqItems } from "@/content/faq";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/vertrouwenspersonen")({
  head: () =>
    seo({
      title: "Vertrouwenspersonen | Jij kiest wie meekijkt | Naesten",
      description:
        "Wijs één of twee vertrouwenspersonen aan en kies per gegeven wat zij mogen inzien. Hun account is gratis. Lees hoe het werkt bij Naesten.",
      path: "/vertrouwenspersonen",
      crumbs: [{ label: "Vertrouwenspersonen", path: "/vertrouwenspersonen" }],
    }),
  component: Page,
});

const points = [
  {
    title: "Kies wie je vertrouwt",
    text: "Je wijst één of twee vertrouwenspersonen aan. Bijvoorbeeld je partner, een kind, een broer of zus of een goede vriend.",
  },
  {
    title: "Zij maken een eigen account",
    text: "Alleen naasten met een eigen Naesten-account kunnen iets inzien. Een account dat alleen toegang geeft, is gratis.",
  },
  {
    title: "Jij kiest per gegeven",
    text: "Bij elk gegeven in je kluis vink je aan of uit wie toegang heeft. Zo deel je precies wat jij wilt delen.",
  },
  {
    title: "Praat erover",
    text: "Vertel je vertrouwenspersoon dat je hem of haar hebt aangewezen. Dan weet diegene waar hij of zij aan toe is.",
  },
];

function Page() {
  const related = faqItems.filter((f) =>
    ["wie-kan-bekijken", "vertrouwenspersonen", "gratis-toegang", "testament"].includes(f.id),
  );
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Vertrouwenspersonen" }]}
        eyebrow="Vertrouwenspersonen"
        title={
          <>
            <span className="serif-accent text-gold-deep">Jij</span> bepaalt wie toegang krijgt.
          </>
        }
        intro="Een vertrouwenspersoon is iemand die jouw gegevens mag inzien. Wie dat is en wat diegene ziet, kies je helemaal zelf."
        aside={<TrustedPeople />}
      />

      <section className="section-y bg-sand">
        <div className="container-site">
          <SectionHeading eyebrow="Zo werkt het" title="Toegang delen, stap voor stap." />
          <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
            {points.map((p, i) => (
              <li key={p.title}>
                <Reveal
                  delay={(i % 2) * 0.08}
                  className="grid h-full grid-cols-[4.5rem_minmax(0,1fr)] border-t border-forest/25 py-8"
                >
                  <span aria-hidden="true" className="font-serif text-6xl italic leading-none text-forest-soft">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-forest">{p.title}</h3>
                    <p className="mt-3 text-lg text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-6 border-l-2 border-gold-deep bg-card/60 py-6 pl-7 pr-6">
            <h3 className="text-lg font-semibold text-forest">Goed om te weten</h3>
            <p className="mt-2 text-forest/90">
              Een vertrouwenspersoon bij Naesten is niet hetzelfde als een gevolmachtigde of executeur.
              Naesten vervangt geen testament of volmacht; daarvoor ga je naar een notaris. Wil je
              precies weten hoe en wanneer een vertrouwenspersoon toegang krijgt?{" "}
              <Link to="/contact" className="inline-flex min-h-6 items-center font-semibold underline underline-offset-4">
                Neem contact met ons op
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading eyebrow="Veelgestelde vragen" title="Over toegang en delen." />
          <FaqList items={related} />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
