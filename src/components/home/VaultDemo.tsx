import {
  AtSign,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Heart,
  Home,
  Landmark,
  LayoutDashboard,
  Repeat,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { demoPeople, vaultCategories } from "@/content/vault";
import type { VaultCategoryId } from "@/content/vault";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const icons: Record<VaultCategoryId, LucideIcon> = {
  verzekeringen: ShieldCheck,
  bankzaken: Landmark,
  wonen: Home,
  abonnementen: Repeat,
  documenten: FileText,
  accounts: AtSign,
  wensen: Heart,
  vertrouwenspersonen: Users,
};

const people = [
  { name: demoPeople[0], role: "Partner", tone: "bg-gold text-charcoal", bar: "bg-gold-deep" },
  { name: demoPeople[1], role: "Broer", tone: "bg-forest-soft text-ivory", bar: "bg-forest-soft" },
] as const;

type View = "overzicht" | VaultCategoryId;

const shareable = vaultCategories.filter((c) => c.id !== "vertrouwenspersonen");
const totalRecords = shareable.reduce((n, c) => n + c.records.length, 0);
const recordKey = (cat: string, title: string) => `${cat}:${title}`;

function initialAccess(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const c of shareable) for (const r of c.records) map[recordKey(c.id, r.title)] = [...r.sharedWith];
  return map;
}

function Avatars({ names, size = "size-7" }: { names: string[]; size?: string }) {
  return (
    <span className="flex -space-x-1.5" aria-hidden="true">
      {people
        .filter((p) => names.includes(p.name))
        .map((p) => (
          <span
            key={p.name}
            className={cn("flex items-center justify-center rounded-full border-2 border-card text-xs font-bold", size, p.tone)}
          >
            {p.name.charAt(0)}
          </span>
        ))}
    </span>
  );
}

type TourTarget = "nav" | "records" | "details";

// The optional guided tour. Each step opens the part of the example vault it talks about and
// outlines it; the visitor can stop at any time and nothing starts by itself.
const tourSteps: { title: string; text: string; view: View; target: TourTarget }[] = [
  {
    title: "Categorieën",
    text: "Links staan de categorieën van je kluis. Kies er één om te zien wat erin staat.",
    view: "overzicht",
    target: "nav",
  },
  {
    title: "Verzekeringen",
    text: "Per verzekering leg je vast bij welke maatschappij die loopt. Klik op een regel voor de details.",
    view: "verzekeringen",
    target: "records",
  },
  {
    title: "Persoonlijke administratie",
    text: "Ook je bankzaken, abonnementen en documenten krijgen een eigen, vaste plek.",
    view: "bankzaken",
    target: "records",
  },
  {
    title: "Vertrouwenspersonen",
    text: "Hier staan de mensen die jij hebt aangewezen. Zij kijken mee met een eigen, gratis account.",
    view: "vertrouwenspersonen",
    target: "records",
  },
  {
    title: "Toegang per gegeven",
    text: "Met de schakelaars bepaal je per gegeven wie het mag inzien. Zet er gerust één om.",
    view: "verzekeringen",
    target: "details",
  },
];

/** Outlines the part of the vault a tour step is about and pins the step number to it. */
function Spot({ active, step, children, className }: { active: boolean; step: number; children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)} data-tour-active={active ? "" : undefined}>
      {children}
      {active ? (
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 z-10 rounded-lg ring-2 ring-gold-deep">
          <span className="absolute -top-3 right-3 rounded-full bg-gold-deep px-2.5 py-0.5 font-display text-xs font-semibold text-ivory shadow-soft">
            Stap {step}
          </span>
        </span>
      ) : null}
    </div>
  );
}

function sharedLabel(names: string[]): string {
  const shown = people.filter((p) => names.includes(p.name)).map((p) => p.name);
  if (shown.length === 0) return "Met niemand gedeeld";
  return `Gedeeld met ${shown.join(" en ")}`;
}

/**
 * Public demonstration of the vault as a desktop app window with a companion phone screen.
 * Fictional data only: every change lives in this component's memory and disappears on reload.
 * Nothing is stored or sent.
 */
