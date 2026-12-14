// Informal "Hoe goed heb jij alles geregeld?" check. Everything stays in the browser's memory:
// answers are never stored or sent anywhere.

export type Answer = "ja" | "gedeeltelijk" | "nee";

export const answerOptions: { value: Answer; label: string }[] = [
  { value: "ja", label: "Ja, geregeld" },
  { value: "gedeeltelijk", label: "Gedeeltelijk" },
  { value: "nee", label: "Nog niet" },
];

export type Question = {
  id: string;
  topic: string;
  question: string;
  /** Shown as a suggestion when the answer is not "ja". */
  tip: string;
};

export const questions: Question[] = [
  {
    id: "verzekeringen",
    topic: "Verzekeringen",
    question: "Heb je een overzicht van al je verzekeringen?",
    tip: "Zet per verzekering op een rij bij welke maatschappij je bent aangesloten.",
  },
  {
    id: "financien",
    topic: "Bankzaken",
    question: "Weet iemand die je vertrouwt bij welke banken je rekeningen hebt?",
    tip: "Leg vast bij welke banken je betaal- en spaarrekeningen lopen.",
  },
  {
    id: "documenten",
    topic: "Documenten",
    question: "Liggen je belangrijke documenten op één vaste plek?",
    tip: "Verzamel belangrijke documenten op één plek, zodat ze makkelijk terug te vinden zijn.",
  },
  {
    id: "vertrouwenspersonen",
    topic: "Vertrouwenspersonen",
    question: "Heb je met iemand afgesproken dat diegene je administratie mag inzien als dat nodig is?",
    tip: "Kies één of twee mensen die je vertrouwt en bespreek het met hen.",
  },
  {
    id: "abonnementen",
    topic: "Abonnementen",
    question: "Heb je een lijst van je abonnementen, contracten en lidmaatschappen?",
    tip: "Maak een lijst van abonnementen en lidmaatschappen, ook de kleine.",
  },
  {
    id: "accounts",
    topic: "Online accounts",
    question: "Is duidelijk welke online accounts en social media je gebruikt?",
    tip: "Noteer welke online accounts je hebt en wat je ermee zou willen.",
  },
  {
    id: "wensen",
    topic: "Persoonlijke wensen",
    question: "Heb je je persoonlijke wensen ergens opgeschreven?",
    tip: "Schrijf je wensen op in je eigen woorden. Een paar zinnen is al een goed begin.",
  },
];

const points: Record<Answer, number> = { ja: 2, gedeeltelijk: 1, nee: 0 };

/** Score from 0 to 100: "Ja, geregeld" counts fully, "Gedeeltelijk" half, "Nog niet" not. */
export function calculateScore(answers: Answer[]): number {
  if (answers.length === 0) return 0;
  const total = answers.reduce((sum, a) => sum + points[a], 0);
  return Math.round((total / (answers.length * 2)) * 100);
}

export type Result = { title: string; text: string };

export function resultFor(score: number): Result {
  if (score >= 80) {
    return {
      title: "Je hebt al veel goed geregeld",
      text: "Knap gedaan. Met een digitale kluis houd je dat overzicht eenvoudig actueel en weten je dierbaren waar ze alles kunnen vinden.",
    };
  }
  if (score >= 45) {
    return {
      title: "Je bent goed op weg",
      text: "Een mooi begin. Met een paar kleine stappen breng je de rest ook op orde, in je eigen tempo.",
    };
  }
  return {
    title: "Een mooi moment om te beginnen",
    text: "Dat je hier even bij stilstaat, is de belangrijkste stap. Begin klein: elk onderdeel dat je vastlegt geeft meer overzicht.",
  };
}

export function improvementAreas(answers: Answer[]): Question[] {
  return questions.filter((_, i) => {
    const a = answers[i];
    return a !== undefined && a !== "ja";
  });
}

export type ChecklistItem = { topic: string; action: string; status: "nee" | "gedeeltelijk" };

/**
 * Personal to-do list from the answers: every topic that is not fully arranged, with what is
 * "nog niet" geregeld first. Topics answered "ja" are left out.
 */
export function buildChecklist(answers: Answer[]): ChecklistItem[] {
  const items: ChecklistItem[] = [];
  questions.forEach((q, i) => {
    const a = answers[i];
    if (a === "nee" || a === "gedeeltelijk") items.push({ topic: q.topic, action: q.tip, status: a });
  });
  return [...items.filter((i) => i.status === "nee"), ...items.filter((i) => i.status === "gedeeltelijk")];
}

/** Plain-text version of the checklist, for a file the visitor saves on their own device. */
export function checklistText(answers: Answer[]): string {
  const lines = buildChecklist(answers).map((i) => `[ ] ${i.topic}: ${i.action}`);
  return [
    "Mijn checklist: wat ik nog wil regelen",
    "",
    ...(lines.length > 0 ? lines : ["Alles staat op een rij. Loop je overzicht af en toe na."]),
    "",
    "Deze checklist is een hulpmiddel en geen juridisch of financieel advies.",
  ].join("\n");
}
