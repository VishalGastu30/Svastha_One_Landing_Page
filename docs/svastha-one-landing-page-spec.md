# Svastha One: Landing Page Build Spec

**For:** the founders (to understand and review) and the coding agent (to build it).
**Goal:** one polished, white-theme landing page that explains Svastha One to dental clinic owners, lets them build and price their own plan in an interactive cart, and sends the plan to them and to us by email.
**Not for clinics' patients.** This is our company website.

> Read Sections 1 and 2 first. They are the rules. Everything else follows from them.
> Placeholders look like `{{THIS}}`. The founders must fill them before launch (list in Section 17).

---

## 1. What we are building (context for the agent)

**Svastha One** is a flat-fee software service for dental clinics in India. One monthly price per branch. No commission per patient, ever.

**The problem we solve**
- Patients start treatments with several visits (like a root canal), skip the later visits, and the treatment never finishes.
- Routine recalls (6-month cleaning, check-up) are forgotten, so patients return years later with bigger problems.
- The front desk juggles phone calls, paper, WhatsApp photos and calculators. The owner cannot see how the clinic is really doing.

**What we sell (four plans and add-ons)**
| Name | One line |
|---|---|
| **Core** | Runs the clinic day to day: booking and queue, records, dentist notes, billing and expenses, owner dashboard for all branches, WhatsApp confirmation and reminder. |
| **Retain** (recommended) | Everything in Core, plus follow-ups, recalls, a "call today" list, after-treatment message, a WhatsApp text receptionist, and a recovered-revenue report. |
| **Discover** (add-on) | A factual website and Google profile upkeep. |
| **Studio** (add-on) | Instagram and YouTube content, priced by custom quote. |

**Who visits:** dental clinic owners and dentists (often busy, on a phone, not very technical).
**What we want them to do:** (1) build a plan in the cart and send it to us, or (2) contact us.

---

## 2. Hard rules (the agent must follow these)

1. **White theme only.** No dark mode, no theme toggle. Set `color-scheme: light`.
2. **One page.** Sections scroll on a single page. Only legal pages (`/privacy`, `/terms`) are separate.
3. **No testimonials, no fake logos, no fake numbers, no fake faces.** We have no clients yet. Never invent a statistic or a customer.
4. **No false urgency.** No fake countdown timers, no "only 2 left!" unless it is true. The founding offer counter must come from a real value in config (Section 8.4).
5. **No drip pricing.** Always show the price **before GST** and **with GST**. The total in the cart must match the price sheet exactly.
6. **No health claims and no results promises.** Do not say "guaranteed", "best", "No. 1", or promise revenue or patient numbers. Say "results vary by clinic".
7. **No medical advice anywhere.** Our WhatsApp receptionist answers timings, fees and bookings only. Say so on the page.
8. **Real data only in mockups.** Sample screens must say "Sample data". No real patient names.
9. **Checkout is a request, not a payment.** At launch we take no money. The button sends the plan to us and to the clinic. Labels must say "Send my plan" or "Request this plan", never "Pay now".
10. **Server recalculates every price.** Never trust totals sent from the browser.
11. **Privacy first.** Collect only what the form needs. Ask consent before storing details. No personal data in `localStorage`.
12. **Accessible and fast.** WCAG AA contrast, full keyboard use, works well on a cheap Android phone.

> **Note on the architecture picture.** We use its structure (hero, problem, value, transformation, second call-to-action, footer). We do **not** copy its pressure tactics like "make saying no feel stupid". Our tone is calm, clear and honest.

---

## 3. Picture to page: how each section maps

| # | Picture section | What we do | Job on our page |
|---|---|---|---|
| 1 | Hero | **Keep.** Eyebrow, headline, subheadline, CTA, trust signals | Get them to scroll to pricing or contact |
| 2 | Success (conditional) | **Keep** as the post-checkout and post-contact confirmation | Reassure them, tell them what happens next |
| 3 | Problem-Agitate | **Keep.** 3 problems, then a personal line | Make the current way feel costly |
| 4 | Value stack | **Adapt** into "What you get" plus the **interactive pricing cart** | Show value, then let them build their own price |
| 5 | Social proof | **Skip for now** (no clients yet). Replace with a small "Our promises" strip | Build trust without fake proof |
| 6 | Transformation | **Keep**, 4 honest stages (no "10x") | Make the outcome feel real |
| 7 | Secondary CTA | **Keep**, but no avatar stack (no fake faces). Use icons | Catch people who scrolled past |
| 8 | Footer | **Keep** | Look like a real company |
| + | New | Sticky navbar, FAQ, Contact section | Answer doubts, give a way to talk to us |

**Final section order:**
1. Navbar (sticky, glass)
2. Hero
3. Problem
4. What you get
5. Pricing and cart
6. Our promises (replaces social proof)
7. Transformation ("What to expect")
8. FAQ
9. Secondary CTA
10. Contact
11. Footer
(+ Success state, which appears after checkout or contact)

---

## 4. Tech stack and project setup

Use the latest stable versions. Check current docs before installing.

