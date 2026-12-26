import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useAttendance } from "../../api/hooks/useAttendance";
import { wallet } from "../../mock/student";
import Page from "./Page";
import { Chip, CloseBtn, Modal, PageHead, Ph, Stat, toast } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const TONE = { present: ["c-ok", "check"], late: ["c-warn", "clock"], absent: ["c-bad", "x"] };
const REASONS = ["absent", "late", "unlock", "other"];

export default function Attendance() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: rows, isLoading } = useAttendance();
  const [report, setReport] = useState(null);
  const pct = ((wallet.attended / wallet.totalClasses) * 100).toFixed(1);

  return (
    <Page>
      <PageHead title={t("student.attendance.title")} sub={t("student.attendance.sub")}>
        <Link className="btn btn-s" to={studentPath.profile}><Ph n="qr-code" />{t("student.lessons.showQr")}</Link>
      </PageHead>
      <div className="stats three">
        <Stat icon="calendar-check" value={`${pct}%`} label={t("student.attendance.rate")} />
        <Stat icon="checks" value={`${wallet.attended} / ${wallet.totalClasses}`} label={t("student.home.attended")} />
        <Stat icon="clock" value={fmt(wallet.nextClass, "EEE, h:mm a")} label={t("student.attendance.next")} />
      </div>
      <div className="card">
        <div className="pad" style={{ paddingBottom: 8 }}>
          <h2>{t("student.attendance.recent")}</h2>
          <p className="muted">{t("student.attendance.recentHint")}</p>
        </div>
        {isLoading ? (
          <div className="skel" style={{ height: 200, margin: 24 }} aria-hidden="true" />
        ) : (
          <div className="tl">
            {rows.map((a) => {
              const [tone, icon] = TONE[a.status];
              return (
                <div className="tli" key={a.id}>
                  <span className={`td ${tone}`}><Ph n={icon} w="bold" /></span>
                  <div className="tb">
                    <b>{fmt(a.date, "EEE, MMM d · h:mm a")}</b>
                    <div className="row">
                      <Chip tone={tone}>{t(`student.attendance.status.${a.status}`)}</Chip>
                      {a.unlocked ? (
                        <Link className="tiny" to={studentPath.lesson(a.unlocked)}><Ph n="lock-simple-open" />{t("student.attendance.unlocked", { num: a.lesson })}</Link>
                      ) : (
                        <span className="tiny">{t("student.attendance.nothing")}</span>
                      )}
                    </div>
                  </div>
                  <button type="button" className="btn btn-t" onClick={() => setReport(a)}><Ph n="flag" />{t("student.attendance.report")}</button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {report && (
        <Modal label={t("student.attendance.report")} onClose={() => setReport(null)}>
          <div className="between"><h2>{t("student.attendance.report")}</h2><CloseBtn onClose={() => setReport(null)} /></div>
          <p className="muted">{fmt(report.date, "EEE, MMM d")} · {t("student.attendance.markedAs", { status: t(`student.attendance.status.${report.status}`) })}</p>
          <div className="field">
            <label htmlFor="why">{t("student.attendance.what")}</label>
            <select className="sel inp" id="why">
              {REASONS.map((k) => <option key={k}>{t(`student.attendance.reason.${k}`)}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="note">{t("student.attendance.details")}</label>
            <textarea className="inp" id="note" rows={3} placeholder={t("student.attendance.detailsPh")} />
          </div>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-s" onClick={() => setReport(null)}>{t("student.common.cancel")}</button>
            <button type="button" className="btn btn-p" onClick={() => { setReport(null); toast(t("student.attendance.sent"), "paper-plane-tilt"); }}>{t("student.attendance.send")}</button>
          </div>
        </Modal>
      )}
    </Page>
  );
}
