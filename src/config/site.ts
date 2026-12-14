// Single place for everything the client may need to change: price, links, contact and legal URLs.
// Items marked REVIEW still need confirmation from Naesten before go-live (see docs/launch-notes.md).

export const brandColors = {
  forest: "#102F28",
  green: "#245447",
  sage: "#DCE9DD",
  ivory: "#FAF8F2",
  gold: "#DDBB87",
  charcoal: "#17241F",
  white: "#FFFFFF",
} as const;

type ContactConfig = {
  email: string;
  /** Confirmed by the client on 2026-12-04; an empty value is not shown. */
  phone: string;
  whatsapp: string;
  /**
   * URL of a verified form backend that accepts a JSON POST of { naam, email, onderwerp, bericht }.
   * While empty, the contact form prepares an e-mail in the visitor's own mail app instead.
   */
  formEndpoint: string;
};

const contact: ContactConfig = {
  email: "contact@naesten.nl",
  phone: "+31 6 48160903",
  whatsapp: "+31 6 48160903",
  /** Same-origin handler; forwards when CONTACT_FORM_FORWARD_URL is set on the server. */
  formEndpoint: "/api/contact",
};

export const siteConfig = {
  name: "Naesten",
  tagline: "Zaken geregeld, ruimte voor herinnering.",
  // Used for canonical URLs, the sitemap and structured data.
  canonicalOrigin: "https://naesten.nl",
  /** Default social preview (1200×630 PNG in /public/images/og/). */
  ogImage: "/images/og/naesten-share.png",
  ogImageAlt: "Naesten — jouw digitale kluis voor belangrijke gegevens",
  pricing: {
    // Confirmed by the client: €24,95 per year.
    yearly: 24.95,
    currency: "EUR",
  },
  links: {
    // Checked against the live site on 2026-12-04: the registration form is at naesten.nl/registreren.
    // REVIEW: that is the domain this site will replace, so the form needs a new home at launch.
    register: "https://naesten.nl/registreren",
    login: "https://management.naesten.nl/login",
  },
  contact,
  legal: {
    privacy: "/privacyverklaring",
    cookies: "/cookieverklaring",
    terms: "/algemene-voorwaarden",
  },
  // The explainer videos published on naesten.nl/uitleg.
  videos: [
    {
      id: "FxxLhQHEon4",
      language: "Nederlands",
      languageCode: "nl",
      title: "Uitleg over Naesten in het Nederlands",
      description: "Korte video: hoe je met Naesten belangrijke gegevens en documenten veilig bewaart.",
      uploadDate: "2024-06-01",
    },
    {
      id: "KmEUmBPQlqs",
      language: "Arabisch",
      languageCode: "ar",
      title: "Uitleg over Naesten in het Arabisch",
      description: "شرح قصير عن كيفية استخدام خزنة نايستن الرقمية.",
      uploadDate: "2024-06-01",
    },
    {
      id: "zcrH-vwU4l0",
      language: "Turks",
      languageCode: "tr",
      title: "Uitleg over Naesten in het Turks",
      description: "Naesten dijital kasasıyla önemli bilgilerinizi nasıl düzenlersiniz — kısa anlatım.",
      uploadDate: "2024-06-01",
    },
  ],
} as const;

/** Features confirmed on the existing Naesten website. */
export const verifiedFeatures = [
  "Een persoonlijke digitale kluis",
  "Belangrijke gegevens organiseren",
  "Documenten bewaren",
  "Vertrouwenspersonen aanwijzen",
  "Toegang via verschillende apparaten",
] as const;

export function monthlyEquivalent(yearly: number): number {
  return Math.round((yearly / 12) * 100) / 100;
}

export function formatEuro(amount: number): string {
  return `€${amount.toFixed(2).replace(".", ",")}`;
}
