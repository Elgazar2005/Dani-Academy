import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import QuestionCard from "../../components/quiz/QuestionCard";
import QuestionNavigation from "../../components/quiz/QuestionNavigation";
import QuizResult from "../../components/quiz/QuizResult";
import StreakCard from "../../components/streak/StreakCard";
import StreakMascot from "../../components/streak/StreakMascot";
import { dailyQuestions, dailyRules } from "../../mock/student";
import { actions, getStudent, streakInfo, useStudent } from "../../mock/studentStore";
import Page from "./Page";
import { Chip, Img, PageHead, Ph } from "./parts";
import { useFmt } from "./useFmt";

export default function Daily() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { dq, freezes } = useStudent();
  const [pop, setPop] = useState(null);
  const headRef = useRef(null);
  const questions = dailyQuestions;
  const q = questions[dq.i];

  // Move focus to the new question so keyboard and screen reader users land on it.
  useEffect(() => {
    if (dq.i > 0 && q) headRef.current?.focus();
  }, [dq.i, q]);

  const showStreak = () => setPop(streakInfo(getStudent()).n || 1);
  const next = () => {
    if (actions.next()) setTimeout(showStreak, 400);
  };

  if (!q) {
    const info = streakInfo(getStudent());
    return (
      <Page>
        <PageHead title={t("student.daily.doneTitle")} sub={t("student.daily.doneSub")} />
        <QuizResult
          score={dq.score}
          total={questions.length}
          coins={dq.score * dailyRules.coinsPerCorrect}
          streakDays={info.n}
          wrong={dq.wrong.length}
          onMascot={showStreak}
          onRedo={actions.redoDaily}
        />
        {pop && <StreakMascot n={pop} onClose={() => setPop(null)} />}
      </Page>
    );
  }

  const last = dq.i === questions.length - 1;
  return (
    <Page>
      <PageHead title={t("student.daily.title")} sub={t("student.daily.sub", { date: fmt(new Date(), "EEE, MMM d") })} />
      <div className="qwrap">
        <div className="card q">
          <QuestionNavigation
            total={questions.length}
            index={dq.i}
            chip={<Chip tone="c-brand" icon="coins">+{dailyRules.coinsPerCorrect}</Chip>}
          />
          <QuestionCard
            question={q}
            selected={dq.pick}
            checked={dq.checked}
            onSelect={actions.pick}
            headingRef={headRef}
            coins={dailyRules.coinsPerCorrect}
          />
          <div className="between" style={{ flexWrap: "wrap" }}>
            <span className="muted">{t("student.daily.about", { minutes: dailyRules.minutes })}</span>
            {dq.checked ? (
              <button type="button" className="btn btn-p" onClick={next}>
                {last ? t("student.daily.finish") : t("student.daily.next")}
                <Ph n="arrow-right" />
              </button>
            ) : (
              <button type="button" className="btn btn-p" disabled={dq.pick === null} onClick={actions.check}>
                {t("student.daily.check")}
              </button>
            )}
          </div>
        </div>
        <aside className="stack">
          <StreakCard onMascot={showStreak} />
          <div className="card pad row">
            <Img name="d_shield" w={56} h={72} />
            <div style={{ flex: 1 }}>
              <b>{t("student.daily.freeze", { count: freezes })}</b>
              <p className="cap muted">{t("student.daily.freezeHint")}</p>
            </div>
          </div>
        </aside>
      </div>
      {pop && <StreakMascot n={pop} onClose={() => setPop(null)} />}
    </Page>
  );
}

// The router imports { Daily }; keep both import styles working.
export { Daily };
