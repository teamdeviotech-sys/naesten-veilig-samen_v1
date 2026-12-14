import { Link } from "@tanstack/react-router";

import { VaultIllustration } from "@/components/home/VaultIllustration";
import { Reveal } from "@/components/site/Reveal";
import { siteConfig } from "@/config/site";

// Only statements published on the existing Naesten website.
const points = [
  ["Jij kiest wie meekijkt", "Per gegeven vink je aan welke vertrouwenspersoon toegang heeft."],
  ["Nooit voor marketing", "We gebruiken je gegevens niet voor marketingdoeleinden."],
  ["Extra afschermen", "Gevoelige waarden kun je versleuteld opslaan als 'Veilige waarde'."],
  ["Zelf verwijderen", "Je kunt je account en alles wat erin staat zelf verwijderen."],
] as const;

const link = "inline-flex min-h-11 items-center font-semibold text-ivory underline decoration-gold/60 underline-offset-4 hover:decoration-gold";

export function Security() {
  return (
    <section className="section-y relative overflow-hidden bg-forest text-ivory">
      <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="relative">
          <Reveal>
            <p className="eyebrow text-gold">Veiligheid en privacy</p>
            <h2 className="display-lg mt-4 text-ivory">
              Jouw gegevens. <span className="serif-accent text-gold">Jouw regie.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-ivory/80">
              Wat je in je kluis zet is van jou. Jij kiest wat je vastlegt, wie het mag inzien en
              wanneer je iets aanpast of verwijdert.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 hidden lg:block">
            <VaultIllustration className="-ml-6 w-80" />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <ol className="border-t border-ivory/15">
              {points.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-ivory/15 py-7">
                  <span aria-hidden="true" className="font-serif text-3xl italic leading-none text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ivory">{title}</h3>
                    <p className="mt-1.5 text-ivory/80">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 border-l border-gold pl-5 text-[0.95rem] text-ivory/75">
              <span className="font-semibold text-ivory">Goed om te weten:</span> de voorbeelden op deze
              website zijn een demonstratie met verzonnen gegevens. Hier wordt niets van jou
              opgeslagen. Je eigen kluis open je door in te loggen bij Naesten.
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-1 text-[0.95rem]">
              <li><Link to="/veiligheid" className={link}>Veiligheid en gegevensbescherming</Link></li>
              <li><Link to="/privacyverklaring" className={link}>Privacyverklaring</Link></li>
              <li><Link to="/cookieverklaring" className={link}>Cookieverklaring</Link></li>
              <li><Link to="/algemene-voorwaarden" className={link}>Algemene voorwaarden</Link></li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
