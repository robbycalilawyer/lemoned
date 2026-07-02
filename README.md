# Lemoned

A single-page California lemon-law lead-capture funnel — complementary to
calilawyer.com. One job: qualify a car owner and capture the lead. It inherits
the house design system but leans playful, with a signature qualifier wizard
styled as a repair-order receipt.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 (tokens defined in `app/globals.css` `@theme`)
- Fonts via `next/font/google`: Hanken Grotesk (body), JetBrains Mono
  (figures), Bricolage Grotesque (display headlines)
- Static single page. No CMS, auth, database, or backend.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
```

## Lead submission

`ReceiptWizard` submits client-side to `NEXT_PUBLIC_LEAD_ENDPOINT`
(`LEAD_ENDPOINT` is the documented spec name / fallback). If unset, it shows the
success state and logs the payload to the console — no real service is wired up.
See `.env.example`.

## Placeholders for attorney review

Every factual or legal claim is wrapped in `[BRACKETS]` so it is greppable
before launch. Replace the phrasing inside the brackets once counsel signs off:

```bash
grep -rn "\[" lib/content.ts
```

Notable brackets: `[NO-COST PHRASING]`, `[TCPA CONSENT LANGUAGE]`,
`[ATTORNEY ADVERTISING DISCLAIMER]`, `[RELATIONSHIP DISCLOSURE]`,
`[BUYBACK AMOUNTS]`, `[REVIEW COUNT]`, `[STAR RATING]`, and the placeholder
phone number in `lib/content.ts`. No numbers were invented.

## Structure

```
app/            layout (fonts), globals.css (design tokens), page (assembly)
components/     MinimalHeader, Hero, ReceiptWizard, Button, Accordion,
                ProofBand, NoCostBand, StepList, StickyMobileCTA, Footer
lib/content.ts  all copy + bracketed placeholders in one place
```

## Accessibility

Built to WCAG 2.2 AA: visible 3px focus ring (ink on light, gold on dark,
2px offset, never removed), full keyboard operation of the wizard (arrow/enter
to advance, focus moves to each step, back always reachable), ≥44px touch
targets, visible labels, errors via `aria-describedby`, reduced-motion honored,
and gold is never used as body text on a light ground.
