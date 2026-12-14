import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; to?: "/kennisbank" };

export function Breadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Kruimelpad" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <li>
          <Link to="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-forest hover:underline">
            Home
          </Link>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden="true" className="size-3.5" />
            {c.to && i < crumbs.length - 1 ? (
              <Link to={c.to} className="inline-flex min-h-6 items-center underline-offset-4 hover:text-forest hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-forest">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeaderProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  intro: string;
  /** Optional visual on the right; each page supplies its own composition. */
  aside?: ReactNode;
  tone?: "ivory" | "sage" | "forest";
  children?: ReactNode;
};

export function PageHeader({ crumbs, eyebrow, title, intro, aside, tone = "ivory", children }: PageHeaderProps) {
  const dark = tone === "forest";
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        tone === "sage" && "bg-sage",
        tone === "forest" && "bg-forest text-ivory",
      )}
    >
      <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-10">
        <Breadcrumbs
          crumbs={crumbs}
          className={cn(dark && "[&_a]:text-ivory/70 [&_li]:text-ivory/70 [&_span]:text-gold")}
        />
        <div className={cn("mt-10 grid items-center gap-12", aside ? "lg:grid-cols-[1.1fr_0.9fr]" : "max-w-4xl")}>
          <Reveal>
            <p className={cn("eyebrow flex items-center gap-4", dark ? "text-gold" : "text-gold-deep")}>
              <span aria-hidden="true" className={cn("h-px w-10", dark ? "bg-gold/70" : "bg-gold-deep/60")} />
              {eyebrow}
            </p>
            <h1
              className={cn(
                "display-lg mt-6 text-[clamp(2.9rem,6.2vw,5.4rem)] leading-[0.98]",
                dark ? "text-ivory" : "text-forest",
              )}
            >
              {title}
            </h1>
            <p className={cn("mt-7 max-w-xl text-lg sm:text-[1.15rem]", dark ? "text-ivory/85" : "text-muted-foreground")}>
              {intro}
            </p>
            {children ? <div className="mt-8">{children}</div> : null}
          </Reveal>
          {aside ? <Reveal delay={0.15}>{aside}</Reveal> : null}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className={cn("eyebrow", dark ? "text-gold" : "text-gold-deep")}>{eyebrow}</p> : null}
      <h2 className={cn("display-lg mt-3", dark ? "text-ivory" : "text-forest")}>{title}</h2>
      {intro ? (
        <p className={cn("mt-5 text-lg", dark ? "text-ivory/80" : "text-muted-foreground")}>{intro}</p>
      ) : null}
    </Reveal>
  );
}
