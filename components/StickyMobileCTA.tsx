import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/content";

/**
 * Sticky call bar — mobile only (hidden ≥ md so it never overlaps the
 * wizard on tablet/desktop). The wizard section reserves bottom padding
 * on small screens so this bar never covers its controls.
 */
export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-white/95 px-4 py-2.5 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-3">
        <a
          href="#wizard"
          className="flex min-h-[44px] flex-1 items-center justify-center rounded-pill border border-ink px-4 text-sm font-semibold text-ink transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-white active:bg-charcoal"
        >
          Check my car
        </a>
        <a
          href={PHONE_HREF}
          aria-label={`Call ${PHONE_DISPLAY}`}
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-pill bg-ink px-4 text-sm font-semibold text-white transition-colors duration-[var(--duration-fast)] hover:bg-charcoal active:bg-ink"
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
          Call now
        </a>
      </div>
    </div>
  );
}
