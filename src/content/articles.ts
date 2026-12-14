// Knowledge base "Kennis & inspiratie". A small, fixed set of articles lives in code; if the
// knowledge base keeps growing, move the articles to a database or CMS and load one at a time.
// Legal topics are general information only, never advice.

export type ArticleSection = { heading: string; paragraphs: string[]; list?: string[] };

export type Article = {
  slug: string;
  title: string;
  /** Optional shorter browser title (30–60 chars with suffix). */
  seoTitle?: string;
  description: string;
  category: "Digitale nalatenschap" | "Administratie" | "Vertrouwenspersonen" | "Checklists";
  readingMinutes: number;
  /** First publication date (ISO); defaults to updated in structured data when omitted. */
  published?: string;
  updated: string;
  intro: string;
  sections: ArticleSection[];
  /** Shows the "geen juridisch advies" note under the article. */
  legalNote?: boolean;
};

export const articles: Article[] = [
  {
    slug: "wat-is-een-digitale-nalatenschap",
    title: "Wat is een digitale nalatenschap?",
    description:
      "Je digitale nalatenschap is alles wat je online achterlaat: accounts, foto's en abonnementen. Lees wat erbij hoort en hoe je het overzichtelijk regelt.",
    category: "Digitale nalatenschap",
    readingMinutes: 4,
    updated: "2026-12-04",
    intro:
      "We regelen steeds meer online. Daardoor laat iedereen een digitaal spoor achter: van e-mail en social media tot streamingdiensten en fotoalbums in de cloud. Samen vormen ze je digitale nalatenschap.",
    sections: [
      {
        heading: "Wat hoort erbij?",
        paragraphs: ["Vaak meer dan je denkt. Een eerste overzicht helpt om er grip op te krijgen."],
        list: [
          "E-mailaccounts en social media",
          "Foto's en documenten in online opslag",
          "Abonnementen op streaming, apps en software",
          "Webwinkels, betaaldiensten en digitale tegoeden",
        ],
      },
      {
        heading: "Waarom is het goed om dit vast te leggen?",
        paragraphs: [
          "Voor je naasten is het vaak onduidelijk welke accounts er zijn en wat jij ermee zou willen. Een overzicht voorkomt zoekwerk en zorgt dat abonnementen niet ongemerkt doorlopen.",
          "Het geeft bovendien rust om zelf te bepalen wat er met je herinneringen gebeurt: wat mag blijven bestaan, wat mag weg en wie krijgt de foto's.",
        ],
      },
      {
        heading: "Zo begin je",
        paragraphs: [
          "Maak een lijst van je belangrijkste accounts en noteer per account je wens. Bewaar dat overzicht op een plek die je naasten kunnen vinden, bijvoorbeeld in een digitale kluis waarin je zelf kiest wie wat mag inzien.",
        ],
      },
    ],
  },
  {
    slug: "welke-documenten-moet-je-bewaren",
    title: "Welke documenten moet je bewaren?",
    description:
      "Een praktisch overzicht van documenten die je het beste bij elkaar bewaart, zodat jij en je naasten ze snel terugvinden.",
    category: "Administratie",
    readingMinutes: 4,
    updated: "2026-12-04",
    intro:
      "Niet elk papiertje hoeft bewaard te blijven. Maar een aantal documenten wil je altijd kunnen terugvinden, zeker op momenten dat het er echt toe doet.",
    sections: [
      {
        heading: "Documenten om bij de hand te houden",
        paragraphs: ["Deze documenten komen vroeg of laat van pas:"],
        list: [
          "Polissen van je verzekeringen",
          "Hypotheek- of huurcontract",
          "Arbeidscontract en pensioenoverzichten",
          "Koopakte, taxatierapport en garantiebewijzen",
          "Overzicht van leningen en lopende contracten",
        ],
      },
      {
        heading: "Papier of digitaal?",
        paragraphs: [
          "Digitaal bewaren maakt terugvinden eenvoudig, en je bent minder kwetsbaar voor verlies door bijvoorbeeld brand of een verhuizing. Sommige originelen, zoals notariële aktes, bewaar je daarnaast ook op papier.",
        ],
      },
      {
        heading: "Houd het eenvoudig",
        paragraphs: [
          "Eén vaste plek en een duidelijke indeling zijn belangrijker dan een perfect systeem. Vertel iemand die je vertrouwt waar die plek is.",
        ],
      },
    ],
  },
  {
    slug: "hoe-organiseer-je-jouw-administratie",
    title: "Hoe organiseer je jouw administratie?",
    description:
      "In vier rustige stappen breng je je persoonlijke administratie op orde, zonder dat het een dagtaak wordt.",
    category: "Administratie",
    readingMinutes: 5,
    updated: "2026-12-04",
    intro:
      "Administratie ordenen hoeft geen groot project te zijn. Wie het in kleine stappen opdeelt, heeft sneller overzicht dan gedacht.",
    sections: [
      {
        heading: "1. Verzamel",
        paragraphs: [
          "Leg alles wat je tegenkomt bij elkaar: post, mappen, e-mails en apps. Je hoeft nog niets te sorteren.",
        ],
      },
      {
        heading: "2. Deel in",
        paragraphs: ["Werk met een paar vaste categorieën. Bijvoorbeeld:"],
        list: ["Verzekeringen", "Bankzaken", "Wonen", "Abonnementen en contracten", "Online accounts"],
      },
      {
        heading: "3. Leg vast",
        paragraphs: [
          "Noteer per dienst bij welke organisatie je bent aangesloten. Dat is vaak al genoeg om later alles te kunnen regelen.",
        ],
      },
      {
        heading: "4. Houd het bij",
        paragraphs: [
          "Plan één of twee keer per jaar een moment om je overzicht na te lopen. Bijvoorbeeld rond de belastingaangifte of bij een verhuizing.",
        ],
      },
    ],
  },
  {
    slug: "wat-moeten-nabestaanden-regelen",
    title: "Wat moeten nabestaanden regelen?",
    description:
      "Na een overlijden komt er veel administratie op nabestaanden af. Een algemeen overzicht van wat er vaak geregeld moet worden.",
    category: "Digitale nalatenschap",
    readingMinutes: 5,
    updated: "2026-12-04",
    intro:
      "Wanneer iemand overlijdt, is er verdriet. En tegelijk moet er van alles geregeld worden. Weten wat er op je af kan komen, maakt het iets overzichtelijker.",
    sections: [
      {
        heading: "Wat er vaak bij komt kijken",
        paragraphs: ["Elke situatie is anders, maar deze onderwerpen komen regelmatig terug:"],
        list: [
          "Verzekeraars, banken en pensioenfondsen informeren",
          "Abonnementen, contracten en lidmaatschappen opzeggen",
          "Zaken rond de woning regelen",
          "Online accounts en social media afhandelen",
        ],
      },
      {
        heading: "Het zoekwerk is vaak het zwaarst",
        paragraphs: [
          "Veel tijd gaat zitten in uitzoeken: waar was iemand bij aangesloten en hoe zeg je het op? Een actueel overzicht scheelt nabestaanden veel werk en geeft meer ruimte voor wat er echt toe doet.",
        ],
      },
      {
        heading: "Vraag hulp waar nodig",
        paragraphs: [
          "Voor erfrecht en de afwikkeling van een nalatenschap kun je terecht bij een notaris. Ook een uitvaartverzorger of je gemeente kan je op weg helpen.",
        ],
      },
    ],
    legalNote: true,
  },
  {
    slug: "wat-is-een-vertrouwenspersoon",
    title: "Wat is een vertrouwenspersoon?",
    description:
      "Een vertrouwenspersoon is iemand die jouw administratie mag inzien wanneer dat nodig is. Lees hoe je iemand kiest en wat je samen bespreekt.",
    category: "Vertrouwenspersonen",
    readingMinutes: 3,
    updated: "2026-12-04",
    intro:
      "Een vertrouwenspersoon is iemand die je aanwijst om jouw gegevens in te kunnen zien. Bij Naesten wijs je één of twee vertrouwenspersonen aan en bepaal je per gegeven wat zij mogen zien.",
    sections: [
      {
        heading: "Wie kies je?",
        paragraphs: [
          "Kies iemand die je vertrouwt en die het aankan om zaken te regelen. Dat kan je partner zijn, een kind, een broer of zus of een goede vriend.",
        ],
      },
      {
        heading: "Bespreek het samen",
        paragraphs: [
          "Vertel je vertrouwenspersoon dat je hem of haar hebt aangewezen en wat je verwacht. Zo'n gesprek geeft vaak aan beide kanten rust.",
        ],
      },
      {
        heading: "Hoe werkt het bij Naesten?",
        paragraphs: [
          "Je vertrouwenspersoon maakt een eigen account aan. Dat account is gratis. Jij houdt de regie: je kunt per gegeven aan- en uitvinken wie toegang heeft.",
          "Een vertrouwenspersoon bij Naesten is niet hetzelfde als een gevolmachtigde of executeur. Wil je dat juridisch vastleggen, dan ga je naar een notaris.",
        ],
      },
    ],
    legalNote: true,
  },
  {
    slug: "digitale-kluis-of-wachtwoordmanager",
    title: "Digitale kluis of wachtwoordmanager?",
    description:
      "Een wachtwoordmanager en een digitale kluis lijken op elkaar, maar hebben een ander doel. Dit is het verschil.",
    category: "Digitale nalatenschap",
    readingMinutes: 3,
    updated: "2026-12-04",
    intro:
      "Beide helpen je om belangrijke informatie te bewaren. Toch zijn ze voor iets anders bedoeld, en ze vullen elkaar goed aan.",
    sections: [
      {
        heading: "Een wachtwoordmanager",
        paragraphs: [
          "Een wachtwoordmanager onthoudt je inloggegevens en vult ze voor je in. Handig voor dagelijks gebruik en vooral bedoeld voor jezelf.",
        ],
      },
      {
        heading: "Een digitale kluis",
        paragraphs: [
          "Een digitale kluis zoals Naesten geeft een overzicht van je administratie: bij welke diensten je bent aangesloten, welke documenten belangrijk zijn en wat je wensen zijn. En je bepaalt wie dat overzicht mag inzien.",
        ],
      },
      {
        heading: "Wat past bij jou?",
        paragraphs: [
          "Wil je vooral veilig en snel inloggen, dan kies je een wachtwoordmanager. Wil je dat je naasten weten wat er geregeld moet worden, dan is een digitale kluis een logische aanvulling.",
        ],
      },
    ],
  },
  {
    slug: "gezin-voorbereiden-op-onverwachte-situaties",
    title: "Hoe bereid je jouw gezin voor op onverwachte situaties?",
    description:
      "Met een paar eenvoudige afspraken weet je gezin wat te doen als er onverwacht iets gebeurt. Praktische tips om het gesprek te beginnen.",
    category: "Vertrouwenspersonen",
    readingMinutes: 4,
    updated: "2026-12-04",
    intro:
      "Niemand denkt er graag aan, maar een beetje voorbereiding maakt een groot verschil. Niet uit angst, wel uit zorg voor elkaar.",
    sections: [
      {
        heading: "Begin met een gesprek",
        paragraphs: [
          "Kies een rustig moment en houd het klein. Bespreek wie wat weet, waar belangrijke papieren liggen en wie er aanspreekpunt is.",
        ],
      },
      {
        heading: "Leg het belangrijkste vast",
        paragraphs: ["Je hoeft niet alles in één keer te doen. Begin met:"],
        list: [
          "Een overzicht van verzekeringen en bankzaken",
          "Belangrijke contactpersonen",
          "Waar documenten te vinden zijn",
          "Persoonlijke wensen",
        ],
      },
      {
        heading: "Houd het levend",
        paragraphs: [
          "Situaties veranderen. Loop je overzicht af en toe samen na, bijvoorbeeld bij een verhuizing, een nieuwe baan of gezinsuitbreiding.",
        ],
      },
    ],
  },
  {
    slug: "checklist-persoonlijke-administratie",
    title: "Checklist voor persoonlijke administratie",
    description:
      "Een overzichtelijke checklist om je persoonlijke administratie compleet te maken, van verzekeringen tot online accounts.",
    category: "Checklists",
    readingMinutes: 3,
    updated: "2026-12-04",
    intro:
      "Met deze checklist loop je in een kwartier na of je de belangrijkste onderdelen van je administratie in beeld hebt.",
    sections: [
      {
        heading: "Geld en verzekeringen",
        paragraphs: [],
        list: [
          "Betaal- en spaarrekeningen",
          "Leningen en automatische overschrijvingen",
          "Zorg-, woon-, auto- en uitvaartverzekering",
          "Pensioen en belastingzaken",
        ],
      },
      {
        heading: "Wonen en contracten",
        paragraphs: [],
        list: [
          "Hypotheek of huurcontract",
          "Energie, water en internet",
          "Abonnementen en lidmaatschappen",
        ],
      },
      {
        heading: "Online en persoonlijk",
        paragraphs: [],
        list: [
          "E-mail, social media en andere accounts",
          "Belangrijke documenten en foto's",
          "Persoonlijke wensen",
          "Eén of twee vertrouwenspersonen",
        ],
      },
    ],
  },
  {
    slug: "verschil-digitale-kluis-en-testament",
    title: "Wat is het verschil tussen een digitale kluis en een testament?",
    seoTitle: "Digitale kluis vs testament | Naesten",
    description:
      "Een digitale kluis en een testament vullen elkaar aan, maar zijn niet hetzelfde. Algemene uitleg over het verschil.",
    category: "Digitale nalatenschap",
    readingMinutes: 3,
    updated: "2026-12-04",
    intro:
      "Een veelgestelde vraag. Het korte antwoord: een digitale kluis geeft overzicht, een testament legt juridisch vast wat er met je nalatenschap gebeurt.",
    sections: [
      {
        heading: "Wat een testament doet",
        paragraphs: [
          "In een testament leg je bij de notaris vast wie je erfgenamen zijn en wat je wensen zijn voor je nalatenschap. Het is een officieel, rechtsgeldig document.",
        ],
      },
      {
        heading: "Wat een digitale kluis doet",
        paragraphs: [
          "Een digitale kluis is een praktisch hulpmiddel. Je legt vast bij welke diensten je bent aangesloten en bewaart documenten en wensen, zodat je vertrouwenspersonen weten waar ze moeten zijn.",
        ],
      },
      {
        heading: "Samen sterker",
        paragraphs: [
          "Naesten vervangt geen testament of volmacht. Wel kan het je naasten helpen om praktische zaken sneller te regelen. Voor juridische vragen ga je naar een notaris.",
        ],
      },
    ],
    legalNote: true,
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
