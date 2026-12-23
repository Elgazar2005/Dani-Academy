import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Clock, ClipboardList } from "lucide-react";

import "../../locales/student";
import { useExam } from "../../api/hooks/useExams";
import QuestionCard from "../../components/quiz/QuestionCard";
import QuizSummary from "../../components/quiz/QuizSummary";
import QuizTimer from "../../components/quiz/QuizTimer";
import { Card, IconTile, buttonClass, ghostButtonClass, pageClass } from "./parts";
import { studentPath } from "./paths";

export default function TakeExam() {
  const params = useParams();
  const id = params.examId ?? params.id;
  const { t } = useTranslation();
  const { data: exam, isLoading } = useExam(id);

  // phase: "intro" -> "running" -> "done"
  const [phase, setPhase] = useState("intro");
  const [endsAt, setEndsAt] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confirming, setConfirming] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const headingRef = useRef(null);
  const keepRef = useRef(null);

  useEffect(() => {
    if (phase === "running") headingRef.current?.focus();
  }, [phase, index]);

  useEffect(() => {
    if (confirming) keepRef.current?.focus();
  }, [confirming]);

  const back = (
    <Link
      to={studentPath.exams}
      className="inline-flex items-center gap-2 self-start rounded-md text-sm font-bold text-light-muted hover:text-light-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:text-dark-muted dark:hover:text-dark-text"
    >
      <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      {t("student.take.back")}
    </Link>
  );

  if (isLoading) {
    return (
      <div className={pageClass} aria-hidden="true">
        <div className="h-64 animate-pulse rounded-2xl bg-light-hover dark:bg-dark-hover" />
      </div>
    );
  }

  if (!exam || exam.status !== "open") {
    return (
      <div className={pageClass}>
        {back}
        <Card>
          <p className="font-semibold text-light-text dark:text-dark-text">
            {t(exam ? "student.take.notOpen" : "student.take.notFound")}
          </p>
        </Card>
      </div>
    );
  }

  const questions = exam.items;
  const q = questions[index];
  const unanswered = questions.filter((_, i) => answers[i] == null).length;
  const isLast = index === questions.length - 1;

  const start = () => {
    setAnswers(questions.map(() => null));
    setEndsAt(Date.now() + exam.minutes * 60 * 1000);
    setPhase("running");
  };
  const submit = () => {
    setConfirming(false);
    setPhase("done");
  };
  const expire = () => {
    setTimedOut(true);
    submit();
  };
  const choose = (i) => setAnswers((prev) => prev.map((a, n) => (n === index ? i : a)));

  if (phase === "done") {
    return (
      <div className={pageClass}>
        {back}
        {timedOut && (
          <p role="status" className="rounded-xl bg-warning-soft p-4 font-semibold text-warning dark:bg-warning-dark/15 dark:text-warning-dark">
            {t("student.take.timeUp")}
          </p>
        )}
        <QuizSummary questions={questions} answers={answers} />
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div className={`${pageClass} max-w-2xl`}>
        {back}
        <Card className="flex flex-col gap-5">
          <IconTile icon={ClipboardList} tone="brand" size="lg" />
          <div>
            <h1 className="text-3xl font-extrabold text-light-text dark:text-dark-text">{exam.title}</h1>
            <p className="mt-1 text-light-muted dark:text-dark-muted">
              {t("student.exams.meta", { count: exam.questions, minutes: exam.minutes })}
            </p>
          </div>
          <ul className="flex flex-col gap-2 text-light-text dark:text-dark-text">
            {["time", "free", "submit"].map((k) => (
              <li key={k} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand dark:text-brand-dark" aria-hidden="true" />
                {t(`student.take.introRules.${k}`, { minutes: exam.minutes })}
              </li>
            ))}
          </ul>
          <button type="button" className={buttonClass} onClick={start}>
            {t("student.take.start")}
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className={`${pageClass} max-w-3xl`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-light-text dark:text-dark-text">{exam.title}</h1>
          <p className="text-sm font-semibold text-light-muted dark:text-dark-muted">
            {t("student.take.question", { current: index + 1, total: questions.length })}
          </p>
        </div>
        <QuizTimer endsAt={endsAt} onExpire={expire} />
      </div>

      <nav aria-label={t("student.take.palette")}>
        <ol className="flex flex-wrap gap-2">
          {questions.map((item, i) => {
            const answered = answers[i] != null;
            const current = i === index;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={current ? "step" : undefined}
                  aria-label={`${i + 1}${answered ? ` · ${t("student.take.answered")}` : ""}`}
                  onClick={() => setIndex(i)}
                  className={`h-10 w-10 rounded-xl border-2 font-mono text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    current
                      ? "border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-dark-background"
                      : answered
                        ? "border-brand/40 bg-brand/10 text-light-text dark:border-brand-dark/40 dark:bg-brand-dark/15 dark:text-dark-text"
                        : "border-light-border bg-light-card text-light-muted dark:border-dark-border dark:bg-dark-card dark:text-dark-muted"
                  }`}
                >
                  {i + 1}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <QuestionCard
        question={q}
        selected={answers[index]}
        checked={false}
        onSelect={choose}
        headingRef={headingRef}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className={ghostButtonClass} disabled={index === 0} onClick={() => setIndex(index - 1)}>
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {t("student.take.prev")}
        </button>
        {isLast ? (
          <button type="button" className={buttonClass} onClick={() => setConfirming(true)}>
            {t("student.take.submit")}
          </button>
        ) : (
          <button type="button" className={buttonClass} onClick={() => setIndex(index + 1)}>
            {t("student.take.next")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        )}
      </div>
      {!isLast && (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="self-start rounded-md text-sm font-bold text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:text-brand-dark"
        >
          {t("student.take.submit")}
        </button>
      )}

      {confirming && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onKeyDown={(e) => e.key === "Escape" && setConfirming(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-light-border bg-light-card p-6 dark:border-dark-border dark:bg-dark-card"
          >
            <h2 id="confirm-title" className="text-2xl font-extrabold text-light-text dark:text-dark-text">
              {t("student.take.confirmTitle")}
            </h2>
            <p className="text-light-muted dark:text-dark-muted">
              {unanswered > 0
                ? t("student.take.confirmUnanswered", { count: unanswered })
                : t("student.take.confirmAll")}
            </p>
            <div className="flex flex-wrap justify-end gap-3">
              <button ref={keepRef} type="button" className={ghostButtonClass} onClick={() => setConfirming(false)}>
                {t("student.take.confirmNo")}
              </button>
              <button type="button" className={buttonClass} onClick={submit}>
                {t("student.take.confirmYes")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// The router imports { TakeExam }; keep both import styles working.
export { TakeExam };
