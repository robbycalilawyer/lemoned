import { disclaimers, PHONE_DISPLAY, PHONE_HREF, BRAND } from "@/lib/content";

export function Footer() {
  return (
    <footer className="on-dark bg-ink px-4 pb-28 pt-14 text-bone sm:px-6 md:pb-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-md bg-gold font-display text-lg font-bold text-ink"
            >
              L
            </span>
            <span className="font-display text-xl font-bold text-white">
              {BRAND}
            </span>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-bone/50 px-4 py-2 text-sm font-semibold text-white transition-colors duration-[var(--duration-fast)] hover:border-gold hover:text-gold"
          >
            <span className="tabular">{PHONE_DISPLAY}</span>
          </a>
        </div>

        <div className="mt-8 space-y-4 text-xs leading-relaxed text-bone">
          <p>{disclaimers.attorneyAdvertising}</p>
          <p>{disclaimers.relationship}</p>
          <p>{disclaimers.noCost}</p>
        </div>

        <p className="mt-8 text-xs text-bone/70">{disclaimers.legalName}</p>
      </div>
    </footer>
  );
}
