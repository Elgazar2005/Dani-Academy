import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, RotateCcw, Target } from "lucide-react";

import "../../locales/student";
import { useMistakes } from "../../api/hooks/useStreak";
import QuestionCard from "../../components/quiz/QuestionCard";
import { Card, Chip, IconTile, PageHeader, SkeletonCards, buttonClass, ghostButtonClass, pageClass } from "./parts";
import { useFmt } from "./useFmt";

export default function Mistakes() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: mistakes, isLoading } = useMistakes();
  const [fixed, setFixed] = useState(() => new Set());
  const [chapter, setChapter] = useState("all");
  const [activeId, setActiveId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const headingRef = useRef(null);

  if (isLoading) {
    return (
      <div className={pageClass}>
        <PageHeader title={t("student.mistakes.title")} />
        <SkeletonCards count={3} />
      </div>
    );
  }

  const chapters = [...new Set(mistakes.map((m) => m.chapter))];
  const shown = chapter === "all" ? mistakes : mistakes.filter((m) => m.chapter === chapter);
  const toFix = mistakes.filter((m) => !fixed.has(m.id)).length;
  const active = mistakes.find((m) => m.id === activeId);

  const open = (id) => {
    setActiveId(id);
    setSelected(null);
    setChecked(false);
    setTimeout(() => headingRef.current?.focus(), 0);
  };
  const close = () => setActiveId(null);
  const markFixed = () => {
    setFixed((prev) => new Set(prev).add(active.id));
    close();
  };

  const chip =
    "rounded-full border px-4 py-1.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const on = "border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-dark-background";
  const off =
    "border-light-border bg-light-card text-light-text hover:border-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-text dark:hover:border-brand-dark";

  return (
    <div className={pageClass}>
      <PageHeader title={t("student.mistakes.title")} subtitle={t("student.mistakes.subtitle")}>
        {mistakes.length > 0 && (
          <Chip tone={toFix === 0 ? "success" : "warning"}>
            {toFix === 0 ? t("student.mistakes.allFixed") : t("student.mistakes.count", { count: toFix })}
          </Chip>
        )}
      </PageHeader>

      {mistakes.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <IconTile icon={Target} tone="violet" size="lg" />
          <p className="font-semibold text-light-muted dark:text-dark-muted">{t("student.mistakes.empty")}</p>
        </Card>
      ) : (
        <>
          <div role="radiogroup" aria-label={t("student.lessons.filterLabel")} className="flex flex-wrap gap-2">
            {["all", ...chapters].map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={chapter === c}
                onClick={() => setChapter(c)}
                className={`${chip} ${chapter === c ? on : off}`}
              >
                {c === "all" ? t("student.mistakes.filterAll") : c}
              </button>
            ))}
          </div>

          {active && (
            <div className="flex flex-col gap-4">
              <QuestionCard
                question={active}
                selected={selected}
                checked={checked}
                onSelect={setSelected}
                headingRef={headingRef}
              />
              <div className="flex flex-wrap gap-3">
                {!checked ? (
                  <button type="button" className={buttonClass} disabled={selected === null} onClick={() => setChecked(true)}>
                    {t("student.mistakes.check")}
                  </button>
                ) : selected === active.answer ? (
                  <button type="button" className={buttonClass} onClick={markFixed}>
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    {t("student.mistakes.markFixed")}
                  </button>
                ) : (
                  <button
                    type="button"
                    className={buttonClass}
                    onClick={() => {
                      setSelected(null);
                      setChecked(false);
                    }}
                  >
                    <RotateCcw className="h-5 w-5" aria-hidden="true" />
                    {t("student.mistakes.tryAgain")}
                  </button>
                )}
                <button type="button" className={ghostButtonClass} onClick={close}>
                  {t("student.mistakes.close")}
                </button>
              </div>
            </div>
          )}

          <ul className="flex flex-col gap-3">
            {shown.map((m) => {
              const isFixed = fixed.has(m.id);
              return (
                <li key={m.id}>
                  <Card className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="text-xs font-bold text-light-muted dark:text-dark-muted">
                        {m.chapter} · {fmt(m.date, "MMM d")}
                      </p>
                      <p className="font-bold text-light-text dark:text-dark-text">{m.prompt}</p>
                      <p className="text-sm text-light-muted dark:text-dark-muted">
                        {t("student.mistakes.yourAnswer", { answer: m.options[m.yourAnswer] })}
                      </p>
                    </div>
                    {isFixed ? (
                      <Chip tone="success">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {t("student.mistakes.fixed")}
                      </Chip>
                    ) : (
                      <button type="button" className={ghostButtonClass} onClick={() => open(m.id)}>
                        {t("student.mistakes.practice")}
                      </button>
                    )}
                  </Card>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
