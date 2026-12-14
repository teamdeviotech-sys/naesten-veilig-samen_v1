<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Price, registration/login links, contact details, legal URLs and video IDs are read from `src/config/site.ts`; never hard-code them in pages. Why: the client must change them in one place.
- Site copy is Dutch; long-form content lives in `src/content/*` and pages import it. Why: copy review without touching layout.
- Every content route builds its head with `seo()` from `src/lib/seo.ts` (unique title, description, canonical, breadcrumbs). New pages are also added to `src/routes/sitemap[.]xml.tsx`.
- Shared layout pieces are in `src/components/site`, page sections in `src/components/home`. Colours and fonts are tokens in `src/styles.css`; no hard-coded colour utilities.
- Analytics goes through `track()` in `src/lib/analytics.ts`, which drops events without cookie consent. Never pass quiz answers or personal data as properties.
- Demos and the readiness check keep state in memory only: no localStorage, no network. Why: the site must not collect sensitive data.
- No sign-in, user database or real vault in this project; it is the marketing site for the existing platform.
- Motion uses `motion/react` and must fall back to static when `useReducedMotion()` is true. Import `useReducedMotion` from `src/lib/use-reduced-motion.ts`, never from `motion/react`. Why: the library hook reads the preference during hydration and mismatches the server HTML.
- SVG lines that draw themselves use the CSS `line-draw` class (path with `pathLength="1"`), not motion `pathLength`. Why: the motion version stayed invisible when the reduced-motion preference applied after hydration.
- Page-to-page fade lives in `src/components/site/PageTransition.tsx` and is opacity only, never on first load. Why: a transform would break sticky and fixed elements, and a faded first paint hurts loading.
- Homepage sections keep normal document height; no sticky multi-viewport scroll spacers. Why: they left a long blank stretch on the page.
- Content shown through `Reveal` (or any scroll-in animation) must carry the `reveal` class. Why: the server renders the hidden start state, and `styles.css` plus the `<noscript>` rule in `__root.tsx` force it visible for reduced motion and no JavaScript.
- The readiness checklist is built in the browser (`buildChecklist` in `src/lib/readiness.ts`) and printed or downloaded locally. Why: answers must never leave the device.
- Photos are Lovable Assets pointers in `src/assets/*.asset.json`; article images are mapped by slug in `src/content/article-images.ts`.
- Open launch items and the old→new URL map are tracked in `docs/launch-notes.md`.
