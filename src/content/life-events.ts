import samenwonen from "@/assets/life-samenwonen.webp.asset.json";
import gezin from "@/assets/life-gezin.webp.asset.json";
import huis from "@/assets/life-huis.webp.asset.json";
import onderneming from "@/assets/life-onderneming.webp.asset.json";
import ouders from "@/assets/life-ouders.webp.asset.json";
import pensioen from "@/assets/life-pensioen.webp.asset.json";

export type LifeEvent = {
  id: string;
  label: string;
  image: string;
  alt: string;
  intro: string;
  checklist: string[];
};

export const lifeEvents: LifeEvent[] = [
  {
    id: "samenwonen",
    label: "Samenwonen of trouwen",
    image: samenwonen.url,
    alt: "Jong stel pakt lachend verhuisdozen uit in hun nieuwe woning",
    intro:
      "Twee levens worden één huishouden. Een goed moment om samen op een rij te zetten wat er allemaal loopt.",
    checklist: [
      "Gezamenlijke en eigen rekeningen vastleggen",
      "Verzekeringen naast elkaar leggen",
      "Abonnementen en contracten op naam noteren",
      "Elkaar aanwijzen als vertrouwenspersoon",
    ],
  },
  {
    id: "gezin",
    label: "Een gezin beginnen",
    image: gezin.url,
    alt: "Jonge ouders spelen met hun peuter op het kleed in de woonkamer",
    intro:
      "Met kinderen komt er veel bij. Overzicht geeft rust, juist in een drukke periode.",
    checklist: [
      "Verzekeringen bijwerken voor het hele gezin",
      "Toeslagen en regelingen noteren",
      "Belangrijke documenten van je kind bewaren",
      "Je wensen voor je gezin opschrijven",
    ],
  },
  {
    id: "huis",
    label: "Een huis kopen",
    image: huis.url,
    alt: "Stel staat met de sleutels voor de groene voordeur van hun Nederlandse rijtjeshuis",
    intro:
      "Een eigen huis brengt hypotheek, verzekeringen en contracten met zich mee. Leg ze meteen overzichtelijk vast.",
    checklist: [
      "Hypotheekgegevens vastleggen",
      "Woon- en opstalverzekering toevoegen",
      "Energie, water en internet noteren",
      "Koopakte en taxatierapport bewaren",
    ],
  },
  {
    id: "onderneming",
    label: "Een eigen onderneming",
    image: onderneming.url,
    alt: "Ondernemer staat aan de werkbank van haar keramiekatelier met laptop en notitieboek",
    intro:
      "Als ondernemer lopen zakelijk en privé vaak door elkaar. Zo weten je naasten wat er speelt als jij even niet kunt.",
    checklist: [
      "Zakelijke rekeningen en verzekeringen noteren",
      "Lopende contracten en abonnementen vastleggen",
      "Belangrijke contactpersonen opschrijven",
      "Vastleggen wie je administratie mag inzien",
    ],
  },
  {
    id: "ouders",
    label: "Zorgen voor je ouders",
    image: ouders.url,
    alt: "Dochter en haar vader kijken samen aan de keukentafel op een tablet",
    intro:
      "Samen met je ouders hun administratie doornemen geeft duidelijkheid, voor hen en voor jou.",
    checklist: [
      "Samen een overzicht maken van lopende zaken",
      "Als vertrouwenspersoon gratis toegang krijgen",
      "Afspraken en wensen bespreken en noteren",
      "Belangrijke documenten op één plek bewaren",
    ],
  },
  {
    id: "pensioen",
    label: "Met pensioen gaan",
    image: pensioen.url,
    alt: "Stel van in de zestig fietst samen over een dijk langs het water",
    intro:
      "Meer tijd voor wat je fijn vindt. En een mooi moment om alles nog eens rustig op orde te brengen.",
    checklist: [
      "Pensioenoverzichten bewaren",
      "Verzekeringen opnieuw bekijken",
      "Abonnementen en lidmaatschappen opschonen",
      "Wensen en herinneringen vastleggen",
    ],
  },
];
