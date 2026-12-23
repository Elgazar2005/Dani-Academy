import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Flame } from "lucide-react";

import "../../locales/student";
import QuestionCard from "../../components/quiz/QuestionCard";
import QuestionNavigation from "../../components/quiz/QuestionNavigation";
import QuizResult from "../../components/quiz/QuizResult";
import { dailyQuestions, dailyRules, makeWeek, streak } from "../../mock/student";
import { Card, IconTile } from "./parts";
import { studentPath } from "./paths";

const buttonClass =
  "w-full rounded-xl bg-gradient-to-r from-brand to-violet-600 px-4 py-3 text-base font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function Daily() {
  const { t } = useTranslation();
  const questions = dailyQuestions;

  // phase: "intro" -> "question" -> "result"
  const [phase, setPhase] = useState("intro");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]); // true / false per answered question
  const headingRef = useRef(null);

  const question = questions[index];
  const isLast = index === questions.length - 1;

  // Move focus to the new question so keyboard and screen reader users land on it.
  useEffect(() => {
    if (phase === "question") headingRef.current?.focus();
  }, [phase, index]);

  const score = results.filter(Boolean).length;
  const mistakes = results.length - score;
  const coins = score * dailyRules.coinsPerCorrect;
  const week = useMemo(
    () => makeWeek(streak.current).map((d) => (d.state === "today" ? { ...d, state: "done" } : d)),
    [],
  );

  const check = () => {
    setChecked(true);
    setResults((prev) => [...prev, selected === question.answer]);
  };

  const next = () => {
    if (isLast) {
      setPhase("result");
      return;
    }
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 p-4 sm:p-6">
      <Link
        to={studentPath.home}
        className="inline-flex items-center gap-2 self-start rounded-md text-sm font-bold text-light-muted hover:text-light-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:text-dark-muted dark:hover:text-dark-text"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        {t("student.daily.result.home")}
      </Link>

      {phase === "intro" && (
        <Card className="flex flex-col gap-5">
          <IconTile icon={Flame} tone="brand" size="lg" />
          <div>
            <h1 className="text-3xl font-extrabold text-light-text dark:text-dark-text">
              {t("student.daily.intro.title")}
            </h1>
            <p className="mt-1 font-semibold text-light-text dark:text-dark-text">
              {t("student.daily.intro.meta", {
                count: questions.length,
                minutes: dailyRules.minutes,
              })}
            </p>
            <p className="mt-1 text-light-muted dark:text-dark-muted">
              {t("student.daily.intro.hint", {
                streak: streak.current + 1,
                coins: questions.length * dailyRules.coinsPerCorrect,
              })}
            </p>
          </div>
          <button type="button" className={buttonClass} onClick={() => setPhase("question")}>
            {t("student.daily.intro.start")}
          </button>
        </Card>
      )}

      {phase === "question" && (
        <>
          <QuestionNavigation total={questions.length} index={index} results={results} />
          <QuestionCard
            question={question}
            selected={selected}
            checked={checked}
            onSelect={setSelected}
            headingRef={headingRef}
          />
          {!checked ? (
            <button type="button" className={buttonClass} disabled={selected === null} onClick={check}>
              {t("student.daily.check")}
            </button>
          ) : (
            <button type="button" className={buttonClass} onClick={next}>
              {isLast ? t("student.daily.finish") : t("student.daily.next")}
            </button>
          )}
        </>
      )}

      {phase === "result" && (
        <QuizResult
          score={score}
          total={questions.length}
          coins={coins}
          streakCount={streak.current + 1}
          week={week}
          mistakes={mistakes}
        />
      )}
    </div>
  );
}

// The router imports { Daily }; keep both import styles working.
export { Daily };
