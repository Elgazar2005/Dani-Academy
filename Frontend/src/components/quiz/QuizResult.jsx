import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Img, Ph } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";

// End of the daily questions: score ring (or the happy mascot when everything is right), what you earned, next steps.
export default function QuizResult({ score, total, coins, streakDays, wrong, onMascot, onRedo }) {
  const { t } = useTranslation();
  const pct = Math.round((score / total) * 100);
  const all = score === total;
  return (
    <div className="card result" style={{ maxWidth: 640, margin: "0 auto", width: "100%" }}>
      {all ? (
        <Img name="d_cool" w={104} h={172} style={{ margin: "0 auto" }} />
      ) : (
        <div className="ring" style={{ "--p": `${pct}%` }}>
          <div><b>{score}/{total}</b></div>
        </div>
      )}
      <h2>{all ? t("student.daily.result.all") : score ? t("student.daily.result.good") : t("student.daily.result.keep")}</h2>
      <div className="gains">
        <div className="gain"><b>+{coins}</b><span className="cap muted">{t("student.daily.result.coins")}</span></div>
        <div className="gain"><b>{t("student.streak.daysShort", { count: streakDays })}</b><span className="cap muted">{t("student.daily.result.streak")}</span></div>
        <div className="gain"><b>#3</b><span className="cap muted">{t("student.daily.result.rank")}</span></div>
      </div>
      <div className="row" style={{ flexWrap: "wrap", justifyContent: "center" }}>
        {wrong > 0 && (
          <Link className="btn btn-s" to={studentPath.mistakes}><Ph n="arrow-counter-clockwise" />{t("student.daily.result.review", { count: wrong })}</Link>
        )}
        <Link className="btn btn-p" to={studentPath.leaderboard}><Ph n="trophy" />{t("student.daily.result.board")}</Link>
      </div>
      <div className="row" style={{ justifyContent: "center", flexWrap: "wrap" }}>
        <button type="button" className="btn btn-t" onClick={onMascot}>{t("student.daily.result.again")}</button>
        <button type="button" className="btn btn-t" onClick={onRedo}>{t("student.daily.result.replay")}</button>
      </div>
    </div>
  );
}
