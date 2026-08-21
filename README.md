# Fortis Holdings — Phase 1: Foundation

Next.js 14 (App Router) + TypeScript + Tailwind. Config-driven so new
business units can be added without touching layout code.

## What's in this phase

- Design token system (`src/app/globals.css` + `tailwind.config.ts`) — one
  file to swap when the official logo/palette arrives.
- Brand, unit, navigation and location registries in `src/config/`.
- Header (with Ecosystem dropdown), Footer, Hero, interactive Ecosystem
  diagram, Global Presence strip, CTA band — all shared components.
- Homepage + About + Ecosystem + Global Presence + Transformation
  (outline) + Insights (placeholder) + Contact (working lead form).
- Pages for all 6 top-level units + Quantya + Sensoria, built from one
  shared `UnitPageTemplate` driven by `src/config/units.ts`.
- SEO: per-page metadata, dynamic `sitemap.ts`, `robots.txt`.
- Netlify config with the official Next.js plugin + baseline security
  headers.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Netlify

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → select the repo.
   `netlify.toml` already sets the build command and the `@netlify/plugin-nextjs`
   plugin — no manual config needed.
3. **Enable the lead form once, manually:** Netlify Forms are detected from
   the static HTML at build time. After the first deploy, go to
   **Site settings → Forms** and confirm `strategic-conversation` is listed.
   If it isn't, redeploy — the form (`src/app/contact/page.tsx`) is a plain
   HTML `<form data-netlify="true">`, which is what Netlify's crawler needs.
4. Leads land in **Netlify → Forms → strategic-conversation**. You can wire
   a Slack/email notification from there with zero backend code, and swap
   it for a real CRM integration later without touching the form UI.

## Swapping the color palette

Everything reads from CSS variables in `src/app/globals.css`. When the
real Fortis logo file is available, replace the hex values in the `:root`
block — every component across every unit re-skins automatically. Nothing
elsewhere in the codebase should ever hardcode a hex value.

## Adding a new unit (e.g. "Fortis Capital")

1. Add an entry to `src/config/units.ts`.
2. Add its accent variable to `globals.css` and `tailwind.config.ts`.
3. Create `src/app/fortis-capital/page.tsx`:
   ```tsx
   import { getUnit } from "@/config/units";
   import { UnitPageTemplate } from "@/components/sections/UnitPageTemplate";
   const unit = getUnit("fortis-capital")!;
   export default function Page() { return <UnitPageTemplate unit={unit} />; }
   ```
4. It appears in the header dropdown, footer, ecosystem diagram and
   cross-sell blocks automatically — nothing else to touch.

## What I'd extend first

1. **Real logo + palette.** Everything is provisional (`--fortis-*`
   variables) exactly as the brief required — this is the first thing to
   replace.
2. **CRM handoff for the lead form.** Netlify Forms is enough for an MVP
   but the form fields already map 1:1 to the lead schema in the brief
   (unit, country, org type, size) — wiring a Zapier/Make step or a real
   HubSpot/Salesforce integration is a small, contained change.
3. **`/en` `/es` locale split** (brief section 33) — not built in Phase 1
   to keep the foundation simple; `next-intl` is a clean fit given the
   config-driven content structure already in place.
4. **Fortis Transformation System detail page** — currently an honest
   outline; needs the real per-stage deliverables from the Fortis team
   before it's filled in (no invented content, per the brief's own rule).
5. **Insights / CMS** — architecture is ready for Sanity or Contentful;
   nothing is stubbed with fake articles.
6. **Photography** — no real images are wired in yet; `next/image` is
   already configured in `next.config.js`, just add a `remotePatterns`
   entry once a real image source (Cloudinary, Sanity, etc.) is chosen.

## Logo assets

- `public/brand/fortis-logo.png` — the original square badge as provided
  (background + infinity mark + wordmark + URL).
- `public/brand/fortis-mark.png` — the infinity mark only, background
  removed (gradient-subtraction cutout), used in the Header and Footer.
- `src/app/icon.png` — favicon generated from the mark on a navy square;
  Next.js picks this up automatically, no `<head>` wiring needed.

If Fortis later provides a vector (SVG) version of the mark, swap
`fortis-mark.png` for it — the cutout here is a raster approximation and
will show soft edges at very large sizes.

## What's NOT done yet (by design, per Phase 2–7 of the brief)

- `/en` `/es` locales
- CMS-backed Insights content
- Case studies
- CRM integration beyond Netlify Forms
- AI assistant / dashboards / client portal
