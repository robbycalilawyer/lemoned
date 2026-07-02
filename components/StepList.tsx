import { howItWorks } from "@/lib/content";

export function StepList() {
  return (
    <section
      aria-labelledby="how-heading"
      className="bg-white px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="how-heading"
          className="text-center font-display text-3xl font-bold tracking-tight text-ink"
        >
          {howItWorks.heading}
        </h2>

        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {howItWorks.steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-lg border border-ink/10 bg-paper/60 p-6"
            >
              <span className="tabular text-sm font-bold text-charcoal">
                {s.n}
              </span>
              <div
                aria-hidden="true"
                className="mt-3 h-0.5 w-8 rounded-pill bg-gold"
              />
              <h3 className="mt-3 font-display text-xl font-bold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-base text-charcoal text-pretty">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
