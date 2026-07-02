"use client";

import * as React from "react";
import { Button } from "./Button";
import {
  wizard,
  disclaimers,
  YEARS,
  MAKES,
  BRAND,
} from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Types & state                                                       */
/* ------------------------------------------------------------------ */

type Acquisition = "purchase" | "lease" | "";
type YesNo = "yes" | "no" | "";

type Answers = {
  year: string;
  make: string;
  model: string;
  mileage: string;
  repairAttempts: string;
  stillUnderWarranty: YesNo;
  acquisition: Acquisition;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};

const EMPTY: Answers = {
  year: "",
  make: "",
  model: "",
  mileage: "",
  repairAttempts: "",
  stillUnderWarranty: "",
  acquisition: "",
  name: "",
  email: "",
  phone: "",
  consent: false,
};

const STEP_KEYS = ["vehicle", "repairs", "status", "contact"] as const;
type StepKey = (typeof STEP_KEYS)[number];

type Status = "idle" | "submitting" | "success" | "error";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Deterministic-ish RO number from the year field, else a fixed placeholder. */
function roNumber(a: Answers): string {
  const base = (a.year || "0000").toString().slice(-2);
  const seed = (a.make.length * 37 + a.model.length * 11 + 104) % 9000;
  return `${wizard.ro}${base}${String(1000 + seed)}`;
}

function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function digits(v: string): string {
  return v.replace(/\D/g, "");
}

const REPAIR_OPTIONS = ["1", "2", "3", "4+"] as const;

/* ------------------------------------------------------------------ */
/* Small presentational pieces                                         */
/* ------------------------------------------------------------------ */

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-medium text-charcoal">
      <span aria-hidden="true" className="mr-1 font-bold text-ink">
        ✕
      </span>
      {msg}
    </p>
  );
}

const labelCls =
  "block text-sm font-semibold text-charcoal mb-1.5";
const inputCls =
  "w-full min-h-[44px] rounded-md border border-ink/25 bg-white px-3 py-2.5 " +
  "text-base text-ink placeholder:text-charcoal/50 " +
  "transition-colors duration-[var(--duration-fast)] " +
  "hover:border-ink/45 focus:border-ink focus:outline-none";

