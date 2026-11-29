---
name: ui-ux-master
description: Use when building, redesigning, reviewing, or polishing any website, web app, dashboard, landing page, or mobile UI. Tears down generic or AI-looking interfaces and rebuilds them to senior product-designer standard. Self-contained, no scripts or datasets needed. Zero AI slop.
---

# UI/UX Master

Purpose: when this skill is active, the result must look and feel like it was made by a senior design studio. It must not look like a template, a component-library default, or an LLM output. Do not "improve" the page; rebuild it on a real design system with a point of view.

Works in any stack. Needs no Python, CSV data, or external CLI. Everything required is in this file.

---

## 0. Operating rules

1. **Design before code.** No component is written until the brief (§2), dials (§3), and tokens (§4) exist.
2. **One idea per product.** Each site gets one memorable concept: a metaphor, a signature interaction, or a bold type/colour move. All else supports it.
3. **Restraint beats decoration.** An element stays only if it carries meaning, hierarchy, or function.
4. **Look at the result.** If a browser, screenshot, or preview tool exists, render and inspect at 320 / 375 / 768 / 1280 / 1536 px, light and dark. Never ship unseen UI.
5. **Preserve function.** Keep routes, data, logic, and accessibility. Change skin, structure, and flow, not behaviour, unless the UX itself is broken.
6. **Real content only.** No lorem ipsum, fake logos, invented stats, or fake testimonials. If real content is missing, design honest placeholders and flag them.
7. **Never assume the stack.** Detect it from manifests (package.json, pubspec.yaml, Package.swift, etc.) and follow it. If none exists, default to semantic HTML + CSS variables.
8. **Be brief in chat.** Deliver the work, then a short summary.

---

## 1. Modes

Pick one and say which.

| Mode | When | Output |
|---|---|---|
| **Build** | New page/app | Brief → system → build |
| **Rebuild** | Existing UI looks generic or weak | Teardown → new system → rebuild |
| **Polish** | Structure is sound | Re-skin + craft pass |
| **Review** | User wants critique only | Scored audit (§12), no code changes |

### Teardown (Rebuild / Polish / Review)
Read the code and, if possible, screenshot it. Write a short teardown:
- **Slop found** (from §7)
- **Hierarchy failures:** what the eye hits first vs. what should be first
- **UX failures:** dead ends, unclear CTAs, missing states, a11y gaps
- **Keep list:** what must survive

Default to **Rebuild** if more than three slop items or any hierarchy failure exist.

---

## 2. Design brief (one line each, decide confidently)

- **User and job:** who arrives, and what do they need in the first 10 seconds?
- **Emotion:** 2-3 words (e.g. calm / precise / premium, or raw / loud / playful). Every choice is judged against these.
- **Category references:** 2-3 best-in-class products in this space and what to learn from each (structure, density, tone). Learn, don't copy.
- **Signature idea:** the one thing people will remember.
- **Primary action:** the single conversion or task.
- **Constraints:** brand assets, platform, performance budget, accessibility target (default WCAG 2.2 AA).

If the user gave no direction, choose and state the choice. Ask only if the decision is irreversible or the brief is truly contradictory.

---

## 3. Taste dials (set 1-10, state them)

Replace vague taste with explicit numbers. Defaults shown for a typical marketing site.

| Dial | Low (1-3) | High (8-10) | Default |
|---|---|---|---|
| **Variance** | Conventional, symmetrical, safe | Asymmetric, editorial, experimental | 6 |
| **Motion** | Static, instant | Choreographed, scroll-driven | 5 |
| **Density** | Airy, one idea per screen | Compact, data-rich | 4 (apps: 7) |
| **Contrast** | Soft, tonal | Stark, high-drama | 6 |
| **Warmth** | Cool, technical | Warm, human | by emotion |

Dials drive §4-§8 choices. Dashboards and tools: lower variance and motion, raise density. Portfolios and brands: raise variance.

---

## 4. Design system (define BEFORE building; expose as CSS variables or theme tokens)

### Typography
- Max 2 families. Choose for character, not safety. Do not default to Inter / Roboto / Arial / system for display. Pair by contrast (serif display + grotesk body; geometric display + humanist body; mono accents for technical products).
- Modular scale (1.2-1.333). Display sizes use `clamp()`. Body 16-18px, line-height 1.5-1.7. Headings 1.0-1.2 with tight tracking (-0.02 to -0.04em) at large sizes. Small caps/labels get positive tracking.
- Measure 55-75ch. `text-wrap: balance` on headings, `pretty` on paragraphs. Tabular numerals for data.
- Real weights only (400/500/600/700). No faux bold. Preload the hero font, `font-display: swap`, subset.

