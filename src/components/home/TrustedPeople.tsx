import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// The diagram is drawn on a 600 x 440 canvas: the vault sits at (300, 300), the two people above it.
const VAULT = { x: 300, y: 300 };

const people = [
  { id: "sanne", name: "Sanne", role: "Partner", tone: "bg-gold text-charcoal", line: "stroke-gold-deep", dot: "fill-gold-deep", end: { x: 125, y: 112 } },
  { id: "thomas", name: "Thomas", role: "Broer", tone: "bg-forest-soft text-ivory", line: "stroke-forest-soft", dot: "fill-forest-soft", end: { x: 475, y: 112 } },
] as const;

type PersonId = (typeof people)[number]["id"];

const records = ["Zorgverzekering", "Betaalrekening", "Mijn wensen"] as const;

type Access = Record<string, boolean>;

const initial: Access = {
  "Zorgverzekering-sanne": true,
  "Zorgverzekering-thomas": true,
  "Betaalrekening-sanne": true,
  "Betaalrekening-thomas": false,
  "Mijn wensen-sanne": true,
  "Mijn wensen-thomas": true,
};

/** One gently bowed line per example item, so each permission has its own connection. */
function linePath(end: { x: number; y: number }, strand: number): string {
  const side = end.x < VAULT.x ? 1 : -1;
  const bow = (strand - 1) * 46;
  const cx = (VAULT.x + end.x) / 2 + side * 0.535 * bow;
  const cy = (VAULT.y + end.y) / 2 - 0.845 * bow;
  return `M${VAULT.x} ${VAULT.y} Q ${cx} ${cy} ${end.x} ${end.y}`;
}

/**
 * Relationship diagram with fictional people: your vault in the middle, connected to the trusted
 * persons you chose. Every example item has its own line to each person; switching a permission
 * draws or fades that line. Nothing is stored.
 */