/** Segmented single-select rendered as an accessible radio group. */
function Segmented({
  legend,
  name,
  options,
  value,
  onChange,
  mono = false,
  describedBy,
}: {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  mono?: boolean;
  describedBy?: string;
}) {
  return (
    <fieldset aria-describedby={describedBy}>
      <legend className={labelCls}>{legend}</legend>
      <div
        role="radiogroup"
        aria-label={legend}
        className="flex flex-wrap gap-2"
      >
        {options.map((o) => {
          const selected = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={selected}
              name={name}
              onClick={() => onChange(o.value)}
              className={
                "min-h-[44px] min-w-[52px] rounded-md border px-4 py-2.5 font-semibold " +
                "transition-[background-color,color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] " +
                (mono ? "tabular text-lg " : "text-base ") +
                (selected
                  ? "border-ink bg-ink text-white "
                  : "border-ink/25 bg-white text-ink hover:border-ink hover:bg-ink/[0.04] active:bg-ink/[0.08]")
              }
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* Live case-summary receipt lines                                     */
/* ------------------------------------------------------------------ */

function SummaryLine({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="line-in flex items-baseline justify-between gap-3 border-b border-dashed border-ink/15 py-1.5">
      <span className="text-xs uppercase tracking-wide text-charcoal">
        {label}
      </span>
      <span
        className={
          "text-right text-sm font-semibold text-ink " +
          (mono ? "tabular" : "")
        }
      >
        {value}
      </span>
    </div>
  );
}

function CaseSummary({ a }: { a: Answers }) {
  const lines: { label: string; value: string; mono?: boolean }[] = [];

  const vehicle = [a.year, a.make, a.model].filter(Boolean).join(" ");
  if (vehicle) lines.push({ label: "Vehicle", value: vehicle });
  if (a.mileage)
    lines.push({
      label: "Odometer",
      value: `${Number(digits(a.mileage)).toLocaleString()} mi`,
      mono: true,
    });
  if (a.repairAttempts)
    lines.push({
      label: "Repair attempts",
      value: a.repairAttempts,
      mono: true,
    });
  if (a.stillUnderWarranty)
    lines.push({
      label: "Under warranty",
      value: a.stillUnderWarranty === "yes" ? "Yes" : "No",
    });
  if (a.acquisition)
    lines.push({
      label: "Acquired via",
      value: a.acquisition === "purchase" ? "Purchase" : "Lease",
    });
  if (a.name) lines.push({ label: "Contact", value: a.name });

  return (
    <section
      aria-live="polite"
      aria-label="Case summary"
      className="mt-6 rounded-md bg-paper/70 px-4 py-3"
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
          Case summary
        </h3>
        <span className="tabular text-xs text-charcoal">{roNumber(a)}</span>
      </div>
      {lines.length === 0 ? (
        <p className="py-1.5 text-sm text-charcoal">
          Line items appear here as you answer.
        </p>
      ) : (
        <div>
          {lines.map((l) => (
            <SummaryLine key={l.label} {...l} />
          ))}
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export function ReceiptWizard() {
  const [step, setStep] = React.useState(0);
  const [a, setA] = React.useState<Answers>(EMPTY);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<Status>("idle");
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const liveRef = React.useRef<HTMLParagraphElement>(null);

  const stepKey: StepKey = STEP_KEYS[step];
  const meta = wizard.steps[stepKey];

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    setA((prev) => ({ ...prev, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const next = { ...e };
      delete next[k];
      return next;
    });
  };

  /* Move focus to each new step's heading. */
  React.useEffect(() => {
    if (status === "success") return;
    headingRef.current?.focus();
  }, [step, status]);

  function validate(current: StepKey): Record<string, string> {
    const e: Record<string, string> = {};
    if (current === "vehicle") {
      if (!a.year) e.year = "Select the model year.";
      if (!a.make) e.make = "Select the make.";
      if (!a.model.trim()) e.model = "Enter the model.";
    }
    if (current === "repairs") {
      if (!a.repairAttempts)
        e.repairAttempts = "Choose how many repair attempts.";
    }
    if (current === "status") {
      if (!a.stillUnderWarranty)
        e.stillUnderWarranty = "Let us know about the warranty.";
      if (!a.acquisition)
        e.acquisition = "Tell us whether you bought or leased.";
    }
    if (current === "contact") {
      if (!a.name.trim()) e.name = "Enter your name.";
      if (!isEmail(a.email)) e.email = "Enter a valid email address.";
      if (digits(a.phone).length < 10)
        e.phone = "Enter a 10-digit phone number.";
      if (!a.consent) e.consent = "Consent is required to contact you.";
    }
    return e;
  }

  function goNext() {
    const e = validate(stepKey);
    if (Object.keys(e).length) {
      setErrors(e);
      if (liveRef.current)
        liveRef.current.textContent = "Please fix the highlighted fields.";
      return;
    }
    if (step < STEP_KEYS.length - 1) {
      setStep((s) => s + 1);
    } else {
      void submit();
    }
  }

  function goBack() {
    if (step > 0) setStep((s) => s - 1);
  }

  async function submit() {
    setStatus("submitting");
    const payload = {
      ...a,
      phone: digits(a.phone),
      ro: roNumber(a),
      source: "lemoned.com",
      submittedFrom: BRAND,
    };
    // Client-side only. NEXT_PUBLIC_LEAD_ENDPOINT is inlined at build time;
    // LEAD_ENDPOINT kept as a documented fallback name per spec.
    const endpoint =
      process.env.NEXT_PUBLIC_LEAD_ENDPOINT || process.env.LEAD_ENDPOINT;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Lead endpoint responded ${res.status}`);
      } else {
        // No endpoint configured: log the payload and show success.
        // eslint-disable-next-line no-console
        console.info("[lemoned] LEAD_ENDPOINT unset — payload:", payload);
      }
      setStatus("success");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[lemoned] submit failed:", err);
      setStatus("error");
    }
  }

  /* Wizard-level keyboard nav — ignore while typing in fields. */
  function onKeyDown(ev: React.KeyboardEvent<HTMLDivElement>) {
    const t = ev.target as HTMLElement;
    const typing = ["INPUT", "SELECT", "TEXTAREA"].includes(t.tagName);
    if (ev.key === "Enter" && !typing && t.tagName !== "BUTTON") {
      ev.preventDefault();
      goNext();
    } else if (ev.key === "Enter" && typing && t.tagName !== "TEXTAREA") {
      ev.preventDefault();
      goNext();
    } else if (ev.key === "ArrowRight" && !typing) {
      ev.preventDefault();
      goNext();
    } else if (ev.key === "ArrowLeft" && !typing) {
      ev.preventDefault();
      goBack();
    }
  }

  /* ---- Success state ---- */
  if (status === "success") {
    return (
      <div className="receipt-paper mx-auto max-w-md px-6 py-10 text-center shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]">
        <div
          aria-hidden="true"
          className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-gold"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 text-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 className="font-display text-2xl font-bold text-ink">
          {wizard.success.title}
        </h2>
        <p className="tabular mt-1 text-sm text-charcoal">{roNumber(a)}</p>
        <p className="mx-auto mt-3 max-w-sm text-base text-charcoal">
          {wizard.success.body}
        </p>
        <div className="mt-6">
          <Button
            variant="ghost"
            onClick={() => {
              setA(EMPTY);
              setErrors({});
              setStep(0);
              setStatus("idle");
            }}
          >
            {wizard.success.restart}
          </Button>
        </div>
      </div>
    );
  }

  const progressPct = ((step + 1) / STEP_KEYS.length) * 100;

  return (
    <div
      className="receipt-paper mx-auto max-w-md px-6 pb-8 pt-9 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]"
      onKeyDown={onKeyDown}
    >
      {/* Receipt header */}
      <div className="mb-5 border-b border-dashed border-ink/25 pb-4 text-center">
        <p className="font-display text-lg font-bold uppercase tracking-[0.2em] text-ink">
          {wizard.intro}
        </p>
        <p className="tabular mt-1 text-xs text-charcoal">
          {roNumber(a)} · {BRAND.toUpperCase()}
        </p>
      </div>

      {/* Progress */}
      <div className="mb-5">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="tabular text-xs font-semibold uppercase tracking-wide text-charcoal">
            {meta.line}
          </span>
          <span className="tabular text-xs text-charcoal">
            {Math.round(progressPct)}%
          </span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-pill bg-ink/10"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEP_KEYS.length}
          aria-valuenow={step + 1}
          aria-label={meta.line}
        >
          <div
            className="h-full rounded-pill bg-gold transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Step region */}
      <div role="group" aria-labelledby="wizard-step-heading">
        <h2
          id="wizard-step-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-bold text-ink focus:outline-none"
        >
          {meta.title}
        </h2>
        <p className="mt-1 text-sm text-charcoal">{meta.help}</p>

        <div className="mt-5 space-y-5">
          {stepKey === "vehicle" && (
            <>
              <div>
                <label htmlFor="w-year" className={labelCls}>
                  Model year
                </label>
                <select
                  id="w-year"
                  className={`${inputCls} tabular`}
                  value={a.year}
                  onChange={(e) => set("year", e.target.value)}
                  aria-invalid={!!errors.year}
                  aria-describedby={errors.year ? "err-year" : undefined}
                >
                  <option value="">Select year</option>
                  {YEARS.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </select>
                <FieldError id="err-year" msg={errors.year} />
              </div>

              <div>
                <label htmlFor="w-make" className={labelCls}>
                  Make
                </label>
                <select
                  id="w-make"
                  className={inputCls}
                  value={a.make}
                  onChange={(e) => set("make", e.target.value)}
                  aria-invalid={!!errors.make}
                  aria-describedby={errors.make ? "err-make" : undefined}
                >
                  <option value="">Select make</option>
                  {MAKES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <FieldError id="err-make" msg={errors.make} />
              </div>

              <div>
                <label htmlFor="w-model" className={labelCls}>
                  Model
                </label>
                <input
                  id="w-model"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Model 3, Silverado, Civic"
                  className={inputCls}
                  value={a.model}
                  onChange={(e) => set("model", e.target.value)}
                  aria-invalid={!!errors.model}
                  aria-describedby={errors.model ? "err-model" : undefined}
                />
                <FieldError id="err-model" msg={errors.model} />
              </div>

              <div>
                <label htmlFor="w-mileage" className={labelCls}>
                  Odometer{" "}
                  <span className="font-normal text-charcoal/70">
                    (optional)
                  </span>
                </label>
                <input
                  id="w-mileage"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="Miles"
                  className={`${inputCls} tabular`}
                  value={a.mileage}
                  onChange={(e) => set("mileage", digits(e.target.value))}
                />
              </div>
            </>
          )}

          {stepKey === "repairs" && (
            <>
              <Segmented
                legend="Repair attempts for the same problem"
                name="repairAttempts"
                mono
                options={REPAIR_OPTIONS.map((v) => ({ value: v, label: v }))}
                value={a.repairAttempts}
                onChange={(v) => set("repairAttempts", v)}
                describedBy={
                  errors.repairAttempts ? "err-repairAttempts" : undefined
                }
              />
              <FieldError id="err-repairAttempts" msg={errors.repairAttempts} />
              <p className="rounded-md bg-paper/70 px-3 py-2 text-xs text-charcoal">
                Count every visit for the <em>same</em> defect — even if they
                said they couldn&apos;t reproduce it.
              </p>
            </>
          )}

          {stepKey === "status" && (
            <>
              <div>
                <Segmented
                  legend="Is the car still under the manufacturer's warranty?"
                  name="stillUnderWarranty"
                  options={[
                    { value: "yes", label: "Yes" },
                    { value: "no", label: "No / not sure" },
                  ]}
                  value={a.stillUnderWarranty}
                  onChange={(v) => set("stillUnderWarranty", v as YesNo)}
                  describedBy={
                    errors.stillUnderWarranty
                      ? "err-stillUnderWarranty"
                      : undefined
                  }
                />
                <FieldError
                  id="err-stillUnderWarranty"
                  msg={errors.stillUnderWarranty}
                />
              </div>
              <div>
                <Segmented
                  legend="Did you buy or lease it?"
                  name="acquisition"
                  options={[
                    { value: "purchase", label: "Bought" },
                    { value: "lease", label: "Leased" },
                  ]}
                  value={a.acquisition}
                  onChange={(v) => set("acquisition", v as Acquisition)}
                  describedBy={
                    errors.acquisition ? "err-acquisition" : undefined
                  }
                />
                <FieldError id="err-acquisition" msg={errors.acquisition} />
              </div>
            </>
          )}

          {stepKey === "contact" && (
            <>
              <div>
                <label htmlFor="w-name" className={labelCls}>
                  Full name
                </label>
                <input
                  id="w-name"
                  type="text"
                  autoComplete="name"
                  className={inputCls}
                  value={a.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "err-name" : undefined}
                />
                <FieldError id="err-name" msg={errors.name} />
              </div>
              <div>
                <label htmlFor="w-email" className={labelCls}>
                  Email
                </label>
                <input
                  id="w-email"
                  type="email"
                  autoComplete="email"
                  className={inputCls}
                  value={a.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "err-email" : undefined}
                />
                <FieldError id="err-email" msg={errors.email} />
              </div>
              <div>
                <label htmlFor="w-phone" className={labelCls}>
                  Phone
                </label>
                <input
                  id="w-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(555) 555-5555"
                  className={`${inputCls} tabular`}
                  value={a.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "err-phone" : undefined}
                />
                <FieldError id="err-phone" msg={errors.phone} />
              </div>

              <div className="rounded-md border border-ink/15 bg-paper/70 p-3">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-ink)]"
                    checked={a.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    aria-invalid={!!errors.consent}
                    aria-describedby={
                      errors.consent ? "err-consent tcpa" : "tcpa"
                    }
                  />
                  <span id="tcpa" className="text-xs leading-relaxed text-charcoal">
                    {disclaimers.tcpaConsent}
                  </span>
                </label>
                <FieldError id="err-consent" msg={errors.consent} />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Live case summary */}
      <CaseSummary a={a} />

      {/* Status / error live region */}
      <p ref={liveRef} aria-live="assertive" className="sr-only" />
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-ink">
          Something went wrong sending your answers. Please try again or call
          us.
        </p>
      )}

      {/* Nav — back always reachable */}
      <div className="mt-6 flex items-center gap-3 border-t border-dashed border-ink/25 pt-5">
        <Button
          variant="ghost"
          onClick={goBack}
          disabled={step === 0}
          aria-label="Previous step"
        >
          Back
        </Button>
        <Button
          variant="primary"
          fullWidth
          loading={status === "submitting"}
          onClick={goNext}
        >
          {step < STEP_KEYS.length - 1 ? "Next line" : "Submit case check"}
        </Button>
      </div>
    </div>
  );
}
