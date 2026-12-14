import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";

import { ArticleCard } from "@/components/site/ArticleCard";
import { InlineCta } from "@/components/site/InlineCta";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { siteConfig } from "@/config/site";
import { articleImage } from "@/content/article-images";
import { articles, getArticle } from "@/content/articles";
import { abs, seo } from "@/lib/seo";

export const Route = createFileRoute("/kennisbank/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article;
    if (!article) {
      return { meta: [{ title: "Artikel niet gevonden | Naesten" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/kennisbank/${article.slug}`;
    const image = articleImage(article.slug);
    const published = article.published ?? article.updated;
    return seo({
      title: article.seoTitle ?? `${article.title} | Naesten`,
      description: article.description,
      path,
      type: "article",
      ogImage: image.url,
      crumbs: [
        { label: "Kennis & inspiratie", path: "/kennisbank" },
        { label: article.title, path },
      ],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          inLanguage: "nl-NL",
          datePublished: published,
          dateModified: article.updated,
          image: abs(image.url),
          author: { "@type": "Person", name: "Naesten redactie" },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            logo: { "@type": "ImageObject", url: `${siteConfig.canonicalOrigin}/images/og/naesten-logo-512.png` },
          },
          mainEntityOfPage: abs(path),
        },
      ],
    });
  },
  component: Page,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return (
    <div className="container-site py-32 text-center">
      <h1 className="display-md text-forest">Dit artikel bestaat niet (meer)</h1>
      <p className="mt-4 text-muted-foreground">Misschien vind je wat je zoekt in onze kennisbank.</p>
      <Link to="/kennisbank" className="mt-8 inline-block font-semibold text-forest underline underline-offset-4">
        Naar Kennis &amp; inspiratie
      </Link>
    </div>
  );
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-site py-32 text-center">
      <h1 className="display-md text-forest">Dit artikel kon niet worden geladen</h1>
      <Link to="/kennisbank" className="mt-8 inline-block font-semibold text-forest underline underline-offset-4">
        Naar Kennis &amp; inspiratie
      </Link>
    </div>
  );
}

function Page() {
  const { article } = Route.useLoaderData();
  const related = [
    ...articles.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...articles.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 3);
  const updated = new Date(`${article.updated}T12:00:00Z`).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const image = articleImage(article.slug);

  return (
    <>
      <article>
        <header className="container-site pt-8 lg:pt-10">
          <Breadcrumbs crumbs={[{ label: "Kennis & inspiratie", to: "/kennisbank" }, { label: article.title }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <p className="eyebrow text-gold-deep">{article.category}</p>
              <h1 className="article-title mt-4 font-serif text-[2rem] font-normal leading-[1.05] tracking-[-0.015em] text-forest min-[360px]:text-[2.35rem] sm:text-6xl lg:text-7xl">
                {article.title}
              </h1>
            </div>
            <p className="border-t border-forest/20 pt-4 text-sm text-forest/75 lg:justify-self-end">
              {article.readingMinutes} min lezen
              <br />
              Bijgewerkt op <time dateTime={article.updated}>{updated}</time>
            </p>
          </div>
          <img
            src={image.url}
            alt={image.alt}
            width={1200}
            height={900}
            fetchPriority="high"
            className="mt-10 aspect-[4/3] w-full rounded-md object-cover sm:aspect-[21/9]"
          />
        </header>

        <div className="container-site grid gap-12 py-16 lg:grid-cols-[14rem_minmax(0,42rem)] lg:gap-20 lg:py-20">
          <nav aria-label="In dit artikel" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="eyebrow text-gold-deep">In dit artikel</p>
            <ol className="mt-4 space-y-1 border-l border-forest/15">
              {article.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#deel-${i + 1}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.95rem] text-muted-foreground hover:border-gold-deep hover:text-forest">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div>
            <p className="font-serif text-2xl leading-snug text-forest sm:text-[1.9rem]">{article.intro}</p>
            {article.sections.map((s, i) => (
              <section key={s.heading} id={`deel-${i + 1}`} className="mt-14">
                <h2 className="display-md text-forest">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-foreground/90">
                    {p}
                  </p>
                ))}
                {s.list ? (
                  <ul className="mt-6 border-y border-forest/15 divide-y divide-forest/10">
                    {s.list.map((item) => (
                      <li key={item} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 py-3.5 text-lg">
                        <span aria-hidden="true" className="mt-1.5 size-4 rounded-sm border-2 border-forest/40" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {i === 0 ? (
                  <div className="mt-12">
                    <InlineCta
                      location="artikel"
                      title="Alles op één veilige plek"
                      text="Leg vast wat belangrijk is en bepaal zelf wie het mag inzien."
                    />
                  </div>
                ) : null}
              </section>
            ))}
            {article.legalNote ? (
              <p className="mt-12 border-l-2 border-gold-deep pl-5 text-[0.95rem] text-forest/90">
                Dit artikel bevat algemene informatie en is geen juridisch of financieel advies. Voor je
                persoonlijke situatie kun je terecht bij een notaris of een andere deskundige.
              </p>
            ) : null}
          </div>
        </div>
      </article>

      <section className="section-y bg-sand">
        <div className="container-site">
          <h2 className="display-md text-forest">Lees ook</h2>
          <ul className="mt-10 grid min-w-0 gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug} className="min-w-0">
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
