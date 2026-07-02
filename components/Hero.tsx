import { LinkButton } from "./Button";
import { hero, PHONE_HREF } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-paper px-4 pb-14 pt-12 sm:px-6 sm:pt-16"
    >
      {/* soft lemon-gold wash, decorative only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-pill border border-ink/15 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-charcoal">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-gold"
          />
          {hero.eyebrow}
        </p>

        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink text-balance">
          {hero.headline}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-lg text-charcoal text-pretty">
          {hero.sub}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="#wizard" variant="primary" size="lg">
            {hero.ctaPrimary}
          </LinkButton>
          <LinkButton href={PHONE_HREF} variant="ghost" size="lg">
            {hero.ctaSecondary}
          </LinkButton>
        </div>

        <p className="mx-auto mt-5 max-w-md text-sm text-charcoal">
          {hero.reassurance}
        </p>
      </div>
    </section>
  );
}
