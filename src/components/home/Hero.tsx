import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useState } from "react";
import type { PointerEvent, ReactNode } from "react";

import heroImage from "@/assets/hero-three-generations.webp.asset.json";
import { RegisterButton } from "@/components/site/Actions";
import { Logo } from "@/components/site/Logo";
import { formatEuro, siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Row = { title: string; detail: string; people: string[] };
type Tab = { id: string; label: string; rows: Row[] };

// Fictional examples for the hero preview.
const tabs: Tab[] = [
  {
    id: "verzekeringen",
    label: "Verzekeringen",
    rows: [
      { title: "Zorgverzekering", detail: "Voorbeeld Zorg", people: ["S", "T"] },
      { title: "Inboedelverzekering", detail: "Voorbeeld Verzekeringen", people: ["S"] },
      { title: "Uitvaartverzekering", detail: "Voorbeeld Uitvaart", people: ["S", "T"] },
    ],
  },
  {
    id: "bankzaken",
    label: "Bankzaken",
    rows: [
      { title: "Betaalrekening", detail: "Voorbeeldbank", people: ["S"] },
      { title: "Spaarrekening", detail: "Voorbeeldbank", people: ["S"] },
      { title: "Vaste overschrijving", detail: "Maandelijks", people: ["S", "T"] },
    ],
  },
  {
    id: "documenten",
    label: "Documenten",
    rows: [
      { title: "Kopie koopakte", detail: "Document", people: ["S"] },
      { title: "Overzicht pensioen", detail: "Document", people: ["S", "T"] },
      { title: "Mijn wensen", detail: "Persoonlijke notitie", people: ["S", "T"] },
    ],
  },
];

const people = [
  { id: "S", name: "Sanne", on: "bg-gold text-charcoal" },
  { id: "T", name: "Thomas", on: "bg-forest text-ivory" },
];

const totalRows = tabs.reduce((n, t) => n + t.rows.length, 0);
const rowKey = (tabId: string, title: string) => `${tabId}:${title}`;
const initialAccess: Record<string, string[]> = Object.fromEntries(
  tabs.flatMap((t) => t.rows.map((r) => [rowKey(t.id, r.title), r.people])),
);
const ease = [0.22, 1, 0.36, 1] as const;

type Access = Record<string, string[]>;

/** Clickable mini vault with fictional data: switch category and decide who may see each record. */
function HeroVault({ access, onToggle }: { access: Access; onToggle: (key: string, person: string) => void }) {
  const [activeId, setActiveId] = useState("verzekeringen");
  const reduce = useReducedMotion();
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!active) return null;
  const count = (person: string) => Object.values(access).filter((list) => list.includes(person)).length;

  return (
    <div className="overflow-hidden rounded-lg border border-forest/15 bg-card shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Logo className="h-3.5 w-auto shrink-0 text-forest" />
          <span className="hidden truncate text-xs text-muted-foreground xl:inline">Voorbeeldkluis</span>
        </div>
        <span className="shrink-0 rounded-full bg-gold/45 px-2.5 py-1 text-xs font-semibold text-charcoal">
          Demo · klik gerust
        </span>
      </div>

      <div role="group" aria-label="Voorbeeldcategorieën" className="flex border-b border-border px-2">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === activeId}
            onClick={() => {
              setActiveId(id);
              track("demo_interaction", { category: id, location: "hero" });
            }}
            className={cn(
              "relative flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-center px-1 text-[0.78rem] font-semibold transition-colors",
              id === activeId ? "text-forest" : "text-muted-foreground hover:text-forest",
            )}
          >
            <span className="truncate">{label}</span>
            {id === activeId ? (
              <motion.span
                layoutId="hero-vault-tab"
                aria-hidden="true"
                className="absolute inset-x-1.5 -bottom-px h-0.5 bg-forest"
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease }}
              />
            ) : null}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={active.id}
          className="divide-y divide-border px-4"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {active.rows.map((row) => {
            const key = rowKey(active.id, row.title);
            const shared = access[key] ?? [];
            return (
              <li key={row.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-[0.95rem] font-semibold leading-snug text-foreground">{row.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{row.detail}</p>
                </div>
                <div className="flex gap-1.5">
                  {people.map((p) => {
                    const on = shared.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={on}
                        aria-label={`${p.name} mag ${row.title} inzien`}
                        onClick={() => onToggle(key, p.id)}
                        className={cn(
                          "flex size-10 cursor-pointer items-center justify-center rounded-full text-[0.78rem] font-bold transition-all duration-200 active:scale-90 lg:size-9",
                          on ? p.on : "border border-dashed border-forest/45 text-forest/70 hover:border-forest hover:text-forest",
                        )}
                      >
                        {p.id}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </motion.ul>
      </AnimatePresence>

      <p aria-live="polite" className="border-t border-border bg-sand/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <strong className="font-semibold text-forest">Sanne</strong> ziet {count("S")} en{" "}
        <strong className="font-semibold text-forest">Thomas</strong> {count("T")} van de {totalRows} gegevens. Kies
        een letter om toegang aan of uit te zetten.
      </p>
    </div>
  );
}

/** One headline line that rises from behind a mask. */
function Line({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("-mx-[0.1em] -mb-[0.16em] block overflow-hidden px-[0.1em] pb-[0.16em]", className)}>
      <motion.span
        className="reveal block"
        initial={reduce ? false : { y: "112%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Small fictional interface note resting on the photo. Decorative; drifts slightly with the pointer. */
function Note({
  children,
  className,
  delay,
  x,
  y,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div aria-hidden="true" className={cn("absolute z-20", className)} style={{ x, y }}>
      <motion.div
        className="reveal"
        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay, ease }}
      >
        <div className="float-slow flex items-center gap-3 rounded-lg border border-forest/10 bg-card px-3.5 py-2.5 shadow-lift">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [access, setAccess] = useState<Access>(initialAccess);
  const thomas = Object.values(access).filter((list) => list.includes("T")).length;

  const toggle = (key: string, person: string) =>
    setAccess((prev) => {
      const list = prev[key] ?? [];
      return { ...prev, [key]: list.includes(person) ? list.filter((p) => p !== person) : [...list, person] };
    });

  // Pointer position over the composition, from -1 to 1, drives a few pixels of depth between the layers.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 16 });
  const sy = useSpring(py, { stiffness: 50, damping: 16 });
  const photoX = useTransform(sx, (v) => v * -6);
  const photoY = useTransform(sy, (v) => v * -6);
  const nearX = useTransform(sx, (v) => v * 12);
  const nearY = useTransform(sy, (v) => v * 10);
  const midX = useTransform(sx, (v) => v * 7);
  const midY = useTransform(sy, (v) => v * 6);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const enter = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease },
  });

  return (
    <section className="relative overflow-x-clip">
      <div className="container-site pb-14 pt-6 sm:pt-10 lg:pb-40 lg:pt-8">
        <motion.p {...enter(0)} className="reveal eyebrow flex items-center gap-3 text-gold-deep">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          Een gebaar van liefde
        </motion.p>

        {/* Each sentence is one line from tablet up; on phones each breaks in two. */}
        <h1 className="mt-6 font-serif text-[min(12.4vw,4.2rem)] font-normal leading-[0.97] tracking-[-0.022em] text-forest md:whitespace-nowrap md:text-[clamp(3rem,7.4vw,5.75rem)]">
          <Line delay={0.05}>
            Een beetje <br className="md:hidden" />
            aandacht vandaag.
          </Line>
          <Line delay={0.2} className="italic text-forest-soft md:pl-[0.7em]">
            Een wereld van rust <br className="md:hidden" />
            voor morgen.
          </Line>
        </h1>

        <div className="mt-8 grid gap-y-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
          <motion.div {...enter(0.55)} className="reveal lg:col-span-5 lg:pt-4 xl:col-span-4 xl:pt-8">
            <p className="max-w-[27rem] text-lg leading-relaxed text-muted-foreground sm:text-[1.15rem]">
              Bewaar je belangrijkste gegevens, documenten en wensen in jouw persoonlijke digitale kluis. Voor jezelf, en voor de
              mensen die je liefhebt.
            </p>

            <div className="mt-8 flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:flex-wrap sm:items-start">
              <div className="flex flex-col sm:items-start">
                <RegisterButton location="hero">Maak je digitale kluis aan</RegisterButton>
                <p className="mt-4 flex items-baseline gap-2 text-forest">
                  <span className="font-serif text-[1.9rem] leading-none">{formatEuro(siteConfig.pricing.yearly)}</span>
                  <span className="font-display text-sm font-semibold">per jaar</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Je vertrouwenspersonen kijken gratis mee.</p>
              </div>
              <Link
                to="/hoe-het-werkt"
                className="group inline-flex min-h-12 items-center gap-2.5 self-start font-display font-semibold text-forest sm:min-h-14"
              >
                <span className="border-b border-gold pb-0.5 transition-colors group-hover:border-forest">
                  Ontdek hoe het werkt
                </span>
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <div
            className="relative lg:col-span-7 xl:col-span-8"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 hidden h-24 w-24 border-l border-t border-gold lg:block"
            />
            <motion.div
              className="reveal relative overflow-hidden bg-sage max-lg:bleed-x lg:bleed-right lg:rounded-l-sm"
              initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.3, delay: 0.3, ease }}
            >
              <motion.div style={{ x: photoX, y: photoY }} className="scale-[1.04]">
                <motion.img
                  src={heroImage.url}
                  alt="Een grootmoeder, haar zoon en haar kleindochter zitten dicht bij elkaar aan een houten keukentafel en lachen samen"
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                  className="reveal aspect-square w-full object-cover object-[26%_center] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(22rem,calc(100vh-30rem),35rem)] xl:object-[40%_35%]"
                  initial={reduce ? false : { scale: 1.16 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.9, delay: 0.3, ease }}
                />
              </motion.div>
            </motion.div>

            <Note delay={1.15} x={nearX} y={nearY} className="-top-5 right-0 sm:right-6 lg:-top-6 lg:right-[8%]">
              <span className="flex size-9 items-center justify-center rounded-md bg-sage text-forest">
                <FileText className="size-4" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold leading-tight text-forest">Koopakte.pdf</span>
                <span className="block text-xs text-muted-foreground">Toegevoegd aan Documenten</span>
              </span>
            </Note>
            <Note delay={1.35} x={midX} y={midY} className="left-5 top-[46%] hidden sm:block lg:-left-12 lg:top-[44%]">
              <span className="flex -space-x-1.5">
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-card bg-gold text-xs font-bold text-charcoal">S</span>
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-card bg-forest text-xs font-bold text-ivory">T</span>
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold leading-tight text-forest">Thomas kijkt mee</span>
                <span className="block text-xs tabular-nums text-muted-foreground">
                  {thomas} van {totalRows} gegevens gedeeld
                </span>
              </span>
            </Note>

            <motion.div
              style={{ x: midX, y: midY }}
              className="relative z-10 -mt-20 sm:ml-auto sm:max-w-sm lg:absolute lg:-bottom-28 lg:right-0 lg:mt-0 lg:w-[19.5rem] lg:max-w-none xl:w-[21.5rem]"
            >
              <motion.div {...enter(0.85)} className="reveal">
                <HeroVault access={access} onToggle={toggle} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