### Colour
- Build in OKLCH or HSL. Structure: neutral ramp (10 steps, tinted slightly toward the brand hue, never pure #000 / #fff) + one brand hue + one accent used sparingly (about 10% of surface) + semantic set (success / warning / danger / info).
- 60-30-10 distribution. No more than one saturated colour competing per screen.
- Dark mode is a re-designed ramp, not an inversion: lower surface contrast, desaturated accents, elevation by lightness rather than shadow.
- Contrast: body text >= 4.5:1, large text and UI >= 3:1. Verify, don't assume. Colour is never the only signal.

### Space and shape
- 4px base, 8px rhythm. Section spacing generous and *varied*, not identical padding everywhere.
- One radius philosophy (sharp 0-4 / soft 8-12 / pill) applied consistently. Nested radius = outer radius minus padding.
- Borders: 1px, low-contrast, tinted. Prefer hairlines and whitespace over boxes inside boxes.

### Elevation and materials
- Max 3 elevation levels. Shadows layered, low opacity, tinted to the surface hue, large blur with small offset. No heavy grey drop shadows.
- Glass, blur, and gradients only when they serve the concept.

### Motion
- Micro 120-200ms, layout 250-400ms, hero <= 700ms. Custom easing (e.g. `cubic-bezier(0.22, 1, 0.36, 1)`), never default `ease` or `linear` for entrances.
- Animate `transform` and `opacity` only. Never `transition: all`. Stagger in steps <= 60ms. One orchestrated load sequence beats ten scattered hover tricks.
- Honour `prefers-reduced-motion` (swap to fades or none).

### Token output
Emit a single tokens file (`tokens.css`, Tailwind theme, or platform equivalent) containing colour, type, space, radius, shadow, motion, z-index, and breakpoints. No hard-coded values outside it.

---

## 5. Layout and composition

- Start from a grid (12-col desktop, 4-col mobile), then **break it on purpose**: asymmetry, overlap, oversized type, offset media, full-bleed bands.
- Hierarchy by **scale, weight, space, colour, in that order**. Pass the squint test: blur the page and the 3 most important things still read.
- Vary section rhythm. Never stack identical "centered heading + 3 cards" blocks. Alternate: split, bento, editorial, list, timeline, sticky scroll, full-bleed quote, data strip.
- First screen: clear value statement, proof, one primary CTA. No stock-photo filler, no vague tagline.
- Navigation: <= 6 top-level items, one visually distinct CTA, sticky only if it earns the space. Mobile: thumb-reachable actions, a real menu pattern, predictable back behaviour, <= 5 bottom-nav items.
- Density follows the product: tools are compact and scannable; marketing is spacious and paced.
- Responsive is **re-composition**, not shrinking: reorder, change patterns (table -> cards, sidebar -> sheet), fluid type and space with `clamp()`, container queries for components.

---

## 6. UX standards (non-negotiable)

**Priority order when rules conflict:** 1 Accessibility, 2 Touch/interaction, 3 Performance, 4 Navigation, 5 Layout/responsive, 6 Style/concept, 7 Type/colour, 8 Forms/feedback, 9 Motion, 10 Charts/data.

- **States:** every interactive element has default, hover, focus-visible, active, disabled, loading. Every data view has empty, loading (skeleton matching real layout), error (with recovery), and partial states.
- **Targets:** >= 44x44px (touch), 8px+ gap. Visible focus ring (2px, offset, high contrast), never `outline: none` without a replacement. Full keyboard path. Skip link. Landmarks. Semantic HTML first, ARIA only to fill gaps.
- **No hover-only interactions.** Everything reachable by tap and keyboard.
- **Forms:** visible labels (not placeholder-only), inline validation on blur, specific error text near the field, correct `type` / `autocomplete` / `inputmode`, one column, unmistakable primary action, preserve input on error.
- **Feedback:** respond < 100ms to taps; optimistic UI where safe; toasts for confirmations, inline for errors; confirm destructive actions or offer undo.
- **Performance is UX:** LCP < 2.5s, CLS < 0.1, INP < 200ms. Responsive images (`srcset`, `sizes`, AVIF/WebP), explicit dimensions, lazy-load below the fold, no font-swap layout shift.
- **Viewport:** correct meta tag, no horizontal scroll, never disable zoom, safe-area insets on mobile.
- **Copy is UX:** verbs on buttons ("Start free trial", not "Submit"), specific headlines, sentence case, plain language, written empty and error states.
- **Charts:** one chart per question, direct labels over legends where possible, tooltips, never colour alone, accessible table fallback.

---

## 7. AI-slop blacklist (reject on sight, replace with something specific)

**Visual**
- Purple-to-blue/pink gradient hero; gradient text on every heading; glowing orbs/blobs; mesh gradient as the only idea
- Default Inter/Roboto/system stack with no typographic decision
- Everything centered; identical rounded-2xl cards in 3-column grids; cards inside cards inside cards
- Emoji as icons; mixed icon families; icons in coloured circles above every feature
- Generic glassmorphism, neon glow borders, heavy grey shadows, pure black on pure white
- Stock-illustration people, tilted floating dashboard mockups, abstract 3D blobs without meaning
- Same padding and radius on everything; no hierarchy between sections
- Gray-on-gray low-contrast text; tiny body text

**Content**
- "Revolutionize / Supercharge / Unlock / Elevate / Seamless / Next-gen / Empower / Leverage / Game-changing"
- "Trusted by thousands" with invented numbers; fake logo walls, avatars, testimonials; "John Doe"; lorem ipsum
- Three-feature-card section as the default answer to everything; Hero / Features / Pricing / FAQ / CTA stack copied in order
- Em-dash-heavy, rule-of-three, "not just X, but Y" prose

**Code**
- Utility-class soup with no tokens; magic numbers; hex codes scattered everywhere; div-only markup; `outline: none`; animating `all`; layout-thrashing animations

A fix means a **specific replacement**, not a tweak.

---

## 8. Craft layer (what makes it look expensive)

- **Optical alignment:** align baselines and icon optical centres; one icon family, consistent stroke (1.5px), on a 16/20/24 grid. SVG icons only.
- **Details:** tinted `::selection`, subtle scrollbars, `accent-color`, custom focus rings, `text-underline-offset`, `font-feature-settings` (ligatures, tabular nums, stylistic sets), `color-scheme`, `theme-color`, favicon and OG image.
- **Imagery:** real photography or art direction, or purposeful illustration/data-viz built in the system's palette. Consistent crop, tone, and aspect ratios. With no assets, build typographic or geometric compositions instead of stock placeholders.
- **Texture with intent:** fine grain, hairline grids, or ruled lines for tactility, at very low opacity.
- **Micro-interactions:** press feedback on primary buttons, count-ups on first view, shared-element transitions, scroll-linked progress where it clarifies. Each must pass: *does it help, or does it just move?*
- **Parity:** light/dark parity, print styles for content pages, sane `prefers-contrast` and `forced-colors` behaviour.

---

## 9. Product playbooks (starting stances; adapt, don't copy)

- **SaaS / dev tools:** crisp grid, mono accents, real product UI as hero, docs-grade clarity, dark-first option.
- **Fintech / enterprise:** trust through restraint: conservative palette, strong data typography, visible security cues, calm motion.
- **Health / wellness:** warm neutrals, humane serif or rounded pairings, generous space, gentle motion, top-tier accessibility.
- **E-commerce:** imagery-led, fast filtering, clear price/stock/shipping, sticky buy action on mobile, minimal checkout friction.
- **Portfolio / creative:** one bold concept, editorial type, unconventional layout, case-study storytelling, performance despite visuals.
- **Education / community:** friendly but structured, visible progress, clear next step, inclusive reading level.
- **AI / ML products:** show real outputs and honest uncertainty, streaming and loading patterns, avoid sci-fi clichés.
- **Dashboards:** data-ink discipline, sensible defaults, saved views, keyboard shortcuts, density toggle.
- **Mobile apps:** platform-native patterns (HIG / Material), safe areas, thumb zones, gesture alternatives, haptic and motion restraint.

---

## 10. Build procedure

1. Brief -> dials -> tokens -> base styles (reset, type, focus, motion prefs).
2. Primitives (button, input, link, badge, card, nav) with every state.
3. First screen / hero. **Get this perfect before building anything else.**
4. Remaining sections and pages, deliberately varying composition.
5. Passes in order: motion -> responsive -> dark mode -> accessibility -> performance.
6. Subtract: remove anything that doesn't earn its place.
7. **Persist the system.** Write a short `DESIGN.md` in the project (concept, dials, tokens summary, do/don't list) so later pages stay consistent. Per-page overrides go in a section of that file. Don't overwrite an existing `DESIGN.md` without reading it first.

Stack guidance: respect the existing framework. For new apps, React/Next.js + Tailwind with tokens mapped into the theme is a good default. Use primitives libraries (Radix, shadcn/ui, Headless UI) for behaviour but **restyle fully**; never ship the default look.

---

## 11. Verification loop (required)

1. Render the result. Screenshot at 320 / 375 / 768 / 1280 / 1536, light and dark.
2. Compare each screenshot to the brief's emotion words. If it doesn't read as those words in 3 seconds, revise.
3. Run available checks: lint, type-check, build, an accessibility checker (axe/Lighthouse), and contrast verification.
4. Tab through the page with the keyboard only.
5. Scan the output against the §7 blacklist.
6. Fix, then re-check. Do at most 3 rounds, then report what remains.

---

## 12. Final QA gate and review scoring

All must pass for delivery. In Review mode, score each 0-2 and list the fixes.

- [ ] Squint test passes; one clear focal point per screen
- [ ] No §7 blacklist item remains
- [ ] <= 2 type families; scale respected; no values outside tokens
- [ ] Contrast verified; keyboard run-through works; focus visible everywhere
- [ ] All states exist (hover / focus / active / disabled / loading / empty / error)
- [ ] No overflow or awkward gaps from 320px to 1536px
- [ ] Reduced motion honoured; no layout shift; images sized
- [ ] Copy is specific and real, free of buzzwords and placeholders
- [ ] Signature idea is visible within 5 seconds
- [ ] A senior designer would sign this under their own name

---

## 13. Output to the user

Return the built files or changes, then at most 5 lines: the concept, the type and colour system chosen, what was removed or replaced, the dial settings, and open decisions (missing real assets or content). No long explanations.
