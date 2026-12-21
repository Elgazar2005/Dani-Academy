import { useTranslation } from "react-i18next";

// One segment per question. results: array of true (correct) / false (wrong) / undefined (not answered yet).
export default function QuestionNavigation({ total, index, results }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-light-muted dark:text-dark-muted">
        {t("student.daily.progress", { current: index + 1, total })}
      </p>
      <ol className="flex gap-2" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          const done = results[i];
          const tone =
            done === true
              ? "bg-success dark:bg-success-dark"
              : done === false
                ? "bg-error dark:bg-error-dark"
                : i === index
                  ? "bg-brand dark:bg-brand-dark"
                  : "bg-light-hover dark:bg-dark-hover";
          return <li key={i} className={`h-2 flex-1 rounded-full transition-colors ${tone}`} />;
        })}
      </ol>
    </div>
  );
}
