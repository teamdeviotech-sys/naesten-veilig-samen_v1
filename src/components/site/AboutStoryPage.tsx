import story from "@/assets/story.webp.asset.json";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { siteConfig } from "@/config/site";

// The founder's story, quoted from the existing Naesten website. Do not edit, shorten or extend
// without the founder's approval.
const storyParagraphs = [
  "In 2007 overleed mijn moeder plotseling, wat als een enorme schok kwam voor ons. Daarbovenop had mijn moeder een hoop administratie nagelaten, alles bewaard op papier. Ze kende nauwelijks Nederlands en wist weinig van de Nederlandse regelgeving. Bovendien had ze niemand aangewezen om de administratieafhandeling te doen. Ik nam die taak op me en dook in de papieren om alles uit te zoeken. Wat moest geregeld worden? Waar was ze bij aangesloten? Hoe moest het worden opgezegd? Het uitzoekwerk was overweldigend. En ik miste mijn moeder.",
  "Vier jaar later verloor ik mijn vader. Hetzelfde verhaal: mijn vader kende nauwelijks Nederlands, bewaarde alles op papier en had niemand aangewezen voor de administratieafhandeling. Het verdriet, het gemis. Er was één verschil: toen mijn vader overleed, was hij op vakantie in Marokko. Dit bemoeilijkte het proces nog eens extra.",
  "Uiteindelijk kreeg ik het voor elkaar alle diensten op te zeggen, maar het had nog een lange nasleep. Tot op de dag van vandaag ontvang ik overzichten van mijn vaders pensioen, terwijl hij allang is overleden.",
  "Zes jaar na mijn vaders dood kwam mijn broer om bij een brand in zijn huis. Inmiddels had ik zo veel ervaring met zaken regelen bij een overlijden dat ik dat ook voor mijn broer heb gedaan. Een bijkomende uitdaging was dat er door de brand geen papieren administratie meer was. Dat kon er ook nog wel bij. Leuk zal het nooit worden, maar het moet nu eenmaal gebeuren.",
  "Toch kan het anders, beter, vond ik. Sinds het overlijden van mijn moeder speelde ik al met het idee van een ‘administratieboekje in de cloud’, waarin mensen hun belangrijkste gegevens en administratieve zaken konden zetten. Gegevens van verzekeringen, rekeningen, huisvesting, abonnementen en social media die ze konden delen met hun naasten, mocht hun iets overkomen.",
  "Een veilig online administratiesysteem waarin mensen hun naasten toestemming kunnen geven in te loggen in hun administratie. En eenvoudig de administratie kunnen afwikkelen. Een manier om het proces draaglijker en eenvoudiger te maken, voor iedereen. Zodat mensen de tijd, de rust en de ruimte krijgen om het verlies te verwerken. Ik verzamelde een team van professionals om me heen om het concept uit te voeren en ik gaf het een naam.",
  "Ik hoop dat ik veel mensen kan helpen met Naesten.",
];

const pullQuotes: Record<number, string> = {
  0: "Het uitzoekwerk was overweldigend. En ik miste mijn moeder.",
  4: "Toch kan het anders, beter, vond ik.",
};

export function AboutStoryPage() {
  return (
    <>
      <section className="container-site pb-14 pt-8 lg:pb-20 lg:pt-10">
        <Breadcrumbs crumbs={[{ label: "Over Naesten" }]} />
        <Reveal className="mt-10 flex items-center justify-between gap-6 border-b border-forest/20 pb-5">
          <p className="eyebrow text-gold-deep">Over Naesten</p>
          <p className="eyebrow text-forest/75">Ontstaan uit een persoonlijke ervaring</p>
        </Reveal>
        <Reveal>
          <h1 className="statement mt-10 max-w-5xl text-forest lg:mt-14">
            Zaken geregeld, <span className="italic text-gold-deep">ruimte voor herinnering.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            Naesten is bedacht om families meer tijd, duidelijkheid en ruimte te geven op momenten dat het zwaar is.
            Dit is het verhaal van de oprichter, in eigen woorden.
          </p>
        </Reveal>
      </section>

      <section id="ons-verhaal" className="pb-24 lg:pb-32">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <img
                src={story.url}
                alt="Stapel oude papieren mappen, een fotolijst en een vaas met droogbloemen op een houten tafel bij het raam"
                width={1152}
                height={1440}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-md bg-sand object-cover"
              />
              <p className="mt-4 text-sm text-muted-foreground">{siteConfig.tagline}</p>
            </Reveal>
          </div>

          <article>
            <h2 className="eyebrow text-gold-deep">Ons verhaal</h2>
            <div className="mt-6 space-y-6 text-lg leading-relaxed text-foreground/90">
              {storyParagraphs.map((p, i) => {
                const quote = pullQuotes[i];
                return (
                  <Reveal key={i} y={14}>
                    <p
                      className={
                        i === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-forest"
                          : undefined
                      }
                    >
                      {p}
                    </p>
                    {quote ? (
                      <p
                        aria-hidden="true"
                        className="my-10 border-l border-gold-deep pl-6 font-serif text-[2rem] leading-[1.1] text-forest sm:text-[2.6rem]"
                      >
                        “{quote}”
                      </p>
                    ) : null}
                  </Reveal>
                );
              })}
            </div>
            <p className="mt-10 border-t border-forest/20 pt-6 text-sm font-semibold uppercase tracking-[0.14em] text-forest/80">
              De oprichter van Naesten
            </p>
          </article>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}