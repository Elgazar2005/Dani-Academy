import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useExam } from "../../api/hooks/useExams";
import QuestionCard from "../../components/quiz/QuestionCard";
import QuizSummary from "../../components/quiz/QuizSummary";
import QuizTimer from "../../components/quiz/QuizTimer";
import Page from "./Page";
import { CloseBtn, Img, Modal, Ph } from "./parts";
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
  const headRef = useRef(null);

  useEffect(() => {
    if (phase === "running") headRef.current?.focus();
  }, [phase, index]);

  const back = (
    <Link className="back" to={studentPath.exams}>
      <Ph n="arrow-left" />
      {t("student.take.back")}
    </Link>
  );

  if (isLoading)
    return (
      <Page help={false}>
        <div className="skel" style={{ height: 280 }} aria-hidden="true" />
      </Page>
    );

  if (!exam || exam.state !== "open")
    return (
      <Page help={false}>
        {back}
        <div className="card empty">
          <Img name="d_huh" w={100} h={128} />
          <h3>{t(exam ? "student.take.notOpen" : "student.take.notFound")}</h3>
        </div>
      </Page>
    );

  const questions = exam.items;
  const q = questions[index];
  const unanswered = questions.filter((_, i) => answers[i] == null).length;
  const isLast = index === questions.length - 1;

  const start = () => {
    setAnswers(questions.map(() => null));
    setEndsAt(Date.now() + exam.min * 60 * 1000);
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

  if (phase === "done")
    return (
      <Page help={false}>
        {back}
        {timedOut && <p role="status" className="callout c-warn">{t("student.take.timeUp")}</p>}
        <QuizSummary questions={questions} answers={answers} />
      </Page>
    );

  if (phase === "intro")
    return (
      <Page help={false}>
        {back}
        <div className="card pad stack" style={{ maxWidth: 640, width: "100%", margin: "0 auto" }}>
          <div className="greet">
            <Img name="d_pencil" w={72} h={110} />
            <div>
              <h1>{exam.title}</h1>
              <p className="muted">{t("student.exams.meta", { count: questions.length, minutes: exam.min })}</p>
            </div>
          </div>
          <ul className="stack" style={{ gap: 12, listStyle: "none" }}>
            {[["timer", "time"], ["arrows-left-right", "free"], ["paper-plane-tilt", "submit"]].map(([icon, k]) => (
              <li key={k} className="row" style={{ alignItems: "flex-start" }}>
                <Ph n={icon} w="duotone" style={{ fontSize: 22, color: "var(--brand)" }} />
                <span>{t(`student.take.introRules.${k}`, { minutes: exam.min })}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-p btn-lg" onClick={start}>{t("student.take.start")}</button>
        </div>
      </Page>
    );

  return (
    <Page help={false}>
      <div className="between" style={{ flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: 24, lineHeight: "32px" }}>{exam.title}</h1>
          <p className="cap muted" style={{ fontWeight: 600 }}>{t("student.take.question", { current: index + 1, total: questions.length })}</p>
        </div>
        <QuizTimer endsAt={endsAt} onExpire={expire} />
      </div>

      <nav aria-label={t("student.take.palette")}>
        <ol className="qnav">
          {questions.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                className={answers[i] != null ? "ans" : ""}
                aria-current={i === index ? "step" : undefined}
                aria-label={`${i + 1}${answers[i] != null ? ` · ${t("student.take.answered")}` : ""}`}
                onClick={() => setIndex(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="card q">
        <QuestionCard question={q} selected={answers[index]} checked={false} onSelect={choose} headingRef={headRef} />
        <div className="between" style={{ flexWrap: "wrap" }}>
          <button type="button" className="btn btn-s" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <Ph n="arrow-left" />
            {t("student.take.prev")}
          </button>
          {isLast ? (
            <button type="button" className="btn btn-p" onClick={() => setConfirming(true)}>{t("student.take.submit")}</button>
          ) : (
            <button type="button" className="btn btn-p" onClick={() => setIndex(index + 1)}>
              {t("student.take.next")}
              <Ph n="arrow-right" />
            </button>
          )}
        </div>
      </div>
      {!isLast && (
        <button type="button" className="btn btn-t" style={{ alignSelf: "flex-start" }} onClick={() => setConfirming(true)}>{t("student.take.submit")}</button>
      )}

      {confirming && (
        <Modal label={t("student.take.confirmTitle")} onClose={() => setConfirming(false)}>
          <div className="between"><h2>{t("student.take.confirmTitle")}</h2><CloseBtn onClose={() => setConfirming(false)} /></div>
          <p className="muted">{unanswered > 0 ? t("student.take.confirmUnanswered", { count: unanswered }) : t("student.take.confirmAll")}</p>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-s" onClick={() => setConfirming(false)}>{t("student.take.confirmNo")}</button>
            <button type="button" className="btn btn-p" onClick={submit}>{t("student.take.confirmYes")}</button>
          </div>
        </Modal>
      )}
    </Page>
  );
}

// The router imports { TakeExam }; keep both import styles working.
export { TakeExam };
