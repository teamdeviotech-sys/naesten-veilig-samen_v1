import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { RegisterButton } from "@/components/site/Actions";
import { Reveal } from "@/components/site/Reveal";
import { formatEuro, monthlyEquivalent, siteConfig, verifiedFeatures } from "@/config/site";

/** One clear price, read from src/config/site.ts, plus the free access-only account as a side note. */
export function Pricing({ showFaqLink = true }: { showFaqLink?: boolean }) {
  const yearly = siteConfig.pricing.yearly;
  const [euros, cents] = formatEuro(yearly).split(",");
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)]">
      <Reveal className="min-w-0 overflow-hidden rounded-xl bg-forest p-6 text-ivory sm:p-12 lg:p-14">
        <div className="grid min-w-0 gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div className="min-w-0">
            <p className="eyebrow text-gold">Jouw digitale kluis</p>
            <p className="mt-6 flex min-w-0 flex-wrap items-end gap-x-3 font-serif leading-none text-ivory sm:gap-x-4">
              <span className="flex items-start">
                <span className="text-[4.75rem] min-[400px]:text-[6.5rem] sm:text-[9rem]">{euros}</span>
                <span className="mt-2 text-4xl min-[400px]:mt-3 min-[400px]:text-5xl sm:mt-4 sm:text-6xl">,{cents}</span>
              </span>
              <span className="pb-2 text-2xl italic text-gold min-[400px]:pb-3 min-[400px]:text-3xl sm:pb-5 sm:text-4xl">per jaar</span>
            </p>
            <p className="mt-5 max-w-xs text-lg text-ivory/90">
              Omgerekend slechts {formatEuro(monthlyEquivalent(yearly))} per maand.
              <br />
              Jaarlijks gefactureerd.
            </p>
            <RegisterButton location="pricing" variant="gold" className="mt-9 w-full sm:w-auto">
              Maak je digitale kluis aan
            </RegisterButton>
          </div>
          <ul className="self-end border-t border-ivory/15">
            {verifiedFeatures.map((f) => (
              <li key={f} className="flex items-start gap-3.5 border-b border-ivory/15 py-4 text-[1.05rem]">
                <Check aria-hidden="true" strokeWidth={1.75} className="mt-1 size-5 shrink-0 text-gold" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="flex min-w-0 flex-col rounded-xl bg-sage p-6 sm:p-10 lg:p-12">
        <p className="eyebrow text-forest">Voor vertrouwenspersonen</p>
        <p className="mt-7 font-serif text-[4.5rem] leading-none text-forest sm:text-[5.5rem]">Gratis</p>
        <p className="mt-2 font-serif text-2xl italic text-forest-soft">alleen meekijken</p>
        <p className="mt-6 text-forest/90">
          Wil iemand alleen toegang tot de gegevens van een naaste? Dan betaalt diegene niets. Een
          vertrouwenspersoon maakt wel een eigen account aan.
        </p>
        {showFaqLink ? (
          <Link
            to="/vertrouwenspersonen"
            className="mt-auto inline-flex min-h-11 items-center pt-6 font-semibold text-forest underline decoration-forest/40 underline-offset-8 hover:decoration-forest"
          >
            Meer over vertrouwenspersonen
          </Link>
        ) : null}
      </Reveal>
    </div>
  );
}
