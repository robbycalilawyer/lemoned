/**
 * Centralized copy for lemoned.com.
 *
 * Every factual or legal claim is wrapped in [BRACKETS] so it is trivially
 * greppable for attorney review before launch. Do not remove the brackets;
 * replace the phrasing inside them once counsel signs off.
 */

export const PHONE_DISPLAY = "(800) 555-0100"; // [PLACEHOLDER PHONE — confirm intake line]
export const PHONE_HREF = "tel:+18005550100"; // [PLACEHOLDER PHONE — confirm intake line]

export const BRAND = "Lemoned";

export const hero = {
  eyebrow: "California Lemon Law",
  headline: "Your car keeps breaking. That's the manufacturer's problem — not yours.",
  sub:
    "If a dealer has tried and failed to fix the same defect on your car, California law may entitle you to a refund, a replacement, or cash. Find out in four quick questions.",
  ctaPrimary: "Check my car in 60 seconds",
  ctaSecondary: "Or call and talk to a person",
  reassurance:
    "Free case check. No obligation. [NO-COST PHRASING — attorney to confirm final wording].",
};

export const noCostBand = {
  amountLabel: "$0",
  headline: "$0 to you — the manufacturer pays the fees",
  body:
    "Under California's lemon law, when a consumer prevails the manufacturer is responsible for paying the consumer's attorney fees and costs. [NO-COST PHRASING — attorney to confirm scope, exceptions, and final wording].",
};

export const proof = {
  heading: "Owners who stopped absorbing the cost",
  stats: [
    {
      figure: "[BUYBACK AMOUNTS]",
      label: "Recovered for a single owner in a recent buyback",
    },
    {
      figure: "[REVIEW COUNT]",
      label: "Verified client reviews",
    },
    {
      figure: "[STAR RATING]",
      label: "Average rating across platforms",
    },
  ],
  testimonials: [
    {
      quote:
        "Four trips to the dealer for the same transmission fault. I assumed I was stuck with it. [TESTIMONIAL — attorney to verify and obtain consent].",
      attribution: "[CLIENT NAME / INITIALS], [VEHICLE]",
    },
    {
      quote:
        "They handled the manufacturer so I didn't have to. [TESTIMONIAL — attorney to verify and obtain consent].",
      attribution: "[CLIENT NAME / INITIALS], [VEHICLE]",
    },
  ],
};

export const howItWorks = {
  heading: "How it works",
  steps: [
    {
      n: "01",
      title: "Tell us about the car",
      body: "Four questions — year/make/model, repair attempts, warranty, and how to reach you. Under a minute.",
    },
    {
      n: "02",
      title: "We review the repair history",
      body: "An attorney checks your repair orders against California's lemon law standards. [REVIEW PROCESS — attorney to confirm].",
    },
    {
      n: "03",
      title: "The manufacturer answers for it",
      body: "If you qualify, we pursue a buyback, replacement, or cash settlement — with the manufacturer on the hook for fees. [NO-COST PHRASING].",
    },
  ],
};

export const faq = {
  heading: "Questions people ask first",
  items: [
    {
      q: "What actually qualifies as a lemon in California?",
      a: "Generally, a vehicle may qualify if the manufacturer or its dealer could not repair a substantial defect after a reasonable number of attempts while under warranty. The specifics — how many attempts, how serious the defect, and the timelines — depend on your situation. [LEGAL STANDARD — attorney to confirm exact criteria].",
    },
    {
      q: "What does this cost me?",
      a: "Under California's lemon law, a prevailing consumer's attorney fees and costs are generally paid by the manufacturer, not the consumer. The case check on this page is free with no obligation. [NO-COST PHRASING — attorney to confirm scope and any exceptions].",
    },
    {
      q: "How long does a claim take?",
      a: "It varies with the manufacturer and the facts of your case. Some resolve in a few months; others take longer. We'll give you a realistic timeline after reviewing your repair history. [TIMELINE — attorney to confirm typical ranges].",
    },
    {
      q: "Does it matter if I leased instead of bought?",
      a: "Both purchased and leased vehicles may be covered. The wizard asks so we can point you in the right direction. [COVERAGE — attorney to confirm lease treatment].",
    },
  ],
};

export const wizard = {
  intro: "Case check",
  subhead: "Answers stay on your device until you choose to send them.",
  ro: "RO-", // repair-order prefix for the receipt flavor
  steps: {
    vehicle: {
      line: "Line 1 of 4",
      title: "The vehicle",
      help: "Start with the basics printed on your registration.",
    },
    repairs: {
      line: "Line 2 of 4",
      title: "Repair attempts",
      help: "How many times has a dealer tried to fix the same problem?",
    },
    status: {
      line: "Line 3 of 4",
      title: "Warranty & purchase",
      help: "This helps us apply the right part of the law.",
    },
    contact: {
      line: "Line 4 of 4",
      title: "Where to send the result",
      help: "An attorney will review and reach out. No obligation.",
    },
  },
  success: {
    title: "Case check submitted",
    body: "Thanks — your answers are in. An attorney will review your repair history and follow up. [RESPONSE TIME — attorney to confirm].",
    restart: "Start another case check",
  },
};

export const disclaimers = {
  tcpaConsent:
    "[TCPA CONSENT LANGUAGE] By checking this box, I agree that Lemoned and its affiliated attorneys may contact me at the phone number and email provided — including by autodialed calls and text messages — about my potential claim. Consent is not a condition of any service. Message and data rates may apply. Reply STOP to opt out.",
  attorneyAdvertising:
    "[ATTORNEY ADVERTISING DISCLAIMER] This website is attorney advertising. It does not constitute legal advice and does not create an attorney-client relationship. Prior results do not guarantee a similar outcome.",
  relationship:
    "[RELATIONSHIP DISCLOSURE] Lemoned is a case-intake site operated in association with calilawyer.com. Case handling and legal representation are provided by its affiliated attorneys.",
  noCost:
    "[NO-COST PHRASING] Statements about the manufacturer paying attorney fees describe California's lemon law fee-shifting provision for prevailing consumers and are subject to the facts of each case.",
  legalName:
    "[LAW FIRM LEGAL NAME], [BAR / LICENSE INFO], [ADDRESS]. © " +
    "[YEAR] Lemoned. All rights reserved.",
};

/** Vehicle picker data — kept small and static, no external service. */
export const CURRENT_YEAR = 2026;
export const YEARS: number[] = Array.from(
  { length: 25 },
  (_, i) => CURRENT_YEAR - i,
);

export const MAKES: string[] = [
  "Acura", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler",
  "Dodge", "Ford", "GMC", "Honda", "Hyundai", "Infiniti", "Jeep", "Kia",
  "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "Nissan",
  "Porsche", "Ram", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo",
  "Other",
];
