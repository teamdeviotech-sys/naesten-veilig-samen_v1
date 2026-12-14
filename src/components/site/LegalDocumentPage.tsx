import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import type { LegalPageContent } from "@/content/legal-pages";

export function LegalDocumentPage({ page }: { page: LegalPageContent }) {
  return (
    <>
      <PageHeader
        crumbs={[{ label: page.crumbLabel }]}
        eyebrow="Juridisch"
        title={page.title}
        intro={page.description}
      />
      <article className="container-site pb-24">
        <div className="mx-auto max-w-3xl border-t border-forest/20 pt-10">
          {page.sections.map((section) => (
            <Reveal key={section.heading}>
              <section className="mt-10 first:mt-0">
                <h2 className="text-xl font-semibold text-forest">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-foreground/90">
                    {p}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
          <p className="mt-12 border-l-2 border-gold-deep pl-5 text-sm text-muted-foreground">
            Deze teksten beschrijven hoe deze website werkt. Voor contractuele voorwaarden van je
            abonnement gelden de documenten bij registratie. Laat teksten door Naesten reviewen vóór
            go-live.
          </p>
        </div>
      </article>
    </>
  );
}