| Need | Choice |
|---|---|
| Framework | **Next.js** (App Router) with **TypeScript** |
| Styling | **Tailwind CSS** plus CSS variables for design tokens |
| Motion | **Framer Motion** (respect `prefers-reduced-motion`) |
| Icons | **lucide-react** |
| Validation | **zod** (same schema on client and server) |
| Forms | **react-hook-form** with the zod resolver |
| Email | See Section 10 (Resend preferred) |
| Hosting | **Vercel** (free plan is enough to start) |
| Fonts | `next/font`: **Manrope** (headings), **Inter** (body) |

**Folder structure**
```
/app
  layout.tsx            fonts, metadata, light theme
  page.tsx              assembles all sections
  /privacy/page.tsx     placeholder legal page
  /terms/page.tsx       placeholder legal page
  /api/checkout/route.ts
  /api/contact/route.ts
/components
  /sections             Hero, Problem, WhatYouGet, Pricing, Promises, Expect, Faq, FinalCta, Contact, Footer
  /cart                 BranchStepper, PlanPicker, CycleToggle, AddOns, Extras, Summary, CheckoutModal, Success
  /ui                   GlassCard, NeuButton, NeuToggle, NeuStepper, Badge, Reveal, AuroraBackground
/lib
  pricing.config.ts     all prices and offer settings (single source of truth)
  pricing.ts            computeCart() pure function
  pricing.test.ts       test vectors from Section 8.6
  emails.ts             email templates
  validators.ts         zod schemas
  format.ts             rupee formatting
/public                 logo, og-image, favicon
```

**Environment variables** (`.env.local`, never commit)
```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
MAIL_FROM=
MAIL_TO_TEAM=              # comma separated, both founders
RESEND_API_KEY=
```

**Build order (milestones)**
1. Scaffold, design tokens, fonts, background, navbar, footer
2. Static sections with real copy (Sections 6 and 11)
3. Pricing engine and tests (Section 8)
4. Cart UI wired to the engine (Section 9)
5. Checkout and contact APIs with emails (Section 10)
6. Success states, polish, motion, accessibility, performance
7. SEO, legal placeholders, deploy

---

## 5. Design system (white theme, glassmorphism and neumorphism)

### 5.1 The look in one sentence
A bright, airy, premium health-tech page: soft pastel light behind frosted-glass cards, with soft raised "pill" controls for the interactive bits. Calm, clean, trustworthy. Not flashy.

### 5.2 How the two styles are used
- **Glassmorphism** is for **containers**: navbar, cards, the cart summary, the checkout modal.
- **Neumorphism** is for **controls**: the monthly/yearly toggle, branch stepper, option buttons, the pressed state.
- Glass **needs colour behind it** to be visible on white. So the page has soft blurred colour blobs ("aurora") behind the content.
- Do not use both styles on the same element.

### 5.3 Colour tokens
```css
:root {
  color-scheme: light;

  --bg: #F6F8FB;            /* page background */
  --surface: #FFFFFF;
  --ink: #0B1B2B;           /* main text */
  --ink-2: #3B4A5C;         /* secondary text */
  --muted: #5B6B7D;         /* small text (AA on white) */
  --line: rgba(15, 35, 60, 0.08);

  --primary: #0A7F72;       /* buttons with white text (AA) */
  --primary-hover: #086A5F;
  --primary-soft: #E6F7F4;
  --accent: #3B82F6;        /* links, highlights */
  --lavender: #A78BFA;      /* aurora only */
  --sky: #7DD3FC;           /* aurora only */
  --mint: #6EE7B7;          /* aurora only */

  --offer: #B45309;         /* founding offer text */
  --offer-soft: #FEF3C7;    /* founding offer chip */
  --success: #15803D;
  --error: #B91C1C;

  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-sm: 12px;
}
```

### 5.4 Glass recipe
```css
.glass {
  background: linear-gradient(135deg, rgba(255,255,255,.74), rgba(255,255,255,.50));
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid rgba(255,255,255,.85);
  box-shadow: 0 10px 34px rgba(31,60,100,.10), inset 0 1px 0 rgba(255,255,255,.95);
  border-radius: var(--radius-lg);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: rgba(255,255,255,.94); }
}
```
- Text on glass must still pass AA contrast. If in doubt, make the glass more opaque.
- On small or slow phones, reduce blur to about 10px and limit stacked blurred layers.

### 5.5 Neumorphism recipe
```css
.neu {
  background: #EEF2F7;
  border-radius: var(--radius-md);
  box-shadow: 8px 8px 18px rgba(163,177,198,.45), -8px -8px 18px rgba(255,255,255,.95);
}
.neu:active, .neu[aria-pressed="true"], .neu[aria-checked="true"] {
  box-shadow: inset 6px 6px 12px rgba(163,177,198,.45), inset -6px -6px 12px rgba(255,255,255,.95);
}
```
- Neumorphism has weak contrast by nature. So every control also needs: a **text label**, a **visible focus ring** (2px `--primary` outline with offset), and a **non-shadow selected state** (a check icon or a primary-colour dot).

