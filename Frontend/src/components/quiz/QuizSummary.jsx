import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Chip, Ph } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";

// questions: exam questions. answers: selected option index per question, or null when skipped.
export default function QuizSummary({ questions, answers }) {
  const { t } = useTranslation();
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const wrong = questions.length - score;
  const pct = Math.round((score / questions.length) * 100);
  return (
    <div className="stack" style={{ gap: 24 }}>
      <div className="card result">
        <div className="ring" style={{ "--p": `${pct}%` }}>
          <div><b>{score}/{questions.length}</b></div>
        </div>
        <h2>{t("student.summary.title")}</h2>
        <p className="muted">{t("student.summary.score", { score, total: questions.length })}</p>
        <Chip tone={wrong ? "c-warn" : "c-ok"}>{wrong ? t("student.summary.mistakes", { count: wrong }) : t("student.summary.noMistakes")}</Chip>
      </div>
      <section aria-labelledby="summary-review" className="stack">
        <h2 id="summary-review">{t("student.summary.review")}</h2>
        {questions.map((q, i) => {
          const ok = answers[i] === q.answer;
          return (
            <article className="card mk" key={q.id}>
              <div className="row" style={{ alignItems: "flex-start" }}>
                <span className={`chip ${ok ? "c-ok" : "c-bad"}`}><Ph n={ok ? "check" : "x"} w="bold" /></span>
                <h3 style={{ flex: 1 }}>{q.prompt.replaceAll("`", "")}</h3>
              </div>
              <div className="ans">
                {!ok && (
                  <div className="c-bad">
                    <small>{t("student.mistakes.yours")}</small>
                    {answers[i] == null ? t("student.summary.noAnswer") : q.options[answers[i]]}
                  </div>
                )}
                <div className="c-ok">
                  <small>{t("student.mistakes.right")}</small>
                  {q.options[q.answer]}
                </div>
              </div>
              <div className="why"><b style={{ color: "var(--text)" }}>{t("student.daily.why")}: </b>{q.explanation}</div>
            </article>
          );
        })}
      </section>
      <Link to={studentPath.exams} className="btn btn-p btn-lg" style={{ alignSelf: "flex-start" }}>{t("student.summary.back")}</Link>
    </div>
  );
}
