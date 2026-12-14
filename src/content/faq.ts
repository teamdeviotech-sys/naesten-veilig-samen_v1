import { formatEuro, monthlyEquivalent, siteConfig } from "@/config/site";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  /** true: the answer is deliberately cautious and still needs confirmation from Naesten. */
  needsReview?: boolean;
};

const price = formatEuro(siteConfig.pricing.yearly);
const perMonth = formatEuro(monthlyEquivalent(siteConfig.pricing.yearly));

export const faqItems: FaqItem[] = [
  {
    id: "wat-is-een-digitale-kluis",
    question: "Wat is een digitale kluis?",
    answer:
      "Een digitale kluis is een online plek waar je vastlegt aan welke diensten je administratief verbonden bent. Denk aan verzekeringen, bankrekeningen, je woning, abonnementen en social media. Je kunt er ook documenten in kwijt, zoals notities en foto's. Zo staat alles wat belangrijk is overzichtelijk bij elkaar.",
  },
  {
    id: "voor-wie",
    question: "Voor wie is Naesten bedoeld?",
    answer:
      "Voor iedereen die zijn of haar administratie overzichtelijk wil regelen: of je nu alleen woont, een gezin hebt of als zzp'er werkt. Naesten is ook prettig voor mensen die minder bekend zijn met de Nederlandse administratie. Organisaties kunnen Naesten aanbieden aan hun medewerkers.",
  },
  {
    id: "welke-gegevens",
    question: "Welke gegevens kan ik toevoegen?",
    answer:
      "Je kunt alle diensten toevoegen waar je bij bent aangesloten. Je geeft een dienst een naam, bijvoorbeeld die van je verzekeraar, en kiest een categorie: betaal- en spaarrekeningen, bestaande leningen, belasting, uitkeringen en toeslagen, automatische overschrijvingen, contracten, abonnementen en lidmaatschappen, social media en andere internetaccounts, donorregistratie of overig.",
  },
  {
    id: "wie-kan-bekijken",
    question: "Wie kan mijn gegevens bekijken?",
    answer:
      "Dat bepaal je zelf. Bij elk gegeven in je kluis zie je wie er toegang toe heeft. Je vinkt eenvoudig aan of uit welke vertrouwenspersoon het mag inzien.",
  },
  {
    id: "vertrouwenspersonen",
    question: "Hoe werken vertrouwenspersonen?",
    answer:
      "Je wijst één of twee mensen aan die je vertrouwt. Zij maken een eigen Naesten-account aan; dat is voor ieders veiligheid en kost hen niets. Per gegeven kies jij wat zij mogen inzien. Wil je precies weten hoe en wanneer een vertrouwenspersoon toegang krijgt? Neem dan gerust contact met ons op.",
    needsReview: true,
  },
  {
    id: "bescherming",
    question: "Hoe worden mijn gegevens beschermd?",
    answer:
      "Je privacy is onze zorg. We gebruiken je gegevens nooit voor marketingdoeleinden en houden de beveiliging nauwlettend in de gaten. Wil je iets extra afschermen, dan kun je het bij het toevoegen of wijzigen van een gegeven versleuteld opslaan onder 'Veilige waarde'. Meer lees je in onze privacyverklaring.",
    needsReview: true,
  },
  {
    id: "wijzigen",
    question: "Kan ik mijn gegevens wijzigen?",
    answer:
      "Ja. Je kunt gegevens in je kluis op elk moment toevoegen of aanpassen. Je wachtwoord wijzig je via je profiel.",
  },
  {
    id: "kosten",
    question: "Wat kost Naesten?",
    answer: `Een Naesten-abonnement kost ${price} per jaar. Omgerekend is dat ongeveer ${perMonth} per maand. Voor dat bedrag bewaar je je administratie in je kluis en wijs je je vertrouwenspersonen aan.`,
  },
  {
    id: "gratis-toegang",
    question: "Kunnen mijn naasten gratis toegang krijgen?",
    answer:
      "Ja. Wie alleen toegang wil tot de gegevens van een naaste, betaalt niets. Je vertrouwenspersoon heeft wel een eigen account nodig.",
  },
  {
    id: "account-verwijderen",
    question: "Kan ik mijn account verwijderen?",
    answer:
      "Ja, dat doe je zelf via je profiel. Let op: dit kan niet ongedaan worden gemaakt. Je verliest dan alle informatie die je in je account hebt opgeslagen.",
  },
  {
    id: "testament",
    question: "Is Naesten hetzelfde als een testament?",
    answer:
      "Nee. Naesten is een hulpmiddel om je administratie te ordenen en te delen met mensen die je vertrouwt. Het vervangt geen rechtsgeldig testament of volmacht. Daarvoor ga je naar een notaris.",
  },
  {
    id: "abonnement-beeindigen",
    question: "Wat gebeurt er als ik mijn abonnement beëindig?",
    answer:
      "Je kunt je account zelf verwijderen via je profiel; je opgeslagen informatie wordt dan definitief verwijderd. Heb je een vraag over het stopzetten van je abonnement? Neem contact met ons op, dan helpen we je verder.",
    needsReview: true,
  },
];
