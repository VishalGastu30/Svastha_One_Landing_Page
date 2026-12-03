# DESIGN.md — Svastha One Landing Page

## Concept
The site uses the product's own design system, so the page and the app read as one thing.
Signature idea: a live, playable replica of the app (hero queue plays itself; `#demo` is fully interactive).

## Dials
Variance 6 · Motion 7 (scroll-linked, reduced-motion safe) · Density 4 · Contrast 7 · Warmth 4

## Tokens (`app/globals.css`, mirrors `svastha-one/public/css/app.css`)
- Porcelain `--bg #EBF0F1`, surface `#F8FAFA`, sunk `--surface-muted #E0E7E9`, ink `#0E1E27`, line `#C5D1D6`
- One accent: cobalt `--primary #1C46C8` (hover `#163A9F`, soft `#DCE4FA`). Semantic: ok `#17693F`, warn `#8A5205`, alert `#A5251C`
- Type: Familjen Grotesk (headings, figures), Atkinson Hyperlegible (body), IBM Plex Mono (labels). Self-hosted in `app/fonts`, copied from the app. No italics (Familjen is upright only).
- Shape: 4px controls, 10px panels, rules over shadows. Tailwind radius scale is remapped in `@theme`.
- Easing `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`.

## Motion
Hero frame tilts flat on scroll; `ScrollRail` progress bar; `CountUp` stats; `PatientLoop` ring + line draw with scroll; `Expect` connector draws once; queue cards move between columns with shared layout animation.
Everything honours `prefers-reduced-motion`.

## Do / Don't
- Do: label every mockup `Sample data`; keep demo copy to timings/fees/bookings (no medical advice); show pre-GST and GST-inclusive totals in pricing.
- Don't: add testimonials, fake logos or invented stats; expose internal pricing tiers; add dark mode (the `#demo` and CTA bands are deliberate ink contrast bands, not a theme).
- Keep `.sv-*`, `.qcol`, `.qcard`, `.chip`, `.tooth` CSS in sync with the app when the app's UI changes.
