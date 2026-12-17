import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";

// days: [{ date: Date, state: "done" | "missed" | "today" }] (7 items, oldest first)
export default function StreakCalendar({ days }) {
  const { i18n } = useTranslation();
  const weekday = new Intl.DateTimeFormat(i18n.language, { weekday: "narrow" });
  const full = new Intl.DateTimeFormat(i18n.language, { weekday: "long" });

  return (
    <ol className="grid grid-cols-7 gap-2 rounded-xl bg-light-surface p-3 dark:bg-dark-surface">
      {days.map(({ date, state }) => (
        <li key={date.toISOString()} className="flex flex-col items-center gap-1.5">
          <span
            className={
              "flex h-7 w-7 items-center justify-center rounded-full border-2 " +
              (state === "done"
                ? "border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-dark-background"
                : state === "today"
                  ? "border-dashed border-brand text-brand dark:border-brand-dark dark:text-brand-dark"
                  : "border-light-border dark:border-dark-border")
            }
          >
            {state === "done" && <Check className="h-4 w-4" aria-hidden="true" />}
            <span className="sr-only">{full.format(date)}</span>
          </span>
          <span
            aria-hidden="true"
            className="text-xs font-semibold text-light-faint dark:text-dark-faint"
          >
            {weekday.format(date)}
          </span>
        </li>
      ))}
    </ol>
  );
}
