import { proof } from "@/lib/content";

export function ProofBand() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="bg-paper px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="proof-heading"
          className="text-center font-display text-3xl font-bold tracking-tight text-ink text-balance"
        >
          {proof.heading}
        </h2>

        {/* Figures — mono */}
        <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {proof.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-ink/10 bg-white px-5 py-6 text-center"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="tabular text-3xl font-bold text-ink">
                {s.figure}
              </dd>
              <p className="mt-2 text-sm text-charcoal">{s.label}</p>
            </div>
          ))}
        </dl>

        {/* Testimonials */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {proof.testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-lg border border-ink/10 bg-white p-6"
            >
              <div
                aria-hidden="true"
                className="mb-2 flex gap-0.5 text-gold"
              >
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg
                    key={j}
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                  >
                    <path d="m12 2 2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 7.1-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-base text-charcoal text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-ink">
                {t.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