### 5.6 Aurora background
- 3 to 4 large blurred circles (`--sky`, `--mint`, `--lavender`) at 30 to 40% opacity, positioned behind the hero and pricing sections.
- Very slow drift (20 to 40 seconds loop). Static when `prefers-reduced-motion`.
- Subtle noise or dot grid overlay at 3% opacity is allowed.

### 5.7 Typography
- Headings: Manrope, 700 to 800, tight tracking. Hero headline: 48 to 72px desktop, 36 to 44px mobile.
- Body: Inter, 16 to 18px, line height 1.6.
- Prices: Manrope, tabular numbers (`font-variant-numeric: tabular-nums`).

### 5.8 Motion (keep it elegant)
- Sections fade up on scroll (once). 12 to 24px travel, 400 to 600ms ease-out.
- Hero headline reveals word by word.
- Cards lift 4px on hover with a soft shadow.
- Cart totals **count up or down smoothly** when they change (about 400ms).
- The monthly/yearly toggle knob slides with a spring.
- Everything off or reduced when `prefers-reduced-motion: reduce`.

### 5.9 Layout
- Max content width 1200px. 12-column grid. Generous spacing (sections 96 to 140px tall padding on desktop, 64 to 80px on mobile).
- Mobile first. Test at 360px, 390px, 768px, 1024px, 1440px.

---

## 6. Section by section (layout and copy)

All copy below is final unless the founders change it. Use it as written.

### 6.1 Navbar (sticky, glass)
- Left: logo `{{LOGO}}` and "Svastha One".
- Links: What you get, Pricing, FAQ, Contact.
- Right: primary button **"Build your plan"** (scrolls to pricing).
- Mobile: logo plus a menu button that opens a glass sheet.
- On scroll: shrinks slightly and gains a soft shadow.

### 6.2 Hero
- **Eyebrow:** `For dental clinics in India`
- **Headline:** `Stop losing patients between visits.`
- **Subheadline:** `Svastha One is the all-in-one front desk for your clinic: booking, records, billing and WhatsApp follow-ups in one place. We set it up and move your data for free.`
- **Primary CTA:** `Build your plan` (scrolls to pricing)
- **Secondary CTA:** `Talk to us` (scrolls to contact)
- **Trust signals (row of 4 small glass chips with icons):**
  - `Flat monthly fee`
  - `No commission per patient`
  - `Setup and data move included`
  - `14-day free trial`
- **Visual (right side on desktop, below on mobile):** a floating glass "dashboard" mockup built in HTML/CSS/SVG. Show: today's appointments, a "Call today" list, and a small "Recovered revenue" card. Label it **"Sample data"**. Layered with a gentle float animation and a small phone mockup showing a WhatsApp reminder.
- **Job:** get them to scroll or click.

### 6.3 Problem (3 cards, then a personal line)
**Section title:** `Sound familiar?`

1. **The root canal that stops at visit one**
   Treatments with two or three visits often stop after the first. The patient doesn't return, the treatment stays unfinished, and nobody at the front desk notices until it's too late.
2. **The six-month cleaning nobody reminds**
   Recalls depend on someone remembering. Busy weeks pass, the list gets skipped, and patients come back years later with a bigger problem.
3. **A front desk juggling five things**
   Phone calls, a paper register, prescriptions in WhatsApp photos, bills on a calculator. Records are everywhere, and you can't see how the clinic is really doing.

**Personal transition (large text, centered):**
`You became a dentist to treat patients, not to chase them.`
Below it, a small down arrow and: `Here's what changes.`

- Each card has an icon, a glass surface, and a gentle hover lift.

### 6.4 What you get
**Section title:** `Everything your front desk needs, in one place`
**Sub:** `Start with Core. Add what you need as you grow.`

A bento grid with four glass cards (stacked on mobile):

1. **Core: Run the clinic**
   Booking and queue, patient records, dentist notes, billing and expenses, owner dashboard across all branches, WhatsApp confirmation and reminder.
2. **Retain: Bring patients back** (highlighted, "Recommended" badge)
   Follow-ups for multi-visit treatments, check-up and cleaning recalls, a "Call today" list, an after-treatment message, a WhatsApp receptionist, and a recovered-revenue report.
3. **Discover: Be found online**
   A simple, factual website and Google profile upkeep.
4. **Studio: Tell your story**
   Instagram and YouTube content made by our team, approved by your dentist before posting.

**Below the grid, a wide glass strip: "Free with every plan"**
- Setup done for you
- Your old data moved in (up to about 3,000 patients from one old software)
- 14-day free trial with sample data
- Cancel any time after 3 months

**Small honest note under the grid:** `Our websites and content stay factual: no testimonials, no before/after photos, no "best dentist" claims. We build to stay within dental advertising guidelines.` (Founders: have a lawyer or dentist confirm this wording before launch.)

### 6.5 Pricing and cart
Full spec in Sections 7 to 9. This is the heart of the page.
- **Title:** `Build your plan`
- **Sub:** `Pick your plan, add what you need, and see your price instantly. No surprises: GST is shown upfront.`