export function TrustedPeople() {
  const [access, setAccess] = useState<Access>(initial);
  const [selected, setSelected] = useState<PersonId>("sanne");
  const [feedback, setFeedback] = useState<{ key: string; text: string; on: boolean } | null>(null);
  const reduce = useReducedMotion();

  const count = (id: string) => records.filter((r) => access[`${r}-${id}`] === true).length;
  const person = people.find((p) => p.id === selected) ?? people[0];

  const change = (record: string, on: boolean) => {
    const key = `${record}-${person.id}`;
    setAccess((prev) => ({ ...prev, [key]: on }));
    setFeedback({
      key,
      on,
      text: on ? `${person.name} kan ${record} nu inzien.` : `${person.name} ziet ${record} niet meer.`,
    });
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative aspect-square w-full sm:aspect-[15/11]">
        <svg viewBox="0 0 600 440" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <circle cx="300" cy="300" r="112" fill="none" className="stroke-forest/10" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="300" cy="300" r="190" fill="none" className="stroke-forest/10" strokeWidth="1" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" />
          {people.map((p, pi) =>
            records.map((r, ri) => {
              const key = `${r}-${p.id}`;
              const on = access[key] === true;
              const d = linePath(p.end, ri);
              const emphasised = feedback?.key === key;
              if (!on) {
                return (
                  <path
                    key={key}
                    d={d}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    strokeWidth={1.25}
                    strokeDasharray="2 8"
                    className="stroke-forest/30"
                  />
                );
              }
              return (
                <g key={key}>
                  <path
                    d={d}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeWidth={emphasised ? 3.5 : p.id === selected ? 2.5 : 1.5}
                    style={{ animationDelay: feedback ? "0ms" : `${200 + pi * 150 + ri * 100}ms` }}
                    className={cn("line-draw transition-[stroke-width,opacity] duration-300", p.line, p.id !== selected && "opacity-55")}
                  />
                  {!reduce && p.id === selected ? (
                    <circle r="3.5" className={p.dot}>
                      <animateMotion dur={`${5 + ri}s`} begin={`${ri * 0.8}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  ) : null}
                </g>
              );
            }),
          )}
        </svg>

        <div className="absolute left-1/2 top-[68.2%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-forest text-ivory shadow-lift ring-8 ring-background sm:size-28">
            <svg viewBox="0 0 48 48" fill="none" className="size-12 sm:size-14" aria-hidden="true">
              <circle cx="24" cy="24" r="17" className="stroke-ivory/60" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="6" className="stroke-gold" strokeWidth="1.5" />
              <path d="M24 7v11M24 30v11M7 24h11M30 24h11" className="stroke-gold" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="mt-2.5 font-display text-base font-semibold leading-tight text-forest sm:text-lg">Jouw kluis</span>
          <span className="text-xs text-muted-foreground sm:text-sm">Jij bent de eigenaar</span>
        </div>

        {people.map((p) => {
          const n = count(p.id);
          const active = p.id === selected;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              aria-label={`${p.name}, ${p.role.toLowerCase()}, vertrouwenspersoon: ziet ${n} van ${records.length} gegevens`}
              onClick={() => setSelected(p.id)}
              style={{ left: `${(p.end.x / 600) * 100}%` }}
              className="group absolute top-[25.5%] -translate-x-1/2 -translate-y-1/2 cursor-pointer text-center"
            >
              <span className="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap">
                <span className="block font-display text-lg font-semibold leading-tight text-forest">{p.name}</span>
                <span className="block text-xs text-muted-foreground sm:text-sm">{p.role}<span className="hidden md:inline"> · vertrouwenspersoon</span></span>
              </span>
              <span
                className={cn(
                  "relative flex size-16 items-center justify-center rounded-full font-display text-xl font-semibold ring-offset-4 ring-offset-background transition-[box-shadow,scale] duration-300 sm:size-20 sm:text-2xl",
                  p.tone,
                  active ? "scale-105 ring-2 ring-forest" : "group-hover:ring-2 group-hover:ring-forest/30",
                )}
              >
                {p.name.charAt(0)}
                <span className="absolute -bottom-1.5 -right-1.5 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-background bg-card px-1.5 font-sans text-xs font-semibold tabular-nums text-forest">
                  {n}/{records.length}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 border-t border-forest/15 pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-display text-xl font-semibold text-forest">Wat mag {person.name} inzien?</p>
          <p className="text-sm text-muted-foreground">Voorbeeld · kies een persoon en probeer het uit</p>
        </div>
        <ul className="mt-3 divide-y divide-forest/10">
          {records.map((r) => {
            const key = `${r}-${person.id}`;
            const id = `toegang-${key}`.replace(/[^a-zA-Z0-9-]/g, "-");
            const on = access[key] === true;
            return (
              <li key={key}>
                <label htmlFor={id} className="grid min-h-16 cursor-pointer grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 py-2">
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">{r}</span>
                    <span className={cn("flex items-center gap-1.5 text-sm", on ? "text-forest" : "text-muted-foreground")}>
                      {on ? <Eye aria-hidden="true" className="size-3.5" /> : <EyeOff aria-hidden="true" className="size-3.5" />}
                      {on ? "Mag inzien" : "Geen toegang"}
                    </span>
                  </span>
                  <span className="flex -space-x-1.5" aria-hidden="true">
                    {people.map((p) => (
                      <span
                        key={p.id}
                        className={cn(
                          "flex size-7 items-center justify-center rounded-full border-2 border-background text-[0.7rem] font-bold transition-opacity duration-300",
                          access[`${r}-${p.id}`] === true ? p.tone : "border-dashed border-forest/30 bg-background text-forest/60",
                        )}
                      >
                        {p.name.charAt(0)}
                      </span>
                    ))}
                  </span>
                  <Switch
                    id={id}
                    checked={on}
                    onCheckedChange={(v) => change(r, v)}
                    aria-label={`${person.name} mag ${r} inzien`}
                  />
                </label>
              </li>
            );
          })}
        </ul>
        <p role="status" className="mt-4 min-h-6 text-sm font-semibold text-forest">
          {feedback ? feedback.text : null}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Verzonnen namen en gegevens. In je eigen kluis kies jij per gegeven wie het mag inzien, en
          pas je dat aan wanneer je wilt.
        </p>
      </div>
    </div>
  );
}
