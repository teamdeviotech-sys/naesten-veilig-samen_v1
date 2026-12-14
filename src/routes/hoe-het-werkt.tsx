import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe, PlayCircle, RefreshCw } from "lucide-react";

import desk from "@/assets/desk.webp.asset.json";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Steps } from "@/components/home/Steps";
import { TrustedPeople } from "@/components/home/TrustedPeople";
import { RegisterButton } from "@/components/site/Actions";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/hoe-het-werkt")({
  head: () =>
    seo({
      title: "Hoe het werkt | Je digitale kluis in drie stappen | Naesten",
      description:
        "Zo werkt Naesten: maak je digitale kluis aan, voeg toe wat belangrijk is en wijs je vertrouwenspersonen aan. In drie eenvoudige stappen geregeld.",
      path: "/hoe-het-werkt",
      crumbs: [{ label: "Hoe het werkt", path: "/hoe-het-werkt" }],
    }),
  component: Page,
});

const extras = [
  {
    icon: Globe,
    title: "Geen installatie nodig",
    text: "Naesten werkt in je browser. Je logt in op elk apparaat met een internetverbinding, waar je ook bent.",
  },
  {
    icon: RefreshCw,
    title: "Altijd aan te passen",
    text: "Verandert er iets? Je voegt gegevens toe of past ze aan wanneer het jou uitkomt.",
  },
  {
    icon: PlayCircle,
    title: "Liever kijken dan lezen?",
    text: "In onze uitlegvideo's zie je stap voor stap hoe het werkt, ook in het Arabisch en Turks.",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        tone="sage"
        crumbs={[{ label: "Hoe het werkt" }]}
        eyebrow="Hoe het werkt"
        title={
          <>
            In drie eenvoudige stappen <span className="serif-accent text-gold-deep">geregeld.</span>
          </>
        }
        intro="Je hebt geen voorkennis nodig. Begin met wat je weet, en vul je kluis aan in je eigen tempo."
        aside={
          <div className="mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-b-[2rem] rounded-t-[14rem] bg-card">
            <img
              src={desk.url}
              alt="Man zit ontspannen aan een opgeruimd bureau bij het raam en werkt op zijn laptop"
              width={1100}
              height={1375}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
        }
      >
        <RegisterButton location="hoe-het-werkt-header" />
      </PageHeader>

      <section className="section-y">
        <div className="container-site">
          <Steps />
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Toegang delen"
              title="Jij houdt de regie over wie wat ziet."
              intro="Bij elk gegeven in je kluis zie je wie er toegang toe heeft. Met een vinkje geef je een vertrouwenspersoon toegang, of trek je die weer in."
            />
            <Link
              to="/vertrouwenspersonen"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
            >
              Alles over vertrouwenspersonen <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <Reveal delay={0.1}>
            <TrustedPeople />
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="Goed om te weten" title="Eenvoudig, waar je ook bent." />
          <ul className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {extras.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.1} className="h-full border-t border-forest/25 pt-7">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-forest-soft" />
                  <h3 className="mt-6 text-2xl font-semibold text-forest">{title}</h3>
                  <p className="mt-3 text-lg text-muted-foreground">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              to="/uitleg"
              className="inline-flex items-center gap-2 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
            >
              Bekijk de uitlegvideo's <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