### 6.6 Our promises (replaces social proof)
**Title:** `Our promises`
Four glass tiles in a row:
1. **Flat fee.** One price per branch. No commission per patient, ever.
2. **Your data is yours.** You can download it any time. (Only publish if this is built before launch.)
3. **Dentist in control.** Anything clinical on your website or social pages goes live only after your dentist approves it.
4. **No pressure.** 14-day free trial. Cancel any time after 3 months.

### 6.7 Transformation: what to expect
**Title:** `What to expect`
Four stages on a horizontal timeline (vertical on mobile). Each is a glass card with a glowing node.

1. **Day 1: Quick win.** Your clinic is set up and your old data is moved in. The front desk books in minutes. Patients start getting confirmations and reminders.
2. **Month 1: A new habit.** Follow-ups run by themselves. Your "Call today" list tells staff exactly who to ring.
3. **Month 3: Proof.** Your recovered-revenue report shows how many patients came back after a reminder.
4. **Month 6 and on: Advantage.** Recalls cycle around automatically. With Discover, new patients find a clean website and a correct Google profile.

**Fine print under the timeline:** `Results vary by clinic. We don't promise specific numbers.`

### 6.8 FAQ (accordion, glass)
Use these questions and answers. Founders must check every answer is true on launch day.

1. **Is Svastha One software or an agency?**
   Software. The product does the recurring work, so we don't need a person for each clinic. We do the setup for you.
2. **Do you take a commission on patients?**
   No. Never. You pay one flat monthly fee per branch.
3. **What happens to my existing data?**
   We move what your old software lets us export, up to about 3,000 patients, free. Bigger or messier data is quoted separately. Some old software locks data in, so we confirm what's possible before we start.
4. **How do WhatsApp messages work, and what do they cost?**
   Each branch includes 1,000 WhatsApp messages a month. After that, you pay a small per-message rate. Reminder-type messages are cheaper than promotional-type messages. We'll show the rates before you start.
5. **Does the receptionist give medical advice?**
   No. It answers timings, fees and bookings, and hands everything else to your staff.
6. **Can I cancel?**
   There's a 3-month minimum. After that, cancel any time. If you pay yearly, you pay for 10 months and get 12.
7. **What is the founding clinic offer?**
   The first 10 clinics get a lower price on their first branch, locked for 12 months. We confirm availability when you send your plan.
8. **Is GST included?**
   Prices are shown before GST and with 18% GST, so you always see both.
9. **Can I use different plans for different branches?**
   Yes. Choose Core or Retain for each branch in the cart.
10. **Is my patients' data safe?**
    We collect only what's needed, ask for patient consent, store data securely, and let you download it. (Founders: only publish what is true. Confirm hosting, encryption and backups are in place first.)
11. **Can I try it first?**
    Yes. 14 days free, with sample data. We move your real data only after you decide to go ahead.

### 6.9 Secondary CTA
- Glass banner with a soft gradient edge.
- **Headline (a question):** `Ready to stop losing follow-ups?`
- **Button:** `Yes, show me my plan` (scrolls to pricing)
- Secondary text link: `Or talk to us first`
- Instead of an avatar stack: a row of four small icons (calendar, WhatsApp, receipt, chart) to hint at the product.

### 6.10 Contact
**Title:** `Talk to us`
**Sub:** `Questions, a custom need, or more than 10 branches? Write to us and we'll get back within one working day.` (Change "one working day" only if the founders can really keep that promise.)

- Left: glass card with the form.
- Right: contact details: email `{{CONTACT_EMAIL}}`, WhatsApp button `{{WHATSAPP_NUMBER}}` (opens `wa.me` link with a prefilled message), working hours `{{HOURS}}`.
- **Form fields:** Name, Clinic name, Phone, Email, City, Number of branches (optional), Message, consent checkbox.
- On success: show the Success state (Section 9.7).

### 6.11 Footer
- Logo and one line: `The front desk for dental clinics.`
- Nav: What you get, Pricing, FAQ, Contact
- Legal: Privacy, Terms
- Social: `{{INSTAGRAM}}`, `{{LINKEDIN}}`, `{{YOUTUBE}}` (only icons for accounts that exist)
- Company details: `{{COMPANY_LEGAL_NAME}}`, `{{ADDRESS}}`, `GSTIN: {{GSTIN}}` (add when registered)
- Copyright: `© 2026 Svastha One`
- **Job:** look like a real, legitimate company.

---

## 7. The price data (single source of truth)

All amounts are **rupees, before GST**, whole numbers. Put these in `lib/pricing.config.ts`. Nothing else in the code may hard-code a price.

