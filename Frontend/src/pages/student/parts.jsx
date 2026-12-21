// Small building blocks shared by the student pages. They follow the landing page style:
// rounded cards with a thin border, soft blue icon tiles, pill chips.
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Card({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag
      className={`rounded-2xl border border-light-border bg-light-card p-5 shadow-sm dark:border-dark-border dark:bg-dark-card ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const TONES = {
  brand: "bg-brand/10 text-brand dark:bg-brand-dark/15 dark:text-brand-dark",
  cyan: "bg-chip-cyan text-chip-cyan-text dark:bg-chip-dark-cyan/15 dark:text-chip-dark-cyan-text",
  violet: "bg-chip text-chip-text dark:bg-chip-dark dark:text-chip-dark-text",
  warning: "bg-warning-soft text-warning dark:bg-warning-dark/15 dark:text-warning-dark",
  success: "bg-success-soft text-success dark:bg-success-dark/15 dark:text-success-dark",
  error: "bg-error-soft text-error dark:bg-error-dark/15 dark:text-error-dark",
};

export function IconTile({ icon: Icon, tone = "brand", size = "md" }) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-10 w-10 rounded-xl";
  const glyph = size === "lg" ? "h-7 w-7" : "h-5 w-5";
  return (
    <span className={`flex shrink-0 items-center justify-center ${box} ${TONES[tone]}`}>
      <Icon className={glyph} aria-hidden="true" />
    </span>
  );
}

export function Chip({ tone = "violet", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1 rounded-md text-sm font-bold text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-brand-dark"
    >
      {children}
      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
    </Link>
  );
}

export function ProgressBar({ value, label }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2 w-full overflow-hidden rounded-full bg-light-hover dark:bg-dark-hover"
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-brand to-violet-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-extrabold text-light-text dark:text-dark-text">{title}</h1>
        {subtitle && <p className="mt-1 text-light-muted dark:text-dark-muted">{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}

// Placeholder shaped like a card while data loads.
export function SkeletonCards({ count = 3 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded-2xl bg-light-hover dark:bg-dark-hover" />
      ))}
    </div>
  );
}

export const pageClass = "mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6";
export const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-violet-600 px-5 py-3 text-base font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
export const ghostButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-light-border bg-light-card px-5 py-3 text-base font-bold text-light-text transition hover:border-brand active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-text dark:hover:border-brand-dark";
