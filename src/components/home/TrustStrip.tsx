import { Gift, LayoutGrid, MonitorSmartphone, UserCheck } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";

const items = [
  { icon: UserCheck, label: "Zelf bepalen wie toegang krijgt" },
  { icon: LayoutGrid, label: "Alles overzichtelijk op één plek" },
  { icon: MonitorSmartphone, label: "Toegankelijk op elk apparaat" },
  { icon: Gift, label: "Gratis toegang voor vertrouwenspersonen" },
];

/** Four verified benefits as a quiet ruled line, not a row of cards. */
export function TrustStrip() {
  return (
    <section aria-label="Voordelen van Naesten" className="container-site">
      <Reveal>
        <ul className="grid divide-y divide-forest/15 border-y border-forest/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`flex items-center gap-4 py-6 sm:px-6 ${i % 2 === 0 ? "sm:pl-0" : ""} ${i === 0 ? "" : "lg:pl-6"} ${i >= 2 ? "sm:border-t sm:border-forest/15 lg:border-t-0" : ""}`}
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-gold-deep" />
              <span className="font-display text-[1.02rem] font-semibold leading-snug text-forest">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
