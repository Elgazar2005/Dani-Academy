import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useLessons } from "../../api/hooks/useLessons";
import LessonList from "../../components/lesson/LessonList";
import { lessonStatus, useStudent } from "../../mock/studentStore";
import Page from "./Page";
import { Img, PageHead, Ph } from "./parts";
import { studentPath } from "./paths";

const TABS = [["online", "monitor-play"], ["center", "buildings"], ["free", "gift"], ["mine", "user"]];
const STATUSES = ["all", "locked", "open", "done", "expired"];

export default function Lessons() {
  const { t } = useTranslation();
  const { data: lessons, isLoading } = useLessons();
  const { unlocked } = useStudent();
  const [tab, setTab] = useState("online");
  const [ch, setCh] = useState("all");
  const [st, setSt] = useState("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    let rows = (lessons ?? []).map((lesson) => ({ lesson, st: lessonStatus(lesson, unlocked) }));
    rows = rows.filter(({ lesson: l }) =>
      tab === "free" ? l.free : tab === "mine" ? unlocked.includes(l.id) || l.expired || (l.free && l.progress) : !l.free,
    );
    if (ch !== "all") rows = rows.filter(({ lesson }) => String(lesson.ch) === ch);
    if (st !== "all") rows = rows.filter((r) => r.st === st);
    const needle = q.trim().toLowerCase();
    if (needle)
      rows = rows.filter(({ lesson: l }) => `${l.name ?? l.title ?? ""} ${l.num ?? ""} ${l.id}`.toLowerCase().includes(needle));
    return rows;
  }, [lessons, unlocked, tab, ch, st, q]);

  const clear = () => {
    setCh("all");
    setSt("all");
    setQ("");
  };
  const paid = (lessons ?? []).filter((l) => !l.free).length;

  return (
    <Page>
      <PageHead title={t("student.lessons.title")} sub={t("student.lessons.sub", { count: paid })} />
      <div className="tabs" role="tablist">
        {TABS.map(([k, icon]) => (
          <button key={k} type="button" role="tab" className="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            <Ph n={icon} />
            {t(`student.lessons.tab.${k}`)}
          </button>
        ))}
      </div>
      {tab === "center" && (
        <div className="card pad row" style={{ gap: 16, flexWrap: "wrap" }}>
          <Img name="d_qr" w={64} h={80} />
          <div style={{ flex: 1, minWidth: 200 }}>
            <h3>{t("student.lessons.centerTitle")}</h3>
            <p className="muted">{t("student.lessons.centerHint")}</p>
          </div>
          <Link className="btn btn-s" to={studentPath.profile}>{t("student.lessons.showQr")}</Link>
        </div>
      )}
      <div className="filters">
        <label className="search">
          <Ph n="magnifying-glass" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("student.lessons.search")} aria-label={t("student.lessons.search")} />
        </label>
        <select className="sel" value={ch} onChange={(e) => setCh(e.target.value)} aria-label={t("student.lessons.chapter")}>
          <option value="all">{t("student.lessons.allChapters")}</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{t("student.chapterN", { n })}</option>
          ))}
        </select>
        <select className="sel" value={st} onChange={(e) => setSt(e.target.value)} aria-label={t("student.lessons.status")}>
          {STATUSES.map((k) => (
            <option key={k} value={k}>{t(`student.lessons.st.${k}`)}</option>
          ))}
        </select>
      </div>
      {isLoading ? (
        <div className="grid" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skel" style={{ height: 320 }} />
          ))}
        </div>
      ) : (
        <LessonList list={list} tab={tab} onClear={clear} />
      )}
    </Page>
  );
}
