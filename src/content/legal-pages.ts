export type LegalPageContent = {
  slug: string;
  title: string;
  description: string;
  crumbLabel: string;
  /** Review with Naesten before go-live; aligns with the public cookie banner and site behaviour. */
  sections: { heading: string; paragraphs: string[] }[];
};

export const legalPages: LegalPageContent[] = [
  {
    slug: "privacyverklaring",
    title: "Privacyverklaring",
    description:
      "Hoe Naesten omgaat met persoonsgegevens op deze website en in het Naesten-platform. Algemene informatie, geen juridisch advies.",
    crumbLabel: "Privacyverklaring",
    sections: [
      {
        heading: "Deze website",
        paragraphs: [
          "Op deze marketingwebsite verzamelen we geen accountgegevens van een digitale kluis. Het contactformulier, de gereedheidscheck en de demo slaan antwoorden niet op op onze servers. Alleen je cookiekeuze kan lokaal in je browser worden bewaard.",
          "Als je ons een bericht stuurt via het contactformulier, gebruiken we je gegevens alleen om te reageren. We gebruiken ze niet voor ongevraagde marketing.",
        ],
      },
      {
        heading: "Het Naesten-platform",
        paragraphs: [
          "Registratie, login en je kluis vinden plaats op de aparte Naesten-diensten (bijvoorbeeld registratie en beheeromgeving). Daar gelden de privacyvoorwaarden die je bij aanmelding accepteert.",
          "Vragen over gegevens in je kluis behandel je via de kanalen in je account of via contact@naesten.nl.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We plaatsen noodzakelijke cookies voor het functioneren van de site. Statistische cookies alleen met jouw toestemming. Zie ook de cookieverklaring.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Vragen over privacy? Mail naar contact@naesten.nl."],
      },
    ],
  },
  {
    slug: "cookieverklaring",
    title: "Cookieverklaring",
    description: "Welke cookies deze Naesten-website gebruikt en hoe je je keuze beheert.",
    crumbLabel: "Cookieverklaring",
    sections: [
      {
        heading: "Wat zijn cookies?",
        paragraphs: [
          "Cookies zijn kleine bestanden die een website op je apparaat kan plaatsen. Sommige zijn nodig om de site te laten werken; andere helpen ons begrijpen hoe de site wordt gebruikt.",
        ],
      },
      {
        heading: "Noodzakelijke cookies",
        paragraphs: [
          "Deze cookies zijn nodig voor basisfuncties, zoals je cookievoorkeur onthouden. Ze worden zonder aparte toestemming geplaatst.",
        ],
      },
      {
        heading: "Statistieken",
        paragraphs: [
          "Alleen als je in de cookiebanner toestemming geeft, mogen we geanonimiseerde gebruiksstatistieken verzamelen om de website te verbeteren. Zonder toestemming vinden er geen analytische metingen plaats.",
        ],
      },
      {
        heading: "Je keuze wijzigen",
        paragraphs: [
          "Je kunt je browser zo instellen dat cookies worden geweigerd of verwijderd. Sommige onderdelen van de site werken dan mogelijk minder goed.",
        ],
      },
    ],
  },
  {
    slug: "algemene-voorwaarden",
    title: "Algemene voorwaarden",
    description: "Algemene voorwaarden voor het gebruik van deze website en verwijzing naar het Naesten-abonnement.",
    crumbLabel: "Algemene voorwaarden",
    sections: [
      {
        heading: "Deze website",
        paragraphs: [
          "Deze site informeert over Naesten en verwijst naar registratie en inloggen op de aparte platformomgeving. De inhoud is bedoeld als algemene informatie en vormt geen juridisch of financieel advies.",
        ],
      },
      {
        heading: "Abonnement en platform",
        paragraphs: [
          "Prijzen, facturering en gebruik van de digitale kluis worden geregeld in de voorwaarden die gelden bij registratie van je abonnement op het platform.",
        ],
      },
      {
        heading: "Aansprakelijkheid",
        paragraphs: [
          "We doen ons best om informatie actueel te houden, maar kunnen niet garanderen dat alles te allen tijde volledig of foutloos is. Gebruik de site en de demo op eigen initiatief.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Vragen? Neem contact op via contact@naesten.nl."],
      },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}