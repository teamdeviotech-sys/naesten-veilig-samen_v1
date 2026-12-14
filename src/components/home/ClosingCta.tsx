import { Link } from "@tanstack/react-router";

import closing from "@/assets/closing.webp.asset.json";
import { RegisterButton } from "@/components/site/Actions";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { formatEuro, siteConfig } from "@/config/site";

export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-ivory">
      <img
        src={closing.url}
        alt="Drie generaties van een familie wandelen hand in hand door de duinen bij zonsondergang"
        width={1792}
        height={1008}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover object-[70%_center] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:-z-20 lg:aspect-auto lg:size-full lg:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-linear-to-r from-forest via-forest/85 to-forest/10 lg:block" />
      <div className="container-site pb-20 pt-12 lg:py-40">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">Begin vandaag</p>
          <h2 className="statement mt-5 text-ivory">
            Voor alles wat <span className="italic text-gold">je lief is.</span>
          </h2>
          <p className="mt-6 max-w-lg text-xl text-ivory/85">
            Vandaag alles goed regelen, zodat er morgen meer ruimte is voor wat écht belangrijk is.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <RegisterButton location="closing" variant="gold">
              Maak je digitale kluis aan
            </RegisterButton>
            <Button asChild variant="onDark" size="xl">
              <Link to="/hoe-het-werkt">Ontdek hoe het werkt</Link>
            </Button>
          </div>
          <p className="mt-6 text-ivory/85">
            <span className="font-serif text-2xl text-ivory">{formatEuro(siteConfig.pricing.yearly)}</span> per jaar ·
            vertrouwenspersonen kijken gratis mee
          </p>
        </Reveal>
      </div>
    </section>
  );
}
