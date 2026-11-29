# DESIGN.md — Svastha One Landing Page

## Concept
Calm, clinical-trust landing page for **Svastha One** ("The front desk for dental clinics.") targeting dental clinic owners in India. Light-only glassmorphic + soft-neumorphic tactile aesthetic over subtle aurora ambient blobs.

## Design Dials (Locked)
- **Variance:** 5 (balanced asymmetry in hero & bento, structured grids elsewhere)
- **Motion:** 5 (spring pill toggles, subtle hero float, scroll-triggered reveals, reduced-motion safe)
- **Density:** 4 (generous breathing room, max-w-6xl containers, 48px+ touch targets)
- **Contrast:** 7 (deep ink `#111827` on crisp `#f8faf9` / `#ffffff` surfaces; WCAG AA)
- **Warmth:** 6 (forest clinic green `#1b7a4c` primary + warm amber offer `#b45309` + soft mint/sky/lavender aurora)

## Tokens Summary (`app/globals.css`)
- `--bg`: `#f8faf9` (light-only, `color-scheme: light`)
- `--ink`: `#111827`, `--ink-2`: `#374151`, `--muted`: `#6b7280`
- `--primary`: `#1b7a4c`, `--primary-dark`: `#145d39`, `--primary-soft`: `#e8f5ee`
- `--offer`: `#b45309`, `--offer-soft`: `#fef3c7`
- `--error`: `#dc2626`, `--line`: `rgba(17, 24, 39, 0.08)`
- Typography: `Manrope` (display/headings) + `Inter` (body/UI), `tabular-nums` for all INR prices.

## Do / Don't
- **Do:** Keep `color-scheme: light` strictly enforced; use native `<dialog>` with `closedby="any"` + fallback; always display pre-GST (`+ GST`) and GST-inclusive totals; label mockups as `Sample data`.
- **Don't:** Expose internal Studio pricing tiers, cost/profit breakdowns, or price floors; add dark mode; use fake testimonials/faces/logos; use purple-to-blue gradient text or buzzword copy.
