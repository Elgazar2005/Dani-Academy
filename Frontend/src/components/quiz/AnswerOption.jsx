import { Check, X } from "lucide-react";

const BASE =
  "flex w-full items-center gap-3 rounded-xl border-2 p-4 text-start font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const STATES = {
  idle: "border-light-border bg-light-card text-light-text hover:border-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-text dark:hover:border-brand-dark",
  selected: "border-brand bg-brand/10 text-light-text dark:border-brand-dark dark:bg-brand-dark/15 dark:text-dark-text",
  correct: "border-success bg-success-soft text-success dark:border-success-dark dark:bg-success-dark/15 dark:text-success-dark",
  wrong: "border-error bg-error-soft text-error dark:border-error-dark dark:bg-error-dark/15 dark:text-error-dark",
  dim: "border-light-border bg-light-card text-light-faint opacity-70 dark:border-dark-border dark:bg-dark-card dark:text-dark-faint",
};

// state: "idle" | "selected" | "correct" | "wrong" | "dim"
export default function AnswerOption({ letter, text, state = "idle", disabled, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={state === "selected" || state === "correct" || state === "wrong"}
      disabled={disabled}
      onClick={onSelect}
      className={`${BASE} ${STATES[state]} ${disabled ? "cursor-default" : "cursor-pointer active:scale-[0.99]"}`}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-current font-mono text-sm"
      >
        {state === "correct" ? <Check className="h-4 w-4" /> : state === "wrong" ? <X className="h-4 w-4" /> : letter}
      </span>
      <span className="min-w-0 flex-1">{text}</span>
    </button>
  );
}