```ts
export const GST_RATE = 0.18;
export const YEARLY_MONTHS_PAID = 10;   // pay 10, get 12

export const PLANS = {
  core:   { name: 'Core',   regular: [4999, 3299, 2799], founding: 3999 },
  retain: { name: 'Retain', regular: [5499, 3799, 3299], founding: 4499 },
} as const;
// regular[0] = 1st branch, regular[1] = 2nd branch, regular[2] = 3rd branch and more

export const FOUNDING = {
  enabled: true,
  totalSpots: 10,
  takenSpots: 0,            // founders update this by hand and redeploy
  appliesTo: 'first-branch-only',
  lockedMonths: 12,
};

export const DISCOVER = {
  buildOneTime: 3999,
  upkeepMonthlyAfterYear1: 499,   // first 12 months upkeep is free
};

export const EXTRAS = {          // per month
  doctor: 499,                   // each doctor beyond 2
  staff: 149,                    // each login beyond 5
  storagePack50gb: 199,
};

export const LIMITS = { maxBranches: 10, maxExtras: 20 };
```

**Not in the cart (shown only as text):**
- WhatsApp messages beyond 1,000 a month (usage based)
- Receptionist chats beyond the fair-use limit (usage based)
- Extra data move for big or messy data (quoted)
- Studio (custom quote)
- Voice receptionist (coming later; show a disabled "Coming later" tile)
- Domain name (billed at cost yearly; mention in a note under Discover)

---

## 8. Pricing engine

### 8.1 Rules
1. The cart always has **1 to 10 branches**. Each branch has a plan: `core` or `retain`.
2. Branch price depends on its **position**: 1st, 2nd, or 3rd and more.
3. **Founding offer** (if enabled and spots remain): replaces the price of **branch 1 only** with the founding price.
4. **Yearly cycle:** every recurring amount is multiplied by **10** (pay 10 months, get 12).
5. **Extras** follow the same cycle rule (monthly rate times 1, or times 10 if yearly).
6. **Discover** is a **one-time ₹3,999 per website**. The first 12 months of upkeep is free (so it adds ₹0 recurring in year 1). One website per branch at most.
7. **GST** is calculated on each subtotal, then rounded to the nearest rupee: `gst = Math.round(subtotal * 0.18)`. `total = subtotal + gst`.
8. The recurring part and the one-time part each get their own GST line.
9. **Studio** is a checkbox that adds "interested in Studio" to the request. It adds ₹0.
10. Only needs a website and no plan? Not supported in the cart. Show a small link: `Only need a website? Talk to us.`
11. More than 10 branches? Show: `10+ branches? Talk to us for a custom price.` and disable checkout.

### 8.2 Types
```ts
type PlanId = 'core' | 'retain';
type Cycle = 'monthly' | 'yearly';

interface CartInput {
  branches: PlanId[];          // length 1..10
  cycle: Cycle;
  founding: boolean;           // customer wants the offer
  discoverCount: number;       // 0..branches.length
  studioInterest: boolean;
  extras: { doctors: number; staff: number; storagePacks: number };
}
```

### 8.3 `computeCart(input, foundingAvailable)` must return
```ts
{
  recurringLines: { label: string; qty: number; unit: number; amount: number;
                    regularAmount?: number }[],   // regularAmount shown struck through when the offer applies
  recurringSubtotal: number, recurringGst: number, recurringTotal: number,
  oneTimeLines: { label: string; qty: number; unit: number; amount: number }[],
  oneTimeSubtotal: number, oneTimeGst: number, oneTimeTotal: number,
  firstInvoiceTotal: number,            // recurringTotal + oneTimeTotal
  monthlyEquivalent: number | null,     // yearly only: recurringSubtotal / 12, rounded
  offerApplied: boolean,
  offerSavings: number,                 // for the chosen cycle, before GST
  yearlySavings: number | null,         // 2 free months, before GST
  notes: string[]
}
```

### 8.4 Founding offer availability
- `foundingAvailable = FOUNDING.enabled && FOUNDING.totalSpots - FOUNDING.takenSpots > 0`.
- The UI shows `{left} of {total} founding spots left` **only** when it is true.
- When it reaches 0, the offer banner disappears and prices go back to regular.
- A request does **not** reserve a spot. Say so: `We confirm your founding spot when we reply.`
- The server checks availability again when the request arrives (Section 10).

### 8.5 Pseudo-code
```ts
export function computeCart(input: CartInput, foundingAvailable: boolean) {
  const mult = input.cycle === 'yearly' ? YEARLY_MONTHS_PAID : 1;
  const useOffer = input.founding && foundingAvailable;

  const recurringLines = input.branches.map((plan, i) => {
    const regular = PLANS[plan].regular[Math.min(i, 2)];
    const isFounding = useOffer && i === 0;
    const unit = isFounding ? PLANS[plan].founding : regular;
    return {
      label: `Branch ${i + 1}: ${PLANS[plan].name}${isFounding ? ' (founding)' : ''}`,
      qty: 1, unit, amount: unit * mult,
      regularAmount: isFounding ? regular * mult : undefined,
    };
  });
  // add extras lines: qty * rate * mult (skip when qty is 0)
  // recurringSubtotal = sum(amount); recurringGst = Math.round(recurringSubtotal * GST_RATE)
  // oneTime: Discover = discoverCount * 3999; same GST rule
  // offerSavings = sum(regularAmount - amount) over lines that have regularAmount
  // yearlySavings (yearly only) = 2 * monthly recurringSubtotal-before-extras-multiplier
  //   i.e. (recurringSubtotal / 10) * 2
  // monthlyEquivalent (yearly only) = Math.round(recurringSubtotal / 12)
}
```

