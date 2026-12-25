import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useGrades } from "../../api/hooks/useGrades";
import Page from "./Page";
import { PageHead, ResultChip, Stat } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const FILTERS = ["all", "homework", "lessonQuiz", "chapterExam", "daily"];

export default function Grades() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: grades, isLoading } = useGrades();
  const [f, setF] = useState("all");
  const rows = (grades ?? []).filter((g) => f === "all" || g.kind === f);
  const avg = grades?.length ? (grades.reduce((a, g) => a + g.s / g.m, 0) / grades.length) * 100 : 0;
  const best = grades?.reduce((b, g) => (!b || g.s / g.m > b.s / b.m ? g : b), null);

  return (
    <Page>
      <PageHead title={t("student.grades.title")} sub={t("student.grades.sub")} />
      <div className="stats three">
        <Stat icon="chart-line-up" tone="c-navy" value={`${avg.toFixed(1)}%`} label={t("student.grades.average")} />
        <Stat icon="list-checks" tone="c-grey" value={grades?.length ?? "–"} label={t("student.grades.done")} />
        <Stat icon="medal" tone="c-ok" value={best ? `${best.s} / ${best.m}` : "–"} label={best ? t("student.grades.best", { name: best.title }) : t("student.grades.bestNone")} />
      </div>
      <div className="chips">
        {FILTERS.map((k) => (
          <button key={k} type="button" className="fchip" aria-pressed={f === k} onClick={() => setF(k)}>
            {t(`student.kind.${k}`)}
          </button>
        ))}
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        {isLoading ? (
          <div className="skel" style={{ height: 240 }} aria-hidden="true" />
        ) : (
          <table className="tbl resp">
            <thead>
              <tr>
                <th>{t("student.grades.assessment")}</th>
                <th className="hm">{t("student.grades.type")}</th>
                <th>{t("student.grades.score")}</th>
                <th className="hm">{t("student.grades.date")}</th>
                <th>{t("student.grades.result")}</th>
                <th><span className="sr">{t("student.grades.actions")}</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((g) => (
                <tr key={g.id}>
                  <td>
                    <b>{g.title}</b>
                    <div className="cap muted mobile-only">{t(`student.kind.${g.kind}`)} · {fmt(g.date, "MMM d")}</div>
                  </td>
                  <td className="hm">{t(`student.kind.${g.kind}`)}</td>
                  <td><b>{g.s} / {g.m}</b></td>
                  <td className="hm muted">{fmt(g.date, "MMM d")}</td>
                  <td><ResultChip ratio={g.s / g.m} /></td>
                  <td style={{ textAlign: "end" }}>
                    <Link className="btn btn-t" to={studentPath.mistakes}>
                      {g.s < g.m ? t("student.grades.reviewWrong", { count: g.m - g.s }) : t("student.lesson.review")}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="cap muted">{t("student.grades.note")}</p>
    </Page>
  );
}