export function VaultDemo() {
  const [view, setView] = useState<View>("overzicht");
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [access, setAccess] = useState(initialAccess);
  const [tour, setTour] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const tourStep = tour === null ? undefined : tourSteps[tour];
  const spot = (target: TourTarget) => tourStep?.target === target;

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const p of people) result[p.name] = Object.values(access).filter((l) => l.includes(p.name)).length;
    return result;
  }, [access]);

  const category = view === "overzicht" ? undefined : vaultCategories.find((c) => c.id === view);
  const isPeople = view === "vertrouwenspersonen";
  const record = category && !isPeople ? category.records.find((r) => r.title === selectedTitle) : undefined;
  const key = category && record ? recordKey(category.id, record.title) : "";
  const shared = access[key] ?? [];

  const open = (next: View) => {
    setView(next);
    const cat = vaultCategories.find((c) => c.id === next);
    setSelectedTitle(next === "overzicht" || next === "vertrouwenspersonen" ? null : (cat?.records[0]?.title ?? null));
    track("demo_interaction", { category: next });
  };

  const goToStep = (next: number | null) => {
    setTour(next);
    const step = next === null ? undefined : tourSteps[next];
    if (!step) return;
    setView(step.view);
    const cat = vaultCategories.find((c) => c.id === step.view);
    setSelectedTitle(step.view === "overzicht" || step.view === "vertrouwenspersonen" ? null : (cat?.records[0]?.title ?? null));
    // On phones the outlined part can sit below the fold of the window: bring it into view.
    requestAnimationFrame(() => {
      windowRef.current
        ?.querySelector("[data-tour-active]")
        ?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    });
  };

  const toggle = (person: string, on: boolean) =>
    setAccess((prev) => {
      const list = prev[key] ?? [];
      return { ...prev, [key]: on ? [...list.filter((p) => p !== person), person] : list.filter((p) => p !== person) };
    });

  const swap = {
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -6 },
    transition: { duration: 0.22 },
  } as const;

  const navItems: { id: View; label: string; icon: LucideIcon }[] = [
    { id: "overzicht", label: "Overzicht", icon: LayoutDashboard },
    ...vaultCategories.map((c) => ({ id: c.id, label: c.label, icon: icons[c.id] })),
  ];

  const peopleSummary = (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
      {people.map((p) => {
        const count = counts[p.name] ?? 0;
        return (
          <li key={p.name}>
            <div className="flex items-center gap-3">
              <span className={cn("flex size-10 items-center justify-center rounded-full font-bold", p.tone)}>
                {p.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold leading-tight text-forest">{p.name}</p>
                <p className="text-sm text-muted-foreground">{p.role} · eigen gratis account</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-forest/85">
              Kan {count} van de {totalRecords} gegevens inzien
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-forest/10">
              <motion.div
                className={cn("h-full rounded-full", p.bar)}
                initial={false}
                animate={{ width: `${(count / totalRecords) * 100}%` }}
                transition={{ duration: reduce ? 0 : 0.4 }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-end lg:gap-8 xl:gap-10">
      <div ref={windowRef} className="overflow-hidden rounded-xl border border-forest/15 bg-card shadow-lift">
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
              <span className="size-2.5 rounded-full bg-forest/15" />
              <span className="size-2.5 rounded-full bg-forest/15" />
              <span className="size-2.5 rounded-full bg-forest/15" />
            </span>
            <Logo className="h-4 w-auto text-forest" />
            <span className="hidden text-sm text-muted-foreground sm:inline">Voorbeeldkluis</span>
          </div>
          <span className="rounded-full bg-gold/45 px-3 py-1 text-xs font-semibold text-charcoal">
            Interactieve demo · verzonnen gegevens
          </span>
        </div>

        <div className="border-b border-border bg-sage/50 px-4 py-3 sm:px-5" aria-live="polite">
          {tourStep && tour !== null ? (
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                  Rondleiding · stap {tour + 1} van {tourSteps.length}
                </p>
                <p className="mt-1 text-[0.95rem] text-forest">
                  <span className="font-semibold">{tourStep.title}.</span> {tourStep.text}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="soft" size="md" onClick={() => goToStep(tour - 1)} disabled={tour === 0}>
                  <ChevronLeft aria-hidden="true" />
                  Vorige
                </Button>
                {tour + 1 < tourSteps.length ? (
                  <Button variant="hero" size="md" onClick={() => goToStep(tour + 1)}>
                    Volgende
                    <ChevronRight aria-hidden="true" />
                  </Button>
                ) : (
                  <Button variant="hero" size="md" onClick={() => goToStep(null)}>
                    Klaar
                  </Button>
                )}
                <button
                  type="button"
                  onClick={() => goToStep(null)}
                  aria-label="Rondleiding sluiten"
                  className="flex size-11 cursor-pointer items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/10"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="text-[0.95rem] text-forest">
                Klik op een categorie, een gegeven of een schakelaar. Alles wat je ziet is een voorbeeld.
              </p>
              <Button
                variant="soft"
                size="sm"
                onClick={() => {
                  goToStep(0);
                  track("demo_interaction", { category: "rondleiding" });
                }}
              >
                <Compass aria-hidden="true" />
                Start de rondleiding
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-[14.5rem_minmax(0,1fr)] xl:grid-cols-[14.5rem_minmax(0,1fr)_17.5rem]">
          <div
            role="group"
            aria-label="Onderdelen van de voorbeeldkluis"
            data-tour-active={spot("nav") ? "" : undefined}
            className={cn(
              "flex gap-1.5 overflow-x-auto bg-forest p-3 lg:flex-col lg:gap-0.5 lg:row-span-2 lg:overflow-visible lg:p-3 xl:row-span-1",
              spot("nav") && "ring-4 ring-inset ring-gold",
            )}
          >
            {navItems.map(({ id, label, icon: Icon }) => {
              const selected = id === view;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => open(id)}
                  className={cn(
                    "flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left text-[0.9rem] font-medium transition-colors",
                    selected ? "bg-ivory text-forest shadow-soft" : "text-ivory/85 hover:bg-ivory/15 hover:text-ivory",
                    id === "vertrouwenspersonen" && "lg:mt-3 lg:border-t lg:border-ivory/15 lg:pt-3 lg:rounded-t-none",
                  )}
                >
                  <Icon aria-hidden="true" strokeWidth={1.75} className="size-[1.1rem] shrink-0" />
                  <span className="whitespace-nowrap lg:whitespace-normal">{label}</span>
                </button>
              );
            })}
          </div>

          <Spot active={spot("records")} step={(tour ?? 0) + 1} className="min-w-0 p-5 sm:p-7 lg:min-h-[31rem]">
            <AnimatePresence mode="wait" initial={false}>
              {category ? (
                <motion.div key={category.id} {...swap}>
                  <p className="eyebrow text-gold-deep">Categorie</p>
                  <h3 className="mt-2 text-2xl font-semibold text-forest">{category.label}</h3>
                  <p className="mt-1 text-[0.95rem] text-muted-foreground">{category.description}</p>
                  <ul className="mt-6 border-t border-border">
                    {category.records.map((r) => {
                      const names = access[recordKey(category.id, r.title)] ?? [];
                      const selected = r.title === selectedTitle;
                      return (
                        <li key={r.title} className="border-b border-border">
                          {isPeople ? (
                            <div className="px-3 py-4">
                              <p className="font-semibold text-foreground">{r.title}</p>
                              <p className="text-sm text-muted-foreground">{r.detail}</p>
                            </div>
                          ) : (
                            <button
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setSelectedTitle(r.title)}
                              className={cn(
                                "grid min-h-16 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-3 py-3 text-left transition-colors",
                                selected ? "bg-sage/60" : "hover:bg-sage/30",
                              )}
                            >
                              <span className="min-w-0">
                                <span className="block truncate font-semibold text-foreground">{r.title}</span>
                                <span className="block truncate text-sm text-muted-foreground">{r.detail}</span>
                              </span>
                              <Avatars names={names} />
                              <ChevronRight aria-hidden="true" className={cn("size-4 text-forest transition-transform", selected && "translate-x-0.5")} />
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ) : (
                <motion.div key="overzicht" {...swap}>
                  <p className="eyebrow text-gold-deep">Persoonlijk overzicht</p>
                  <h3 className="mt-2 text-2xl font-semibold text-forest">Zo staat je kluis ervoor</h3>
                  <dl className="mt-6 grid grid-cols-3 divide-x divide-border border-y border-border">
                    {[
                      [String(totalRecords), "gegevens"],
                      [String(shareable.length), "categorieën"],
                      [String(people.length), "naasten kijken mee"],
                    ].map(([value, label]) => (
                      <div key={label} className="px-3 py-4 first:pl-0">
                        <dd className="font-serif text-4xl leading-none text-forest sm:text-5xl">{value}</dd>
                        <dt className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{label}</dt>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-2">
                    {shareable.map((c) => {
                      const Icon = icons[c.id];
                      return (
                        <li key={c.id} className="border-b border-border">
                          <button
                            type="button"
                            onClick={() => open(c.id)}
                            className="grid min-h-12 w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 px-1 py-2.5 text-left transition-colors hover:bg-sage/30"
                          >
                            <Icon aria-hidden="true" strokeWidth={1.75} className="size-[1.1rem] text-gold-deep" />
                            <span className="truncate font-medium text-foreground">{c.label}</span>
                            <span className="text-sm tabular-nums text-muted-foreground">{c.records.length}</span>
                            <ChevronRight aria-hidden="true" className="size-4 text-forest" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </Spot>

          <aside className="relative border-t border-border bg-sand/60 p-5 sm:p-7 lg:col-start-2 xl:col-start-3 xl:border-l xl:border-t-0" data-tour-active={spot("details") ? "" : undefined}>
            {spot("details") ? (
              <span aria-hidden="true" className="pointer-events-none absolute inset-1 z-10 rounded-lg ring-2 ring-gold-deep">
                <span className="absolute -top-3 right-3 rounded-full bg-gold-deep px-2.5 py-0.5 font-display text-xs font-semibold text-ivory shadow-soft">
                  Stap {(tour ?? 0) + 1}
                </span>
              </span>
            ) : null}
            <AnimatePresence mode="wait" initial={false}>
              {category && record ? (
                <motion.div key={key} {...swap}>
                  <p className="eyebrow text-gold-deep">Details</p>
                  <h4 className="mt-2 text-xl font-semibold text-forest">{record.title}</h4>
                  <dl className="mt-4 space-y-3 text-[0.95rem]">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Categorie</dt>
                      <dd className="font-medium text-foreground">{category.label}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Omschrijving</dt>
                      <dd className="font-medium text-foreground">{record.detail}</dd>
                    </div>
                  </dl>
                  <p className="mt-6 border-t border-forest/15 pt-5 text-sm font-semibold text-forest">Wie mag dit inzien?</p>
                  <div className="mt-2 divide-y divide-forest/10">
                    {people.map((p) => {
                      const id = `toegang-${key}-${p.name}`.replace(/[^a-zA-Z0-9-]/g, "-");
                      return (
                        <label key={p.name} htmlFor={id} className="flex min-h-13 cursor-pointer items-center justify-between gap-3 py-2">
                          <span className="flex items-center gap-2.5 text-[0.95rem] font-medium">
                            <span className={cn("flex size-7 items-center justify-center rounded-full text-xs font-bold", p.tone)}>
                              {p.name.charAt(0)}
                            </span>
                            {p.name}
                          </span>
                          <Switch
                            id={id}
                            checked={shared.includes(p.name)}
                            onCheckedChange={(v) => toggle(p.name, v)}
                            aria-label={`${p.name} mag ${record.title} inzien`}
                          />
                        </label>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">Probeer het uit: er wordt niets opgeslagen.</p>
                </motion.div>
              ) : (
                <motion.div key="mensen" {...swap}>
                  <p className="eyebrow text-gold-deep">Vertrouwenspersonen</p>
                  <div className="mt-5">{peopleSummary}</div>
                  <p className="mt-6 text-sm text-muted-foreground">
                    Open een categorie, kies een gegeven en zet de toegang aan of uit. Je ziet het hier
                    meteen terug.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>
      </div>

      <div aria-hidden="true" className="hidden lg:block">
        <div className="overflow-hidden rounded-xl border-[7px] border-charcoal bg-card shadow-lift">
          <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-charcoal" />
          <div className="min-h-[22rem] p-4">
            <Logo className="h-3 w-auto text-forest" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${view}-${record?.title ?? ""}`} {...swap} className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  {category ? category.label : "Overzicht"}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold leading-tight text-forest">
                  {record ? record.title : category ? `${category.records.length} vastgelegd` : `${totalRecords} gegevens`}
                </p>
                {record ? (
                  <>
                    <p className="mt-1 text-xs text-muted-foreground">{record.detail}</p>
                    <div className="mt-4 flex items-center gap-2 rounded-md bg-sage/60 px-2.5 py-2">
                      <Avatars names={shared} size="size-6" />
                      <span className="text-[0.7rem] font-medium leading-tight text-forest">{sharedLabel(shared)}</span>
                    </div>
                  </>
                ) : null}
                <ul className="mt-4 border-t border-border">
                  {(category ? category.records.filter((r) => r.title !== record?.title) : shareable)
                    .slice(0, 6)
                    .map((item) => (
                      <li key={"title" in item ? item.title : item.label} className="flex items-center justify-between border-b border-border py-2.5 text-xs font-medium text-foreground">
                        <span className="truncate">{"title" in item ? item.title : item.label}</span>
                        <ChevronRight className="size-3 shrink-0 text-forest/50" />
                      </li>
                    ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Ook op je telefoon of tablet</p>
      </div>
    </div>
  );
}
