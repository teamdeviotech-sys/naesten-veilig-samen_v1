import { createFileRoute } from "@tanstack/react-router";

import { ClosingCta } from "@/components/home/ClosingCta";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { VideoEmbed } from "@/components/site/VideoEmbed";
import { siteConfig } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/uitleg")({
  head: () =>
    seo({
      title: "Uitlegvideo digitale kluis | Naesten",
      description:
        "Bekijk in een korte video hoe Naesten werkt. De uitleg is beschikbaar in het Nederlands, Arabisch en Turks.",
      path: "/uitleg",
      crumbs: [{ label: "Uitlegvideo's", path: "/uitleg" }],
      jsonLd: siteConfig.videos.map((v) => ({
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: v.title,
        description: v.description,
        inLanguage: v.languageCode,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        uploadDate: v.uploadDate,
      })),
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        tone="sage"
        crumbs={[{ label: "Uitlegvideo's" }]}
        eyebrow="Uitlegvideo's"
        title="Liever kijken dan lezen?"
        intro="In deze video's zie je hoe Naesten werkt. Kies de taal die jij het prettigst vindt."
      />
      <section className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-start">
            {siteConfig.videos.map((v, i) => (
              <li key={v.id} className={i === 0 ? "lg:row-span-2" : undefined}>
                <Reveal delay={i * 0.1}>
                  <VideoEmbed id={v.id} title={v.title} language={v.language} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
