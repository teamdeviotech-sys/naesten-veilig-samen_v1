import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MessageCircle, MousePointerClick, Phone } from "lucide-react";

import statementTijd from "@/assets/statement-tijd.webp.asset.json";
import statementZorg from "@/assets/statement-zorg.webp.asset.json";
import { ClosingCta } from "@/components/home/ClosingCta";
import { FaqList } from "@/components/home/FaqList";
import { FounderStory } from "@/components/home/FounderStory";
import { Hero } from "@/components/home/Hero";
import { LifeEvents } from "@/components/home/LifeEvents";
import { Pricing } from "@/components/home/Pricing";
import { Problem } from "@/components/home/Problem";
import { ReadinessCheck } from "@/components/home/ReadinessCheck";
import { Security } from "@/components/home/Security";
import { Statement } from "@/components/home/Statement";
import { Steps } from "@/components/home/Steps";
import { TrustedPeople } from "@/components/home/TrustedPeople";
import { TrustStrip } from "@/components/home/TrustStrip";
import { VaultDemo } from "@/components/home/VaultDemo";
import { RegisterButton } from "@/components/site/Actions";
import { SectionHeading } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/content/faq";
import { seo } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Naesten | Jouw digitale kluis voor belangrijke gegevens",
      description:
        "Organiseer je belangrijke documenten, administratie en wensen met Naesten. Geef jezelf en je dierbaren rust en overzicht.",
      path: "/",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.canonicalOrigin,
          slogan: siteConfig.tagline,
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone.replace(/\s/g, ""),
          logo: `${siteConfig.canonicalOrigin}/images/og/naesten-logo-512.png`,
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.canonicalOrigin,
          inLanguage: "nl-NL",
        },
      ],
    }),
  component: Index,
});

const textLink =
  "inline-flex items-center gap-2 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest";

const supportLink =
  "flex min-h-13 items-center gap-3.5 py-3 font-medium text-forest underline-offset-4 hover:underline";

function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Problem />

      <Statement
        image={statementZorg.url}
        alt="Een grootmoeder en haar volwassen kleindochter rollen lachend samen deeg uit aan het keukeneiland"
        width={1792}
        height={1008}
        focus="right"
      >
        Goed geregeld is ook <span className="italic text-gold">goed gezorgd.</span>
      </Statement>

      <section id="kluis" className="section-y bg-sand">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Interactieve demonstratie"
              title={
                <>
                  Jouw leven. <span className="serif-accent text-gold-deep">Overzichtelijk</span> geregeld.
                </>
              }
              intro="Klik door de voorbeeldkluis: open een categorie, bekijk een gegeven en bepaal wie het mag inzien. Alles wat je hier ziet is verzonnen."
            />
            <Link to="/mogelijkheden" className={textLink}>
              Alle mogelijkheden <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <Reveal className="mt-12">
            <p className="mb-5 flex items-center gap-3 font-serif text-[1.7rem] leading-tight text-forest sm:text-[2rem]">
              <MousePointerClick aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-forest-soft" />
              Ontdek zelf hoe jouw digitale kluis werkt.
            </p>
            <VaultDemo />
          </Reveal>
          <Reveal className="mt-10 flex flex-col gap-5 border-t border-forest/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl font-serif text-2xl leading-snug text-forest sm:text-[1.75rem]">
              Zo overzichtelijk kan jouw eigen kluis er ook uitzien.
            </p>
            <RegisterButton location="vault_demo">Maak je digitale kluis aan</RegisterButton>
          </Reveal>
        </div>
      </section>

      <section id="check" className="section-y bg-forest text-ivory">
        <div className="container-site">
          <ReadinessCheck />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Hoe het werkt"
            title={
              <>
                In drie stappen <span className="serif-accent text-gold-deep">geregeld.</span>
              </>
            }
          />
          <div className="mt-16">
            <Steps />
          </div>
          <Reveal className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
            <RegisterButton location="steps">Maak je digitale kluis aan</RegisterButton>
            <Link to="/hoe-het-werkt" className={textLink}>
              Bekijk de volledige uitleg <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-forest/10">
        <div className="container-site">
          <SectionHeading
            eyebrow="Voor nu en later"
            title={
              <>
                Voor iedere fase van <span className="serif-accent text-gold-deep">je leven.</span>
              </>
            }
            intro="Een digitale kluis is er niet alleen voor later. Bij elke nieuwe stap in je leven komt er iets bij om te regelen."
          />
          <div className="mt-12 lg:mt-16">
            <LifeEvents />
          </div>
        </div>
      </section>

      <Statement
        image={statementTijd.url}
        alt="Een stel van in de vijftig en hun volwassen zoon wandelen lachend met de hond langs een gracht onder de bomen"
        width={1792}
        height={1008}
        align="right"
        focus="left"
      >
        Meer tijd voor elkaar. <span className="italic text-gold">Minder tijd voor administratie.</span>
      </Statement>

      <section className="section-y">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Vertrouwenspersonen"
              title={
                <>
                  <span className="serif-accent text-gold-deep">Jij</span> bepaalt wie toegang krijgt.
                </>
              }
              intro="Je wijst één of twee mensen aan die je vertrouwt. Per gegeven kies je wie het mag inzien, en je kunt dat op elk moment aanpassen."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-4 text-lg">
                <li className="border-l border-gold-deep pl-5">
                  Je vertrouwenspersoon maakt een eigen account aan. Dat is voor ieders veiligheid.
                </li>
                <li className="border-l border-gold-deep pl-5">
                  Een account dat alleen toegang geeft tot de gegevens van een naaste is gratis.
                </li>
              </ul>
              <Link to="/vertrouwenspersonen" className={`${textLink} mt-8`}>
                Lees meer over vertrouwenspersonen <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <TrustedPeople />
          </Reveal>
        </div>
      </section>

      <Security />
      <FounderStory />

      <section id="prijzen" className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Prijzen"
            title={
              <>
                Een klein bedrag voor <span className="serif-accent text-gold-deep">meer rust.</span>
              </>
            }
            intro="Eén abonnement, alles inbegrepen. Geen verrassingen."
          />
          <div className="mt-12">
            <Pricing />
          </div>
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="Veelgestelde vragen"
              title="Goed om te weten."
              intro="Staat je vraag er niet bij? We helpen je graag verder."
            />
            <Link to="/faq" className={`${textLink} mt-8 min-h-11`}>
              Alle vragen bekijken <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <ul className="mt-8 max-w-sm border-t border-forest/15">
              <li className="border-b border-forest/15">
                <a href={`mailto:${siteConfig.contact.email}`} className={supportLink}>
                  <Mail aria-hidden="true" strokeWidth={1.5} className="size-5 text-forest-soft" />
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.contact.phone ? (
                <li className="border-b border-forest/15">
                  <a href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`} className={supportLink}>
                    <Phone aria-hidden="true" strokeWidth={1.5} className="size-5 text-forest-soft" />
                    {siteConfig.contact.phone}
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.whatsapp ? (
                <li className="border-b border-forest/15">
                  <a href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`} className={supportLink}>
                    <MessageCircle aria-hidden="true" strokeWidth={1.5} className="size-5 text-forest-soft" />
                    Stuur een WhatsApp-bericht
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <FaqList items={faqItems.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
