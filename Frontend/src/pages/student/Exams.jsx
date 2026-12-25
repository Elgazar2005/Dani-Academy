import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useExams } from "../../api/hooks/useExams";
import Page from "./Page";
import { Chip, CloseBtn, Modal, PW, PageHead, Ph } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

export default function Exams() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: exams, isLoading } = useExams();
  const [detail, setDetail] = useState(null);
  const when = (e) => (e.until ? t(`student.exams.when.${e.state}`, { date: fmt(e.until, "EEE, MMM d · h:mm a") }) : null);

  return (
    <Page>
      <PageHead title={t("student.exams.title")} sub={t("student.exams.sub")} />
      <div className="tabs" role="tablist">
        <button type="button" className="tab" role="tab" aria-selected="true"><Ph n="exam" />{t("student.exams.tabUpcoming")}</button>
        <Link className="tab" role="tab" aria-selected="false" to={studentPath.grades}><Ph n="chart-bar" />{t("student.exams.tabPast")}</Link>
      </div>
      {isLoading ? (
        <div className="grid" aria-hidden="true">
          {[0, 1, 2].map((i) => <div key={i} className="skel" style={{ height: 300 }} />)}
        </div>
      ) : (
        <div className="grid">
          {exams.map((e) => (
            <article className="card lc ec" key={e.id}>
              <PW ch={e.ch || 4} num={e.ch ? String(e.ch) : "M"} title={e.title} img={e.img} lock={e.state === "soon"} />
              <div className="body">
                <span className="cap muted" style={{ fontWeight: 600 }}>
                  {e.ch ? `${t("student.chapterN", { n: e.ch })} · ${t(`student.chapters.${e.ch}`)}` : t("student.exams.allChapters")}
                </span>
                <h3>{e.title}</h3>
                <div className="meta">
                  <span><Ph n="list-numbers" />{t("student.exams.questions", { count: e.q })}</span>
                  <span><Ph n="timer" />{t("student.exams.minutes", { count: e.min })}</span>
                </div>
                {e.until && <span className="tiny"><Ph n="calendar" />{when(e)}</span>}
              </div>
              <div className="foot">
                {e.state === "done" ? (
                  <Chip tone="c-ok" icon="check">{e.score}</Chip>
                ) : e.state === "open" ? (
                  <Chip tone="c-brand">{t("student.exams.openNow")}</Chip>
                ) : e.state === "soon" ? (
                  <Chip>{t("student.exams.notOpen")}</Chip>
                ) : (
                  <Chip tone="c-bad">{t("student.exams.missed")}</Chip>
                )}
                <button type="button" className={`btn ${e.state === "open" ? "btn-p" : "btn-s"}`} onClick={() => setDetail(e)}>
                  {e.state === "done" ? t("student.exams.reviewAnswers") : t("student.exams.details")}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {detail && (
        <Modal label={detail.title} onClose={() => setDetail(null)}>
          <div className="between"><h2>{detail.title}</h2><CloseBtn onClose={() => setDetail(null)} /></div>
          <dl className="kv">
            <dt>{t("student.exams.dQuestions")}</dt><dd>{t("student.exams.dMcq", { count: detail.q })}</dd>
            <dt>{t("student.exams.dTime")}</dt><dd>{t("student.exams.dOnceStart", { count: detail.min })}</dd>
            <dt>{t("student.exams.dAttempts")}</dt><dd>{t("student.exams.dOne")}</dd>
            <dt>{t("student.exams.dWhen")}</dt><dd>{when(detail) ?? t("student.exams.finished")}</dd>
            {detail.score && (<><dt>{t("student.exams.dScore")}</dt><dd>{detail.score}</dd></>)}
          </dl>
          <p className="cap muted">{t("student.exams.note")}</p>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-s" onClick={() => setDetail(null)}>{t("student.common.close")}</button>
            {detail.state === "open" && <Link className="btn btn-p" to={studentPath.exam(detail.id)}>{t("student.exams.startNow")}</Link>}
            {detail.state === "done" && <Link className="btn btn-p" to={studentPath.mistakes}>{t("student.exams.reviewAnswers")}</Link>}
          </div>
        </Modal>
      )}
    </Page>
  );
}
