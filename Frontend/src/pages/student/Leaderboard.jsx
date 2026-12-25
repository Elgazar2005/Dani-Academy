import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useLeaderboard } from "../../api/hooks/useStreak";
import Page from "./Page";
import { Img, PageHead, Ph } from "./parts";
import { studentPath } from "./paths";

const initials = (n) => n.split(" ").map((x) => x[0]).join("");

export default function Leaderboard() {
  const { t, i18n } = useTranslation();
  const { data: lb, isLoading } = useLeaderboard();
  const [scope, setScope] = useState("center");
  const [period, setPeriod] = useState("week");
  const num = (n) => n.toLocaleString(i18n.language === "ar" ? "ar-EG" : "en-US");

  if (isLoading || !lb)
    return (
      <Page>
        <PageHead title={t("student.leaderboard.title")} sub={t("student.leaderboard.sub")} />
        <div className="skel" style={{ height: 360 }} aria-hidden="true" />
      </Page>
    );

  const data = lb[scope][period];
  const top = data.slice(0, 3);
  const rest = data.slice(3);
  const me = lb.rank[scope][period];
  const meRow = data.findIndex((r) => r[2]);
  const ahead = meRow > 0 ? data[meRow - 1] : null;

  return (
    <Page>
      <PageHead title={t("student.leaderboard.title")} sub={t("student.leaderboard.sub")}>
        <select className="sel" value={period} onChange={(e) => setPeriod(e.target.value)} aria-label={t("student.leaderboard.period")}>
          <option value="week">{t("student.leaderboard.week")}</option>
          <option value="term">{t("student.leaderboard.term")}</option>
        </select>
      </PageHead>
      <div className="seg" role="group" aria-label={t("student.leaderboard.scope")}>
        {["center", "batch"].map((k) => (
          <button key={k} type="button" aria-pressed={scope === k} onClick={() => setScope(k)}>{t(`student.leaderboard.${k}`)}</button>
        ))}
      </div>
      <div className="g2">
        <div className="card">
          <div className="between pad" style={{ paddingBottom: 0 }}>
            <h2>{t(`student.leaderboard.${scope}Name`)}</h2>
            <span className="cap muted">{t(`student.leaderboard.${scope}Sub`, { count: lb[scope].size })}</span>
          </div>
          <div className="podium">
            {[1, 0, 2].map((i) => (
              <div className={`pod p${i + 1}`} key={i}>
                <div className="av" style={i === 0 ? { background: "var(--brand)" } : undefined}>{initials(top[i][0])}</div>
                <b>{top[i][0]}{top[i][2] ? ` · ${t("student.leaderboard.you")}` : ""}</b>
                <span className="cap muted row" style={{ gap: 4 }}><Ph n="coins" style={{ fontSize: 14, color: "var(--brand)" }} />{num(top[i][1])}</span>
                <div className="blk">{i + 1}</div>
              </div>
            ))}
          </div>
          <div className="sep" />
          <div className="lb" style={{ paddingTop: 12 }}>
            {rest.map((r, i) => (
              <div className={`lr ${r[2] ? "you" : ""}`} key={r[0]}>
                <span className="n">{r[2] ? me : i + 4}</span>
                <div className="av" style={{ width: 36, height: 36, fontSize: 12 }}>{initials(r[0])}</div>
                <b>{r[0]}{r[2] ? ` · ${t("student.leaderboard.you")}` : ""}</b>
                <span className="r"><Ph n="coins" />{num(r[1])}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="stack">
          <div className="card pad stack rankc">
            <Img name="d_trophy" w={96} h={112} className="rankimg" />
            <span className="cap muted" style={{ fontWeight: 600 }}>{t("student.leaderboard.yourRank")}</span>
            <div className="row">
              <b className="disp" style={{ fontSize: 36, lineHeight: "40px" }}>#{me}</b>
              <span className="chip c-ok"><Ph n="arrow-up" />{t("student.leaderboard.up", { n: 2 })}</span>
            </div>
            <p className="muted">
              {ahead ? t("student.leaderboard.toPass", { coins: num(ahead[1] - data[meRow][1]), name: ahead[0] }) : t("student.leaderboard.lead")}. {t("student.leaderboard.todayUp", { coins: 24 })}
            </p>
            <div className="bar"><i style={{ width: `${ahead ? Math.round((data[meRow][1] / ahead[1]) * 100) : 100}%` }} /></div>
            <Link className="btn btn-p" to={studentPath.daily}>{t("student.leaderboard.earn")}</Link>
          </div>
          <div className="card pad">
            <h3>{t("student.leaderboard.namesTitle")}</h3>
            <p className="muted" style={{ marginTop: 4 }}>{t("student.leaderboard.namesHint")}</p>
          </div>
        </div>
      </div>
    </Page>
  );
}
