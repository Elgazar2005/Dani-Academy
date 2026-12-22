import { useTranslation } from "react-i18next";
import { CheckCircle2, XCircle } from "lucide-react";
import { Card, Chip } from "../../pages/student/parts";
import AnswerOption from "./AnswerOption";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// question: { chapter, prompt, code?, options[], answer, explanation }
// selected: index or null. checked: true after "Check answer".
export default function QuestionCard({ question, selected, checked, onSelect, headingRef }) {
  const { t } = useTranslation();
  const isCorrect = checked && selected === question.answer;

  const stateOf = (i) => {
    if (!checked) return i === selected ? "selected" : "idle";
    if (i === question.answer) return "correct";
    if (i === selected) return "wrong";
    return "dim";
  };

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <Chip tone="violet" className="self-start">
          {question.chapter}
        </Chip>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-extrabold text-light-text outline-none dark:text-dark-text"
        >
          {question.prompt}
        </h2>
        {question.code && (
          <pre
            dir="ltr"
            className="overflow-x-auto rounded-xl bg-hero p-4 font-mono text-sm text-slate-100"
          >
            <code>{question.code}</code>
          </pre>
        )}
      </div>

      <div role="radiogroup" aria-label={t("student.daily.choices")} className="flex flex-col gap-3">
        {question.options.map((text, i) => (
          <AnswerOption
            key={text}
            letter={LETTERS[i]}
            text={text}
            state={stateOf(i)}
            disabled={checked}
            onSelect={() => onSelect(i)}
          />
        ))}
      </div>

      <div aria-live="polite" className="min-h-0">
        {checked && (
          <div
            className={`flex flex-col gap-2 rounded-xl p-4 ${
              isCorrect
                ? "bg-success-soft text-success dark:bg-success-dark/15 dark:text-success-dark"
                : "bg-error-soft text-error dark:bg-error-dark/15 dark:text-error-dark"
            }`}
          >
            <p className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5" aria-hidden="true" />
              )}
              {isCorrect ? t("student.daily.correct") : t("student.daily.incorrect")}
            </p>
            {!isCorrect && (
              <p className="text-sm font-semibold">
                {t("student.daily.correctAnswer", { answer: question.options[question.answer] })}
              </p>
            )}
            <p className="text-sm text-light-text dark:text-dark-text">
              <b>{t("student.daily.why")}: </b>
              {question.explanation}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
