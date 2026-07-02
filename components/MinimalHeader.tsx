import { PHONE_DISPLAY, PHONE_HREF, BRAND } from "@/lib/content";

/** Minimal nav: wordmark + click-to-call. Nothing competes with the wizard. */
export function MinimalHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-sm"
          aria-label={`${BRAND} home`}
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-md bg-gold text-ink font-display text-lg font-bold leading-none"
          >
            L
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            {BRAND}
          </span>
        </a>

        <a
          href={PHONE_HREF}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] hover:bg-ink hover:text-white active:bg-charcoal"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span className="tabular">{PHONE_DISPLAY}</span>
        </a>
      </div>
    </header>
  );
}
