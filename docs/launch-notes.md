# Naesten website: launch notes

## URL mapping (old site → new site)

| Old URL | New URL | Action |
| --- | --- | --- |
| `/` | `/` | Kept |
| `/about` | `/over-ons` | 301 from `/about` |
| `/faq` | `/faq` | Kept |
| `/uitleg` | `/uitleg` | Kept |
| `/privacyverklaring.pdf`, `/cookieverklaring.pdf`, `/algemene-voorwaarden.pdf` | same | Keep serving the existing PDFs on the production domain |
| `/registreren` | existing platform | Must keep reaching the existing registration form (see below) |
| `/login` | `https://management.naesten.nl/login` | 301 redirect |

New pages with no old equivalent: `/hoe-het-werkt`, `/mogelijkheden`, `/vertrouwenspersonen`,
`/veiligheid`, `/prijzen`, `/contact`, `/kennisbank`, `/kennisbank/<slug>`.

## Needs a developer

- **Registration destination.** Checked against the live site (Dec 2026): sign-up is at
  `https://naesten.nl/registreren` and login at `https://management.naesten.nl/login`; both are what
  `siteConfig.links` points to. The sign-up form sits on the domain this site will replace, so it
  still has to move (e.g. to `management.naesten.nl`) before launch; then update
  `siteConfig.links.register` in `src/config/site.ts`.
- **Legal pages** are HTML on this site (`siteConfig.legal`). Have Naesten legal review
  `src/content/legal-pages.ts` before go-live.
- **Contact form** posts to `/api/contact` (`siteConfig.contact.formEndpoint`). Set
  `RESEND_API_KEY` (recommended) and verified `CONTACT_FROM_EMAIL`, or
  `CONTACT_FORM_FORWARD_URL` for another JSON backend. Without either, the API returns 503 and the
  form falls back to the visitor's mail app. Success UI only appears when the response is
  `{ "ok": true }`.
- **Analytics.** Hooks exist in `src/lib/analytics.ts` and only fire after cookie consent; no
  tracker is connected. The old site used a retired Universal Analytics tag.
- **Canonical origin** is `https://naesten.nl` (`siteConfig.canonicalOrigin`), also used by
  `/sitemap.xml` and `public/robots.txt`.

## Needs client confirmation

- Informal "je" voice (old site uses "u").
- FAQ answers marked `needsReview` in `src/content/faq.ts`: how and when trusted persons get
  access, data protection wording, and what happens when a subscription ends.
- Security statements on `/veiligheid` come from the old FAQ ("Veilige waarde", no marketing use,
  monitoring). No certifications, hosting location, encryption standard or MFA are claimed.
- Phone and WhatsApp are confirmed as +31 6 48160903 and shown on `/contact` and in the footer. The
  old site also promises a 24/7 helpdesk and live chat; neither is claimed here until confirmed.
- Founder name and photo are not shown (none published). The About story is quoted verbatim.
- No testimonials are shown (none verified).
- Company details (KvK, address) are not in the footer (none published).
- All photography is AI-generated imagery in the brand style, including the V2 hero, the two
  full-width statements and the life-event photos; replace or approve.
- V2 homepage copy ("Een gebaar van liefde" direction) needs a copy review.
- Knowledge-base articles are new general-information copy; have them reviewed.

## V5 polish (4 Dec 2026)

- Confirm the yearly price of €24,95 (and the derived €2,08 per month) before going live; it is set in `src/config/site.ts`.
- Closing section text is now "Vandaag alles goed regelen, zodat er morgen meer ruimte is voor wat écht belangrijk is." (from the V5 brief); needs copy sign-off.
- Measured on the development server, homepage: Lighthouse accessibility 100, SEO 100, best practices 100, layout shift 0 (mobile and desktop). Loading speed must be measured on the published site; the development server serves unoptimised code.
- axe (WCAG 2.2 AA rules) reports no violations on all 12 pages at desktop and phone width.