### 8.6 Test vectors (all must pass)
| Case | Subtotal | GST | Total |
|---|---|---|---|
| 1 branch, Core, monthly | 4,999 | 900 | **5,899** |
| 1 branch, Retain, monthly | 5,499 | 990 | **6,489** |
| 1 branch, Core, monthly, founding | 3,999 | 720 | **4,719** |
| 1 branch, Retain, monthly, founding | 4,499 | 810 | **5,309** |
| 2 branches, Retain + Retain, monthly | 9,298 | 1,674 | **10,972** |
| 2 branches, Retain + Retain, monthly, founding | 8,298 | 1,494 | **9,792** |
| 3 branches, Retain x3, monthly | 12,597 | 2,267 | **14,864** |
| 1 branch, Core, yearly | 49,990 | 8,998 | **58,988** |
| 1 branch, Retain, yearly | 54,990 | 9,898 | **64,888** |
| 1 branch, Retain, yearly, founding | 44,990 | 8,098 | **53,088** |
| 2 branches, Retain, yearly, founding | 82,980 | 14,936 | **97,916** |
| Discover x1 (one-time) | 3,999 | 720 | **4,719** |
| 1 Retain branch + 1 extra doctor, monthly | 5,998 | 1,080 | **7,078** |

Also test: branch count 0 and 11 rejected, `discoverCount` larger than branches rejected, negative extras rejected, founding requested while spots are 0 (offer not applied).

---

## 9. Pricing and cart: UI spec

### 9.1 Layout
- **Desktop:** two columns. Left (about 65%): the steps. Right (about 35%): a **sticky glass summary panel**.
- **Mobile:** single column. A **sticky bottom bar** shows `Total ₹X · View plan`. Tapping it opens the summary as a glass bottom sheet.

```
DESKTOP
+-------------------------------------+--------------------+
| 1. Branches   [ - 2 + ]             |  YOUR PLAN         |
| 2. Plan per branch                  |  Branch 1 Retain   |
|    Branch 1 [Core | Retain*]        |  Branch 2 Retain   |
|    Branch 2 [Core | Retain*]        |  Offer applied     |
| 3. Billing    [Monthly | Yearly]     |  Subtotal          |
| 4. Add-ons    Discover / Studio      |  GST 18%           |
| 5. Extras     doctors / logins / GB  |  TOTAL  ₹ 9,792    |
|                                     |  [Send my plan]    |
+-------------------------------------+--------------------+
```

### 9.2 Step 1: Branches
- Neumorphic stepper (minus, number, plus). Range 1 to 10. Default 1.
- Under it, small text: `Owner dashboard for all your branches is included.`
- At 10, the plus button is disabled and a note shows: `More than 10? Talk to us.`

### 9.3 Step 2: Plan per branch
- For each branch, a row with the branch name and two selectable glass cards: **Core** and **Retain**. Retain is selected by default and has a "Recommended" badge.
- Each card shows: price **before GST** (big), "per month + GST" (small), price **with GST** (small, muted), and 3 key bullets. A "See everything included" link opens a glass comparison drawer (the Core vs Retain feature lists from Part 2 of the price sheet).
- The price shown on each card is **that branch's price** (1st, 2nd, 3rd and more).
- A header button: **"Apply Retain to all branches"**.
- The selected state shows a check icon and a primary-colour ring (not only shadow).

### 9.4 Step 3: Billing cycle
- Neumorphic **Monthly | Yearly** toggle (radio group semantics).
- Yearly shows a pill: `Pay 10 months, get 12`.
- When Yearly is on, show the saving in the summary: `You save ₹X (2 months free)`.

### 9.5 Step 4: Add-ons (cart style tiles)
Each tile has an image-free icon, a short description, a price, and an **Add** button that toggles to **Added** (with a check).

1. **Discover: website and Google profile**
   - `₹3,999 one time + GST per website`
   - `Hosting, small changes and Google profile upkeep free for the first 12 months. Then ₹499 + GST a month.`
   - Quantity stepper (0 to number of branches), labelled `Websites`.
   - Small note: `Domain name billed at cost yearly.`
2. **Studio: Instagram and YouTube content**
   - `Custom price after a short chat. Minimum 3 months.`
   - Toggle: `I'm interested`. Adds ₹0 and passes the interest to us.
3. **Voice receptionist**
   - Disabled tile with a `Coming later` badge. No price.

### 9.6 Step 5: Extras (collapsed accordion, "Need more? Add extras")
- Extra doctors (₹499 + GST a month each, beyond 2 per branch)
- Extra staff logins (₹149 + GST a month each, beyond 5 per branch)
- Extra storage (₹199 + GST a month per 50 GB)
- Steppers from 0 to 20. A line under the accordion: `WhatsApp messages beyond 1,000 a month are billed at a small per-message rate.`

