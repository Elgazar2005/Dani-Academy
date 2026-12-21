import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check, ClipboardCheck, X } from "lucide-react";
import { Card, Chip, IconTile } from "../../pages/student/parts";
import { buttonClass } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";

// questions: exam questions. answers: selected option index per question, or null when skipped.
export default function QuizSummary({ questions, answers }) {
  const { t } = useTranslation();
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const mistakes = questions.length - score;

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <IconTile icon={ClipboardCheck} tone="violet" size="lg" />
          <div>
            <h2 className="text-3xl font-extrabold text-light-text dark:text-dark-text">{t("student.summary.title")}</h2>
            <p className="text-light-muted dark:text-dark-muted">
              {t("student.summary.score", { score, total: questions.length })}
            </p>
          </div>
        </div>
        <Chip tone={mistakes > 0 ? "cyan" : "success"} className="self-start">
          {mistakes > 0 ? t("student.summary.mistakes", { count: mistakes }) : t("student.summary.noMistakes")}
        </Chip>
      </Card>

      <section aria-labelledby="summary-review" className="flex flex-col gap-3">
        <h2 id="summary-review" className="text-xl font-extrabold text-light-text dark:text-dark-text">
          {t("student.summary.review")}
        </h2>
        <ol className="flex flex-col gap-3">
          {questions.map((q, i) => {
            const ok = answers[i] === q.answer;
            const Icon = ok ? Check : X;
            return (
              <li key={q.id}>
                <Card className="flex flex-col gap-2">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        ok
                          ? "bg-success-soft text-success dark:bg-success-dark/15 dark:text-success-dark"
                          : "bg-error-soft text-error dark:bg-error-dark/15 dark:text-error-dark"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="font-bold text-light-text dark:text-dark-text">{q.prompt}</p>
                  </div>
                  {!ok && (
                    <p className="ps-9 text-sm text-light-muted dark:text-dark-muted">
                      {answers[i] == null
                        ? t("student.summary.noAnswer")
                        : t("student.summary.yourAnswer", { answer: q.options[answers[i]] })}
                    </p>
                  )}
                  <p className="ps-9 text-sm font-semibold text-light-text dark:text-dark-text">
                    {t("student.summary.correctAnswer", { answer: q.options[q.answer] })}
                  </p>
                  <p className="ps-9 text-sm text-light-muted dark:text-dark-muted">{q.explanation}</p>
                </Card>
              </li>
            );
          })}
        </ol>
      </section>

      <Link to={studentPath.exams} className={`${buttonClass} self-start`}>
        {t("student.summary.back")}
      </Link>
    </div>
  );
}
