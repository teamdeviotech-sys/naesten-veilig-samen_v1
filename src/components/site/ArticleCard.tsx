import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { articleImage } from "@/content/article-images";
import type { Article } from "@/content/articles";
import { cn } from "@/lib/utils";

/** Magazine-style article teaser: photograph, topic, headline and reading time. No card chrome. */
export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const image = articleImage(article.slug);
  return (
    <Link
      to="/kennisbank/$slug"
      params={{ slug: article.slug }}
      className={cn("group grid h-full min-w-0 content-start gap-6", featured && "lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14")}
    >
      <div className="overflow-hidden rounded-md bg-sage">
        <img
          src={image.url}
          alt={image.alt}
          width={1200}
          height={900}
          {...(featured ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className={cn(
            "w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
            featured ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[3/2]",
          )}
        />
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-x-3 text-sm">
          <span className="eyebrow text-gold-deep">{article.category}</span>
          <span aria-hidden="true" className="h-px w-6 bg-forest/30" />
          <span className="text-muted-foreground">{article.readingMinutes} min lezen</span>
        </p>
        <h3
          className={cn(
            "mt-4 text-forest decoration-gold-deep decoration-1 underline-offset-[6px] group-hover:underline",
            featured
              ? "font-serif text-[2.4rem] font-normal leading-[1.02] tracking-[-0.01em] sm:text-6xl"
              : "article-title text-[1.25rem] font-semibold leading-snug min-[768px]:text-[1.35rem]",
          )}
        >
          {article.title}
        </h3>
        <p className={cn("mt-3 text-muted-foreground", featured ? "max-w-md text-lg" : "text-[0.95rem]")}>
          {article.description}
        </p>
        {featured ? (
          <p className="mt-6 inline-flex items-center gap-2 font-semibold text-forest">
            Lees het artikel <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </p>
        ) : null}
      </div>
    </Link>
  );
}