### 9.7 Summary panel
Order of content:
1. Title `Your plan` and an edit hint.
2. **Recurring lines:** one row per branch and extra. Show the struck-through regular price next to the founding price.
3. **Offer chip (amber glass):** `Founding clinic offer applied: you save ₹X`. Under it: `{left} of {total} spots left. Confirmed when we reply.` Show only when true.
4. Subtotal, `GST (18%)`, then **Total per month** (or **Total for the year**, with `about ₹X a month`).
5. **One-time section** (only if Discover chosen): lines, GST, total.
6. A bold line: `Estimated first invoice: ₹X`.
7. Small text: `14-day free trial. 3-month minimum, then cancel any time. Final prices confirmed when we reply.`
8. Primary button: **`Send my plan`**. Under it a text link: `Questions? Talk to us.`

Totals animate when values change. Use `aria-live="polite"` on the total so screen readers hear changes.

### 9.8 Checkout modal (glass)
Opens when `Send my plan` is pressed. Shows a short read-only recap, then the form:

| Field | Rule |
|---|---|
| Your name | required, 2 to 80 characters |
| Clinic name | required, 2 to 120 characters |
| Phone | required, Indian mobile (10 digits, optional +91) |
| Email | required, valid email |
| City | required |
| Anything else we should know? | optional, up to 500 characters |
| Consent checkbox | required: `I agree that Svastha One may contact me about this request and store these details. See Privacy.` |

