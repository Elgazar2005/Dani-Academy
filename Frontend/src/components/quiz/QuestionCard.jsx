/* eslint-disable react-refresh/only-export-components */
import { useTranslation } from "react-i18next";
import { Ph } from "../../pages/student/parts";
import AnswerOption from "./AnswerOption";

// Text between backticks is shown as inline code.
export const promptParts = (text) =>
  text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} dir="ltr">
        {part}
      </code>
    ) : (
      part
    ),
  );

// question: { chapter, prompt, code?, options[], answer, explanation }. selected: index or null.
// checked: true after "Check answer". coins: shown in the feedback when the answer is right (daily questions).
export default function QuestionCard({ question, selected, checked, onSelect, headingRef, coins, mistakeNote }) {
  const { t } = useTranslation();
  const ok = checked && selected === question.answer;
  const stateOf = (i) => {
    if (!checked) return i === selected ? "selected" : "idle";
    if (i === question.answer) return "correct";
    if (i === selected) return "wrong";
    return "dim";
  };
  return (
    <>
      <div className="qtext" ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
        <span className="qchip">
          <span className="chip">{t(`student.chapters.${question.chapter}`)}</span>
        </span>
        <div>{promptParts(question.prompt)}</div>
        {question.code && <pre><code>{question.code}</code></pre>}
      </div>
      <div className="opts" role="radiogroup" aria-label={t("student.daily.choices")}>
        {question.options.map((text, i) => (
          <AnswerOption key={text} text={text} state={stateOf(i)} disabled={checked} onSelect={() => onSelect(i)} />
        ))}
      </div>
      <div aria-live="polite">
        {checked && (
          <div className={`fb ${ok ? "c-ok" : "c-bad"}`}>
            <Ph n={ok ? "check-circle" : "info"} />
            <div>
              <b>{ok ? t("student.daily.correctCoins", { count: coins ?? 0 }) : mistakeNote ?? t("student.daily.notThis")}</b>
              <p style={{ color: "var(--text)", marginTop: 4 }}>{question.explanation}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
