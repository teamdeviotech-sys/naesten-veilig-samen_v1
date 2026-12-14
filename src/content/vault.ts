// Fictional demo data for the public product demonstration. Nothing here is real.

export type VaultCategoryId =
  | "verzekeringen"
  | "bankzaken"
  | "wonen"
  | "abonnementen"
  | "documenten"
  | "accounts"
  | "wensen"
  | "vertrouwenspersonen";

export type VaultRecord = { title: string; detail: string; sharedWith: string[] };

export type VaultCategory = {
  id: VaultCategoryId;
  label: string;
  summary: string;
  description: string;
  records: VaultRecord[];
};

export const demoPeople = ["Sanne", "Thomas"] as const;

export const vaultCategories: VaultCategory[] = [
  {
    id: "verzekeringen",
    label: "Verzekeringen",
    summary: "4 voorbeelden",
    description: "Bij welke verzekeraars je bent aangesloten, overzichtelijk bij elkaar.",
    records: [
      { title: "Zorgverzekering", detail: "Voorbeeld Zorg · polis eindigt op 4821", sharedWith: ["Sanne", "Thomas"] },
      { title: "Inboedelverzekering", detail: "Voorbeeld Verzekeringen", sharedWith: ["Sanne"] },
      { title: "Uitvaartverzekering", detail: "Voorbeeld Uitvaart", sharedWith: ["Sanne", "Thomas"] },
      { title: "Autoverzekering", detail: "Voorbeeld Verzekeringen", sharedWith: ["Sanne"] },
    ],
  },
  {
    id: "bankzaken",
    label: "Bankzaken",
    summary: "3 voorbeelden",
    description: "Je betaal- en spaarrekeningen, leningen en automatische overschrijvingen.",
    records: [
      { title: "Betaalrekening", detail: "Voorbeeldbank · eindigt op 12", sharedWith: ["Sanne"] },
      { title: "Spaarrekening", detail: "Voorbeeldbank · eindigt op 48", sharedWith: ["Sanne"] },
      { title: "Automatische overschrijving", detail: "Maandelijks · goed doel", sharedWith: ["Sanne", "Thomas"] },
    ],
  },
  {
    id: "wonen",
    label: "Wonen",
    summary: "3 voorbeelden",
    description: "Alles rond je huis: hypotheek of huur, energie en gemeentelijke zaken.",
    records: [
      { title: "Hypotheek", detail: "Voorbeeld Hypotheken", sharedWith: ["Sanne"] },
      { title: "Energiecontract", detail: "Voorbeeld Energie · loopt tot volgend jaar", sharedWith: ["Sanne", "Thomas"] },
      { title: "Water", detail: "Voorbeeld Waterbedrijf", sharedWith: ["Sanne"] },
    ],
  },
  {
    id: "abonnementen",
    label: "Abonnementen",
    summary: "4 voorbeelden",
    description: "Contracten, abonnementen en lidmaatschappen, ook de kleine.",
    records: [
      { title: "Mobiel abonnement", detail: "Voorbeeld Telecom", sharedWith: ["Sanne"] },
      { title: "Streamingdienst", detail: "Maandelijks opzegbaar", sharedWith: ["Thomas"] },
      { title: "Sportvereniging", detail: "Lidmaatschap per jaar", sharedWith: ["Sanne", "Thomas"] },
      { title: "Krant", detail: "Weekendabonnement", sharedWith: ["Sanne"] },
    ],
  },
  {
    id: "documenten",
    label: "Documenten",
    summary: "3 voorbeelden",
    description: "Notities en documenten die je bij de hand wilt hebben.",
    records: [
      { title: "Kopie koopakte", detail: "Document · pdf", sharedWith: ["Sanne"] },
      { title: "Overzicht pensioen", detail: "Document · pdf", sharedWith: ["Sanne", "Thomas"] },
      { title: "Notitie huisarts en apotheek", detail: "Notitie", sharedWith: ["Sanne", "Thomas"] },
    ],
  },
  {
    id: "accounts",
    label: "Digitale accounts",
    summary: "3 voorbeelden",
    description: "Social media en andere internetaccounts, en wat je ermee zou willen.",
    records: [
      { title: "E-mailaccount", detail: "Voorbeeldmail", sharedWith: ["Sanne"] },
      { title: "Social media", detail: "Wens: profiel laten verwijderen", sharedWith: ["Thomas"] },
      { title: "Fotodienst", detail: "Wens: foto's delen met het gezin", sharedWith: ["Sanne", "Thomas"] },
    ],
  },
  {
    id: "wensen",
    label: "Wensen en herinneringen",
    summary: "3 voorbeelden",
    description: "Persoonlijke notities, wensen en foto's die je wilt doorgeven.",
    records: [
      { title: "Mijn wensen", detail: "Persoonlijke notitie", sharedWith: ["Sanne", "Thomas"] },
      { title: "Brief aan de kinderen", detail: "Persoonlijke notitie", sharedWith: ["Sanne"] },
      { title: "Fotoalbum zomer", detail: "12 foto's", sharedWith: ["Sanne", "Thomas"] },
    ],
  },
  {
    id: "vertrouwenspersonen",
    label: "Vertrouwenspersonen",
    summary: "2 personen",
    description: "De mensen die jij aanwijst. Per gegeven kies je wat zij mogen inzien.",
    records: [
      { title: "Sanne (partner)", detail: "Eigen gratis account", sharedWith: ["Sanne"] },
      { title: "Thomas (broer)", detail: "Eigen gratis account", sharedWith: ["Thomas"] },
    ],
  },
];
