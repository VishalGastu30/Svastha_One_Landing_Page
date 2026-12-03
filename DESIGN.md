# DESIGN.md — Svastha One Landing Page

## Concept
The site uses the product's own DentRa Glassmorphic Bento + Warm Sand Patient Portal design system, so the landing page and the Svastha One application read as one unified product.
Signature idea: an authentic, playable replica of Svastha One (`Hero` live DentRa queue preview; `#demo` full Clinic App replica with Today Bento KPIs, Dot-Grid Calendar, SVG Spline Chart, Queue Board, Slide-Out Live Queue Drawer, Call Today, WhatsApp Receptionist, real 3D WebGL Odontogram, and Patient Portal preview).

## Dials
Variance 6 · Motion 5 (compositor-only, snappy 160–420ms, reduced-motion safe) · Density 4 · Contrast 7 · Warmth 5

## Tokens (`app/globals.css`, mirrors `svastha-one/public/css/app.css` & `patient.css`)
- Canvas `--bg #F4F5F4` with subtle radial pastel washes (mint `#D1F5E2`, lime `#EBF3BF`, sky `#E0F2FE`)
- Glassmorphic bento surfaces `rgba(255, 255, 255, 0.86)` with `blur(16px)` and crisp inner highlight
- Ink `--ink #111413`, secondary `#3A4240`, muted `#5C6663`
- Primary action: Obsidian `#111413` pills (`border-radius: 999px`); accent highlights: Cobalt `#1C46C8`, Mint `#1EC98B`, Lime `#D4E82C`, Sky `#38BDF8`, Coral `#EF4444`
- Type: Familjen Grotesk (headings, figures), Atkinson Hyperlegible (body), IBM Plex Mono (labels). Self-hosted in `app/fonts`.
- Shape: `999px` pill buttons & segmented pill nav tracks, `22px–24px` bento cards, `16px` inner tiles.

## Motion
- Compositor-only (`opacity`, `transform`) transitions with `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`.
- CSS `scroll-timeline` progress rail (`ScrollRail`).
- CSS Grid `0fr -> 1fr` accordion reveals (zero layout thrashing).
- Hero auto-playing queue preview with explicit Pause/Play and Restart controls.
- Everything honours `prefers-reduced-motion`.

## Do / Don't
- Do: label every mockup `Sample data`; keep demo copy to timings/fees/bookings (no medical advice); show pre-GST and GST-inclusive totals in pricing.
- Don't: add testimonials, fake logos or invented stats; expose internal pricing tiers; add dark mode (`#demo` and CTA bands are deliberate ink contrast bands, not a theme).
- Keep `.d-header`, `.d-pill-track`, `.b-kpi`, `.b-card`, `.qcol`, `.qcard`, `.d-qcard`, `.chip`, and `.tooth` styles in sync with `svastha-one/public/css/app.css`.
