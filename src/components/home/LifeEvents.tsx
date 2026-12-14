import { Check, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { lifeEvents } from "@/content/life-events";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Life-event explorer: one large photograph beside a ruled list of moments. Choosing a moment
 * crossfades the photo and opens its explanation and checklist. On phones the photo sits inside
 * the opened moment, so it is always next to the text it belongs to.
 */
export function LifeEvents() {
  const [activeId, setActiveId] = useState(lifeEvents[0]?.id ?? "");
  const reduce = useReducedMotion();
  const activeIndex = Math.max(0, lifeEvents.findIndex((e) => e.id === activeId));

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-md bg-sage lg:sticky lg:top-28 lg:block lg:self-start">
        {lifeEvents.map((e) => {
          const active = e.id === activeId;
          return (
            <img
              key={e.id}
              src={e.image}
              alt={active ? e.alt : ""}
              aria-hidden={!active}
              width={1200}
              height={900}
              loading="lazy"
              className={cn(
                "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                active ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            />
          );
        })}
        <p aria-hidden="true" className="absolute bottom-5 left-5 rounded-full bg-forest/85 px-4 py-2 text-sm font-semibold text-ivory backdrop-blur-sm">
          <span className="tabular-nums text-gold">0{activeIndex + 1}</span>
          <span className="text-ivory/75"> / 0{lifeEvents.length}</span>
          <span className="ml-2.5 border-l border-ivory/30 pl-2.5">{lifeEvents[activeIndex]?.label}</span>
        </p>
      </div>

      <ul className="border-t border-forest/15">
        {lifeEvents.map((e, i) => {
          const open = e.id === activeId;
          const panelId = `levensfase-${e.id}`;
          return (
            <li
              key={e.id}
              className={cn(
                "relative border-b border-forest/15 transition-colors duration-300 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:origin-top before:bg-gold-deep before:transition-transform before:duration-500",
                open ? "bg-sage/45 before:scale-y-100" : "before:scale-y-0",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setActiveId(e.id)}
                  className="group grid min-h-[4.5rem] w-full cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 py-4 pl-4 pr-3 text-left sm:pl-6 sm:pr-5"
                >
                  <span aria-hidden="true" className="font-serif text-xl italic text-gold-deep">
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 font-display text-[1.28rem] font-medium leading-tight tracking-tight transition-colors min-[380px]:text-[1.45rem] sm:text-[1.9rem]",
                      open ? "font-semibold text-forest" : "text-forest/80 group-hover:text-forest",
                    )}
                  >
                    {e.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full border transition-colors duration-300",
                      open ? "border-forest bg-forest text-ivory" : "border-forest/30 text-forest group-hover:border-forest group-hover:bg-sage",
                    )}
                  >
                    {open ? <Minus className="size-5" /> : <Plus className="size-5" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    id={panelId}
                    key="panel"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-8 sm:pl-[4.5rem] sm:pr-5">
                      <img
                        src={e.image}
                        alt={e.alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="mb-6 aspect-[3/2] w-full rounded-md object-cover lg:hidden"
                      />
                      <p className="max-w-lg text-lg text-muted-foreground">{e.intro}</p>
                      <p className="eyebrow mt-7 text-gold-deep">Handig om vast te leggen</p>
                      <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {e.checklist.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-forest-soft" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
