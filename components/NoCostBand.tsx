import { noCostBand } from "@/lib/content";

/** Dark ground → gold focus ring + bone allowed as secondary text. */
export function NoCostBand() {
  return (
    <section className="on-dark bg-ink px-4 py-14 text-white sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <div
          aria-hidden="true"
          className="tabular grid h-24 w-24 shrink-0 place-items-center rounded-lg bg-gold text-4xl font-bold text-ink"
        >
          {noCostBand.amountLabel}
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-white text-balance">
            {noCostBand.headline}
          </h2>
          <p className="mt-2 text-base text-bone text-pretty">
            {noCostBand.body}
          </p>
        </div>
      </div>
    </section>
  );
}
