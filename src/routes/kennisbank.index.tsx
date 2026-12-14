import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { ClosingCta } from "@/components/home/ClosingCta";
import { ArticleCard } from "@/components/site/ArticleCard";
import { InlineCta } from "@/components/site/InlineCta";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { articles } from "@/content/articles";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const topics = [...new Set(articles.map((a) => a.category))];

type KennisbankSearch = { q?: string; onderwerp?: string };

export const Route = createFileRoute("/kennisbank/")({
  validateSearch: (search: Record<string, unknown>): KennisbankSearch => {
    const result: KennisbankSearch = {};
    const q = search["q"];
    if (typeof q === "string" && q.trim() !== "") result.q = q.slice(0, 80);
    const topic = search["onderwerp"];
    if (typeof topic === "string" && topics.some((t) => t === topic)) result.onderwerp = topic;
    return result;
  },
  head: () =>
    seo({
      title: "Kennisbank | Digitale nalatenschap en tips | Naesten",
      description:
        "Praktische artikelen over digitale nalatenschap, persoonlijke administratie organiseren, belangrijke documenten bewaren en vertrouwenspersonen aanwijzen.",
      path: "/kennisbank",
      crumbs: [{ label: "Kennis & inspiratie", path: "/kennisbank" }],
    }),
  component: Page,
});

function Page() {
  const { q, onderwerp } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q ?? "");

  const update = (nextText: string, nextTopic: string | undefined) => {
    const search: KennisbankSearch = {};
    if (nextText.trim() !== "") search.q = nextText;
    if (nextTopic) search.onderwerp = nextTopic;
    void navigate({ to: ".", search, replace: true, resetScroll: false });
  };

  const needle = text.trim().toLowerCase();
  const filtering = needle !== "" || onderwerp !== undefined;
  const results = articles.filter(
    (a) =>
      (onderwerp === undefined || a.category === onderwerp) &&
      (needle === "" || `${a.title} ${a.description} ${a.category}`.toLowerCase().includes(needle)),
  );
  const featured = filtering ? undefined : results[0];
  const rest = featured ? results.slice(1) : results;

  const chip = (active: boolean) =>
    cn(
      "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.95rem] font-medium transition-colors",
      active ? "border-forest bg-forest text-ivory" : "border-forest/20 text-forest hover:bg-sage",
    );

  return (
    <>
      <section className="container-site pb-10 pt-8 lg:pt-10">
        <Breadcrumbs crumbs={[{ label: "Kennis & inspiratie" }]} />
        <Reveal className="mt-10 grid gap-8 border-b border-forest/20 pb-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold-deep">Kennisbank</p>
            <h1 className="statement mt-4 text-forest">
              Kennis &amp; <span className="italic text-gold-deep">inspiratie</span>
            </h1>
          </div>
          <p className="max-w-md text-lg text-muted-foreground lg:justify-self-end">
            Heldere uitleg en praktische tips om je administratie op orde te brengen, voor jezelf en
            voor de mensen om je heen.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Onderwerpen" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={onderwerp === undefined} onClick={() => update(text, undefined)} className={chip(onderwerp === undefined)}>
              Alles
            </button>
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={onderwerp === t} onClick={() => update(text, t)} className={chip(onderwerp === t)}>
                {t}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Zoek in de kennisbank</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-forest/60" />
            <input
              type="search"
              value={text}
              maxLength={80}
              placeholder="Zoek een onderwerp"
              onChange={(e) => {
                setText(e.target.value);
                update(e.target.value, onderwerp);
              }}
              className="h-12 w-full rounded-full border border-forest/20 bg-card pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground"
            />
          </label>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <p role="status" className="sr-only">
            {results.length} {results.length === 1 ? "artikel" : "artikelen"} gevonden
          </p>
          {featured ? (
            <Reveal className="pb-14 pt-4">
              <ArticleCard article={featured} featured />
            </Reveal>
          ) : null}
          {results.length === 0 ? (
            <div className="border-y border-forest/15 py-16 text-center">
              <p className="font-serif text-3xl text-forest">Geen artikelen gevonden</p>
              <p className="mt-3 text-muted-foreground">Probeer een ander woord of kies een ander onderwerp.</p>
              <button
                type="button"
                onClick={() => {
                  setText("");
                  update("", undefined);
                }}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center font-semibold text-forest underline underline-offset-4"
              >
                Toon alle artikelen
              </button>
            </div>
          ) : (
            <ul className={cn("grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3", featured && "border-t border-forest/15 pt-14")}>
              {rest.map((a, i) => (
                <li key={a.slug}>
                  <Reveal delay={(i % 3) * 0.06} className="h-full">
                    <ArticleCard article={a} />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-20">
            <InlineCta
              location="kennisbank"
              title="Van lezen naar regelen"
              text="Zet vandaag de eerste stap en breng alles samen in je eigen digitale kluis."
            />
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