- Hidden honeypot field (bots fill it, humans don't).
- Submit button shows a spinner. Disable while sending.
- Errors appear inline under each field and in a summary at the top. Keep the form values on error.

### 9.9 Success state (picture section 2, conditional)
Replaces the modal content after success:
- Animated check mark (draw-on SVG).
- **Title:** `Your plan is on its way`
- **Text:** `We've emailed a copy to {email}. Your reference is {SVO-XXXX}.`
- **What happens next** (numbered list):
  1. We'll reply within `{{RESPONSE_TIME}}` to confirm your plan and your founding spot, if you chose it.
  2. We set up a 14-day free trial with sample data.
  3. When you're happy, we move your real data in.
  4. You get a GST invoice. Cancel any time after 3 months.
- Buttons: `Back to the page` and `Download my summary` (optional: print-friendly view).
- The same component, with different text, is used after the Contact form.

### 9.10 Nice-to-have
- Cart state in the URL (`?b=2&p=retain,core&c=yearly&d=1`) so a plan can be shared. **No personal data in the URL.**
- Keep cart state (not personal data) in `sessionStorage` so a refresh doesn't lose it.

---

## 10. APIs and email

### 10.1 `POST /api/checkout`
**Body**
```json
{
  "cart": { "branches": ["retain","core"], "cycle": "yearly", "founding": true,
            "discoverCount": 1, "studioInterest": false,
            "extras": { "doctors": 0, "staff": 0, "storagePacks": 0 } },
  "contact": { "name": "", "clinic": "", "phone": "", "email": "", "city": "", "notes": "" },
  "consent": true,
  "hp": "",
  "startedAt": 0
}
```
**Server steps**
1. Validate with zod. Reject if `hp` is filled or if the form was submitted in under 3 seconds (`startedAt`).
2. Rate limit: about 5 requests per IP per 10 minutes.
3. Check founding availability. If requested but spots are 0, return `409` with a clear message and the recalculated totals so the page can update.
4. **Recompute** all totals with `computeCart`. Ignore any totals from the browser.
5. Create a reference: `SVO-YYMMDD-XXXX` (4 random letters or digits).
6. Send **two emails** (Section 10.3).
7. Return `{ ok: true, reference }`. If email sending fails, return `500` with a friendly message, and keep the user's data on screen.

### 10.2 `POST /api/contact`
Same protections. Sends an email to the team and a short auto-reply to the visitor. Returns `{ ok: true, reference }`.

### 10.3 Emails
**Provider options (pick one, confirm current free limits first)**
- **Option A (preferred): Resend.** You verify your own domain and send from `hello@yourdomain`. Best deliverability.
- **Option B (quick start): Nodemailer with Gmail SMTP** using an app password. Works without a domain, but emails come from a Gmail address, and there are daily limits. Fine for the first weeks.
- Keep the sending code behind one function `sendMail()` so switching later takes minutes.

**Email 1: to the clinic**
- To: clinic email. Reply-To: `MAIL_TO_TEAM`.
- Subject: `Your Svastha One plan ({reference})`
- Body: greeting by name, the plan summary table (lines, subtotal, GST, total, one-time lines), offer line if applied, the "what happens next" list, the 14-day trial and 3-month minimum, and our contact details.
- Footer line: `This is a summary of the plan you requested, not an invoice. Final prices are confirmed when we reply.`

**Email 2: to us (the copy)**
- To: `MAIL_TO_TEAM` (both founders). Reply-To: the clinic's email.
- Subject: `New plan request: {clinic} · {n} branch(es) · {cycle} · {reference}`
- Body: all contact details, the full plan table, `Founding offer requested: yes/no`, `Spots left before this request: N`, `Studio interest: yes/no`, notes, timestamp, and a plain JSON block of the cart for debugging.

**Safety net:** if sending fails, also write the request to a fallback log (for example, append a row to a Google Sheet through an Apps Script webhook) so no request is ever lost.

### 10.4 Security
- No secrets in client code. `RESEND_API_KEY` and `MAIL_*` are server only.
- Escape all user text in the email HTML.
- Security headers via `next.config` (CSP, X-Frame-Options, Referrer-Policy).
- Optional: Cloudflare Turnstile on forms if spam appears.

---

## 11. Page copy details the agent should not change
- Plan names: **Core**, **Retain**, **Discover**, **Studio**. Spelled exactly.
- Product name: **Svastha One**.
- Tag line used in footer: `The front desk for dental clinics.`
- Always write `+ GST` next to a price that is before GST.
- Currency format: `₹4,999` using the Indian number system (`Intl.NumberFormat('en-IN')`).
- Plain, short sentences. No jargon, no hype words.

---

## 12. Accessibility checklist
- [ ] Contrast at least 4.5:1 for body text and 3:1 for large text, including text on glass
- [ ] All controls reachable and usable by keyboard (stepper, toggle, cards, accordion, modal)
- [ ] Visible focus ring on everything (2px primary outline, 2px offset)
- [ ] Toggle and plan cards use proper roles (`radiogroup`, `radio`), steppers have labels
- [ ] Modal traps focus, closes with Escape, returns focus to the trigger
- [ ] `aria-live="polite"` on the total
- [ ] Form errors linked with `aria-describedby`
- [ ] Skip to content link
- [ ] Touch targets at least 44 by 44px
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Meaning is never shown by colour or shadow alone

## 13. Performance checklist
- [ ] Lighthouse mobile: Performance 90 or more, Accessibility 95 or more, SEO 95 or more
- [ ] LCP under 2.5 seconds on a mid-range phone
- [ ] Fonts through `next/font`, no layout shift
- [ ] Hero mockup is HTML/SVG (no heavy images). Any images use `next/image`
- [ ] Sections below the fold load lazily
- [ ] Limit blurred layers on mobile. Provide a lighter style on low-end devices
- [ ] No large animation libraries beyond Framer Motion

## 14. SEO and sharing
- Title: `Svastha One | The front desk for dental clinics in India`
- Meta description: `Booking, records, billing and WhatsApp follow-ups for dental clinics. Flat monthly fee, no commission per patient. Build your plan online.`
- Open Graph image (1200x630, white theme, logo and headline) `{{OG_IMAGE}}`
- Favicon, `robots.txt`, `sitemap.xml`
- One `h1` (the hero headline). Logical `h2` for each section.
- `Organization` structured data (name, URL, logo, contact).

## 15. Analytics (privacy friendly, no personal data)
Track these events only: `plan_selected`, `cycle_toggled`, `addon_toggled`, `checkout_opened`, `checkout_submitted`, `contact_submitted`, `faq_opened`. Use a cookie-free tool (for example Plausible or Vercel Analytics). If cookies are ever added, add a consent banner first.

## 16. QA checklist before launch
- [ ] All 13 test vectors in Section 8.6 pass
- [ ] Offer appears and disappears correctly when `takenSpots` changes
- [ ] Both emails arrive, render well on mobile, and show matching numbers
- [ ] Send a request with spots at 0 and founding selected: handled gracefully
- [ ] Form errors, loading and failure states all look good
- [ ] Works at 360px width with the sticky bottom bar and bottom sheet
- [ ] Keyboard-only run through the whole cart and checkout
- [ ] No dark mode anywhere, even if the phone is in dark mode
- [ ] No placeholder text, `{{...}}`, or lorem ipsum left
- [ ] Privacy and Terms pages exist (placeholder text reviewed by a lawyer)
- [ ] Every claim on the page is true on launch day

## 17. What the founders must provide
| Item | Needed for |
|---|---|
| Logo (SVG) and brand colour if different | Navbar, emails, favicon |
| Domain name | Email sending, deployment |
| Contact email, WhatsApp number, working hours | Contact section |
| Company legal name, address, GSTIN (after registration) | Footer, invoices |
| Privacy and Terms text (lawyer reviewed) | Legal pages |
| Response time you can really promise | Success state, contact copy |
| Social links (only real ones) | Footer |
| Confirmation of every FAQ answer | FAQ |

## 18. Open questions (answer these and we'll update the spec)
1. Do you already own a domain, so we can use Resend?
2. Is **Discover one website per branch**, or one website for the whole owner? (The cart assumes per branch.)
3. Should **extras** also get "pay 10, get 12" on the yearly cycle? (The cart assumes yes.)
4. Do you want the founders' names and photos on the page, or the brand only?
5. When you start taking real payments (for example Razorpay), we can turn the checkout into a payment step. Until GST registration and invoicing are ready, it stays a request.

---

*Agent: start with Milestone 1 in Section 4. Do not add features outside this spec. If something is unclear, choose the simpler option and leave a short `// TODO(founders)` note.*
