import * as React from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
};

/**
 * Shared button styling. Every control carries the full state matrix:
 * rest, hover, focus-visible, active, disabled, loading, and (for toggles)
 * aria-pressed selected. Focus ring is never removed — see globals.css.
 */
const base =
  "relative inline-flex items-center justify-center gap-2 select-none " +
  "font-semibold rounded-pill leading-none text-center " +
  "transition-[transform,background-color,color,box-shadow,border-color] " +
  "duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] " +
  "min-h-[44px] active:translate-y-px " +
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:active:translate-y-0 " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-55";

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-[length:var(--text-base)]",
  lg: "px-7 py-4 text-[length:var(--text-lg)] min-h-[52px]",
};

const variants: Record<Variant, string> = {
  // Ink pill with lemon-gold press affordance
  primary:
    "bg-ink text-white shadow-[0_1px_0_rgba(0,0,0,0.9)] " +
    "hover:bg-charcoal hover:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.5)] " +
    "active:bg-ink " +
    "aria-[pressed=true]:bg-ink aria-[pressed=true]:ring-2 aria-[pressed=true]:ring-gold",
  // Gold pill — used on dark bands only, never as body text
  secondary:
    "bg-gold text-ink border border-ink/10 " +
    "hover:brightness-[0.96] hover:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35)] " +
    "active:brightness-90 " +
    "aria-[pressed=true]:ring-2 aria-[pressed=true]:ring-ink",
  ghost:
    "bg-transparent text-ink border border-ink/25 " +
    "hover:border-ink hover:bg-ink/[0.04] " +
    "active:bg-ink/[0.08] " +
    "aria-[pressed=true]:bg-ink aria-[pressed=true]:text-white",
  // For dark grounds: bone-outlined, gold on hover
  onDark:
    "bg-transparent text-white border border-bone/50 " +
    "hover:border-gold hover:text-gold " +
    "active:bg-white/5 " +
    "aria-[pressed=true]:bg-gold aria-[pressed=true]:text-ink aria-[pressed=true]:border-gold",
};

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${sizes[size]} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      {loading && <Spinner />}
      <span className={loading ? "opacity-90" : undefined}>{children}</span>
    </button>
  );
}

type LinkButtonProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function LinkButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  loading: _loading,
  ...props
}: LinkButtonProps) {
  return (
    <a
      {...props}
      className={`${base} ${sizes[size]} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span>{children}</span>
    </a>
  );
}
