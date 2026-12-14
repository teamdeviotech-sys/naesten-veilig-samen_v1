import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import hands from "@/assets/hands.webp.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { siteConfig } from "@/config/site";

/** The founder story as a magazine opener. Quotes are taken verbatim from the existing website. */
export function FounderStory() {
  return (
    <section className="section-y bg-sand">
      <div className="container-site">
        <Reveal className="flex items-center justify-between gap-6 border-b border-forest/20 pb-5">
          <p className="eyebrow text-gold-deep">Ons verhaal</p>
          <p className="eyebrow hidden text-forest/75 sm:block">In de woorden van de oprichter</p>
        </Reveal>

        <Reveal>
          <h2 className="statement mt-10 max-w-5xl text-forest lg:mt-14">
            Zaken geregeld, <span className="italic text-gold-deep">ruimte voor herinnering.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <img
              src={hands.url}
              alt="Handen van een oudere vrouw en een jongere volwassene rusten op elkaar naast oude familiefoto's en een kop thee"
              width={1100}
              height={1375}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-md object-cover"
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <blockquote>
              <p className="font-serif text-[1.9rem] leading-[1.15] text-forest sm:text-[2.6rem]">
                “Toch kan het anders, beter, vond ik. […] Zodat mensen de tijd, de rust en de ruimte
                krijgen om het verlies te verwerken.”
              </p>
              <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-forest/80">
                De oprichter van {siteConfig.name}
              </footer>
            </blockquote>
            <p className="mt-9 max-w-xl text-lg text-forest/85 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-forest">
              Naesten is bedacht door iemand die het zelf heeft meegemaakt. Na het verlies van een
              moeder, een vader en een broer kwam telkens dezelfde taak: uitzoeken wat er geregeld
              moest worden, waar iemand bij was aangesloten en hoe het moest worden opgezegd.
            </p>
            <Link
              to="/over-ons"
              className="mt-9 inline-flex min-h-11 items-center gap-2 font-semibold text-forest underline decoration-gold-deep underline-offset-8 hover:decoration-forest"
            >
              Lees het hele verhaal <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
