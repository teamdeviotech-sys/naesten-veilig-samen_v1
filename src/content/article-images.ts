import desk from "@/assets/desk.webp.asset.json";
import hands from "@/assets/hands.webp.asset.json";
import hero2 from "@/assets/hero2.webp.asset.json";
import gezin from "@/assets/life-gezin.webp.asset.json";
import ouders from "@/assets/life-ouders.webp.asset.json";
import pensioen from "@/assets/life-pensioen.webp.asset.json";
import samenwonen from "@/assets/life-samenwonen.webp.asset.json";
import scattered from "@/assets/scattered.webp.asset.json";
import story from "@/assets/story.webp.asset.json";

export type ArticleImage = { url: string; alt: string };

const fallback: ArticleImage = {
  url: desk.url,
  alt: "Man zit ontspannen aan een opgeruimd bureau bij het raam en werkt op zijn laptop",
};

// Editorial photo per knowledge-base article, keyed by slug.
const images: Record<string, ArticleImage> = {
  "wat-is-een-digitale-nalatenschap": fallback,
  "welke-documenten-moet-je-bewaren": {
    url: scattered.url,
    alt: "Losse papieren, enveloppen, een ordner en sleutels verspreid over een houten tafel",
  },
  "hoe-organiseer-je-jouw-administratie": {
    url: hero2.url,
    alt: "Moeder en volwassen dochter zitten lachend aan de keukentafel en kijken samen op een laptop",
  },
  "wat-moeten-nabestaanden-regelen": {
    url: hands.url,
    alt: "Handen van een oudere vrouw en een jongere volwassene rusten op elkaar naast oude familiefoto's en een kop thee",
  },
  "wat-is-een-vertrouwenspersoon": {
    url: ouders.url,
    alt: "Dochter en haar vader kijken samen aan de keukentafel op een tablet",
  },
  "digitale-kluis-of-wachtwoordmanager": {
    url: samenwonen.url,
    alt: "Jong stel pakt lachend verhuisdozen uit in hun nieuwe woning",
  },
  "gezin-voorbereiden-op-onverwachte-situaties": {
    url: gezin.url,
    alt: "Jonge ouders spelen met hun peuter op het kleed in de woonkamer",
  },
  "checklist-persoonlijke-administratie": {
    url: story.url,
    alt: "Stapel oude papieren mappen, een fotolijst en een vaas met droogbloemen op een houten tafel bij het raam",
  },
  "verschil-digitale-kluis-en-testament": {
    url: pensioen.url,
    alt: "Stel van in de zestig fietst samen over een dijk langs het water",
  },
};

export const articleImage = (slug: string): ArticleImage => images[slug] ?? fallback;
