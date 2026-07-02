"use client";

import * as React from "react";
import { faq } from "@/lib/content";

function Item({
  q,
  a,
  index,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-panel-${index}`;
  const btnId = `faq-btn-${index}`;
  return (
    <div className="border-b border-ink/12">
      <h3 className="m-0">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-[var(--duration-fast)] hover:text-charcoal"
        >
          <span className="font-display text-lg font-bold text-ink">{q}</span>
          <span
            aria-hidden="true"
            className={
              "grid h-8 w-8 shrink-0 place-items-center rounded-pill border border-ink/25 transition-transform duration-[var(--duration-mid)] ease-[var(--ease-out-soft)] " +
              (open ? "rotate-45 bg-gold" : "bg-white")
            }
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-ink"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        hidden={!open}
        className="pb-5 pr-12"
      >
        <p className="text-base text-charcoal text-pretty">{a}</p>
      </div>
    </div>
  );
}

export function Accordion() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-paper px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="faq-heading"
          className="text-center font-display text-3xl font-bold tracking-tight text-ink"
        >
          {faq.heading}
        </h2>
        <div className="mt-8 border-t border-ink/12">
          {faq.items.map((it, i) => (
            <Item
              key={i}
              index={i}
              q={it.q}
              a={it.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
