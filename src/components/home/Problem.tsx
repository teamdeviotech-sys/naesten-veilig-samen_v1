import { FileText, Heart, Home, Landmark, Repeat, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef } from "react";

import { Reveal } from "@/components/site/Reveal";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Paper = { label: string; icon: LucideIcon; from: { left: number; top: number; rotate: number } };

// Where each loose item starts (percent of the stage). They end as a tidy two-column list in the vault.
const papers: Paper[] = [
  { label: "Verzekeringspolis", icon: ShieldCheck, from: { left: 0, top: 4, rotate: -8 } },
  { label: "Koopakte", icon: Home, from: { left: 55, top: 0, rotate: 6 } },
  { label: "Bankgegevens", icon: Landmark, from: { left: 27, top: 27, rotate: 4 } },
  { label: "Abonnementen", icon: Repeat, from: { left: 58, top: 43, rotate: -7 } },
  { label: "Persoonlijke wensen", icon: Heart, from: { left: 3, top: 58, rotate: 7 } },
  { label: "Belangrijke documenten", icon: FileText, from: { left: 40, top: 78, rotate: -4 } },
];

function PaperCard({ paper, index, progress }: { paper: Paper; index: number; progress: MotionValue<number> }) {
  const col = index % 2;
  const row = Math.floor(index / 2);
  const start = 0.08 + index * 0.05;
  const end = start + 0.5;
  const left = useTransform(progress, [start, end], [`${paper.from.left}%`, `${7 + col * 44.5}%`]);
  const top = useTransform(progress, [start, end], [`${paper.from.top}%`, `${24 + row * 17.5}%`]);
  const rotate = useTransform(progress, [start, end], [paper.from.rotate, 0]);
  const Icon = paper.icon;
  return (
    <motion.div
      style={{ left, top, rotate }}
      className="absolute flex min-h-[13%] w-[41.5%] items-center gap-2 rounded-md border border-forest/15 bg-card px-2.5 py-2 shadow-soft sm:gap-3.5 sm:px-4 sm:py-3.5"
    >
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-forest-soft sm:size-6" />
      <span className="min-w-0 font-display text-[0.72rem] font-semibold leading-tight text-forest sm:text-base">
        {paper.label}
      </span>
    </motion.div>
  );
}

/** Loose items that slide into one ordered vault as `progress` runs from 0 to 1. */
function Stage({ progress }: { progress: MotionValue<number> }) {
  const frameOpacity = useTransform(progress, [0.15, 0.6], [0.12, 1]);
  const captionOpacity = useTransform(progress, [0.7, 1], [0, 1]);
  return (
    <div
      role="img"
      aria-label="Losse gegevens zoals een verzekeringspolis, een koopakte en bankgegevens schuiven samen tot één geordend overzicht in een digitale kluis"
      className="relative aspect-[1/0.98] w-full sm:aspect-[1/0.74]"
    >
      <motion.div style={{ opacity: frameOpacity }} className="absolute inset-0 rounded-xl bg-forest text-ivory">
        <div className="flex items-baseline justify-between border-b border-ivory/15 px-[7%] py-[4.5%]">
          <span className="font-display text-sm font-semibold sm:text-lg">Mijn kluis</span>
          <span className="text-xs text-ivory/75 sm:text-sm">6 onderdelen · voorbeeld</span>
        </div>
        <motion.p
          style={{ opacity: captionOpacity }}
          className="absolute inset-x-[7%] bottom-[6%] font-serif text-[1.35rem] leading-tight sm:text-[2.1rem]"
        >
          Alles overzichtelijk <span className="italic text-gold">op één plek.</span>
        </motion.p>
      </motion.div>
      {papers.map((paper, i) => (
        <PaperCard key={paper.label} paper={paper} index={i} progress={progress} />
      ))}
    </div>
  );
}

/**
 * "Van losse papieren naar één overzicht": scattered paperwork becomes one organised vault.
 * The section has a normal height; the items tidy themselves once when the stage scrolls into view.
 * Reduced motion shows the organised end state straight away.
 */
export function Problem() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const progress = useMotionValue(0);

  useEffect(() => {
    if (reduce) {
      progress.set(1);
      return;
    }
    if (!inView) return;
    const controls = animate(progress, 1, { duration: 2.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, progress, reduce]);

  return (
    <section className="section-y overflow-x-clip">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-gold-deep">Herkenbaar</p>
          <h2 className="display-lg mt-4 text-forest">
            Van losse papieren naar <span className="italic text-forest-soft">één overzicht.</span>
          </h2>
          <p className="mt-7 max-w-md font-serif text-2xl leading-snug text-forest sm:text-[1.75rem]">
            Weten jouw dierbaren waar ze alles kunnen vinden?
          </p>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Een polis in de la, een contract in je mail, een abonnement dat alleen jij kent. In het
            dagelijks leven gaat dat prima. Met een beetje aandacht nu geef je je naasten later overzicht
            en ruimte voor wat er echt toe doet.
          </p>
        </Reveal>
        <div ref={ref} className="lg:col-span-7 lg:pl-6">
          <Stage progress={progress} />
        </div>
      </div>
    </section>
  );
}
