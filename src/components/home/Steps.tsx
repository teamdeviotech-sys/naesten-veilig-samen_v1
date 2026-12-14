import { cn } from "@/lib/utils";
import { Check, FileText, Landmark, Plus, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/site/Reveal";
import { useReducedMotion } from "@/lib/use-reduced-motion";

function Frame({ children, tone = "sage" }: { children: ReactNode; tone?: "sage" | "stone" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex min-h-64 items-center justify-center rounded-xl p-6",
        tone === "sage" ? "bg-sage" : "border border-forest/10 bg-sand",
      )}
    >
      {children}
    </div>
  );
}

function Pop({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("reveal", className)}
      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A bar, line or mark that draws itself once when it scrolls into view. */
function Grow({ delay, className, axis = "x" }: { delay: number; className?: string; axis?: "x" | "both" }) {
  const reduce = useReducedMotion();
  const from = axis === "x" ? { scaleX: 0 } : { scale: 0 };
  const to = axis === "x" ? { scaleX: 1 } : { scale: 1 };
  return (
    <motion.span
      className={cn("reveal block origin-left", axis === "both" && "origin-center", className)}
      initial={reduce ? false : from}
      whileInView={to}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

function AccountArt() {
  return (
    <Frame>
      <div className="w-full max-w-56 rounded-lg bg-card p-4 shadow-soft">
        <Pop delay={0.1}><div className="h-2.5 w-20 rounded-full bg-forest" /></Pop>
        <Pop delay={0.25} className="mt-4">
          <div className="flex h-9 items-center rounded-xl border border-border bg-muted px-3">
            <Grow delay={0.75} className="h-1.5 w-24 rounded-full bg-forest/45" />
          </div>
        </Pop>
        <Pop delay={0.4} className="mt-2">
          <div className="flex h-9 items-center rounded-xl border border-border bg-muted px-3">
            <Grow delay={1.15} className="h-1.5 w-16 rounded-full bg-forest/45" />
          </div>
        </Pop>
        <Pop delay={0.6} className="mt-3">
          <div className="flex h-9 items-center justify-center gap-2 rounded-full bg-forest text-xs font-semibold text-ivory">
            Kluis aanmaken
            <Grow delay={1.6} axis="both" className="size-1.5 rounded-full bg-gold" />
          </div>
        </Pop>
      </div>
    </Frame>
  );
}

function AddArt() {
  const items = [
    { icon: ShieldCheck, label: "Verzekering" },
    { icon: Landmark, label: "Bankrekening" },
    { icon: FileText, label: "Document" },
  ];
  return (
    <Frame tone="stone">
      <div className="w-full max-w-56 space-y-2">
        {items.map(({ icon: Icon, label }, i) => (
          <Pop key={label} delay={0.15 + i * 0.2}>
            <div className="flex items-center gap-3 rounded-lg bg-card px-3 py-2.5 shadow-soft">
              <span className="flex size-8 items-center justify-center rounded-xl bg-sage text-forest">
                <Icon className="size-4" />
              </span>
              <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
              <span className="relative flex size-5 items-center justify-center">
                <Grow delay={0.6 + i * 0.25} axis="both" className="absolute inset-0 rounded-full bg-forest" />
                <Check strokeWidth={2.5} className="relative size-3 text-ivory" />
              </span>
            </div>
          </Pop>
        ))}
        <Pop delay={0.8}>
          <div className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-forest/30 py-2 text-xs font-semibold text-forest">
            <Plus className="size-3.5" /> Toevoegen
          </div>
        </Pop>
      </div>
    </Frame>
  );
}

function PeopleArt() {
  return (
    <Frame>
      <div className="flex items-center gap-2">
        <Pop delay={0.1}>
          <div className="flex size-16 items-center justify-center rounded-full bg-forest font-display text-lg font-bold text-ivory shadow-soft">
            Jij
          </div>
        </Pop>
        <Grow delay={0.5} className="h-0.5 w-10 rounded-full bg-forest/50" />
        <div className="space-y-3">
          <Pop delay={0.45}>
            <div className="flex items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-4 shadow-soft">
              <span className="flex size-8 items-center justify-center rounded-full bg-gold text-xs font-bold text-charcoal">S</span>
              <span className="text-sm font-medium text-foreground">Sanne</span>
            </div>
          </Pop>
          <Pop delay={0.65}>
            <div className="flex items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-4 shadow-soft">
              <span className="flex size-8 items-center justify-center rounded-full bg-forest-soft text-xs font-bold text-ivory">T</span>
              <span className="text-sm font-medium text-foreground">Thomas</span>
            </div>
          </Pop>
        </div>
      </div>
    </Frame>
  );
}

const steps = [
  {
    title: "Maak je digitale kluis aan",
    text: "Maak een account aan en begin met het ordenen van wat belangrijk is. Dat kan op elk apparaat met internet.",
    art: <AccountArt />,
  },
  {
    title: "Voeg toe wat belangrijk is",
    text: "Leg vast bij welke diensten je bent aangesloten en bewaar documenten, notities en foto's op één plek.",
    art: <AddArt />,
  },
  {
    title: "Kies je vertrouwenspersonen",
    text: "Wijs één of twee mensen aan die je vertrouwt. Per gegeven bepaal jij wat zij mogen inzien.",
    art: <PeopleArt />,
  },
];

/** Three-step journey on one connecting line: horizontal on desktop, vertical on phones. */
export function Steps() {
  return (
    <ol className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-3">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative min-w-0 border-l border-forest/25 pb-14 pl-7 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-12 lg:pt-10 lg:last:pr-0"
        >
          <span aria-hidden="true" className="absolute -left-[5px] top-0 lg:-top-[5px] lg:left-0">
            <Grow delay={0.1 + i * 0.25} axis="both" className="size-[9px] rounded-full bg-forest" />
          </span>
          <Reveal delay={i * 0.14}>
            <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
              <span aria-hidden="true" className="shrink-0 font-serif text-6xl italic leading-none text-forest-soft sm:text-7xl lg:text-8xl">
                {i + 1}
              </span>
              <h3 className="min-w-0 text-xl font-semibold leading-tight text-forest sm:text-2xl">{step.title}</h3>
            </div>
            <p className="mt-4 text-muted-foreground">{step.text}</p>
            <div className="mt-7">{step.art}</div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
