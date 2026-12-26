import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useLesson } from "../../api/hooks/useLessons";
import LessonResources from "../../components/lesson/LessonResources";
import LessonVideo from "../../components/lesson/LessonVideo";
import { actions, lessonStatus, useStudent } from "../../mock/studentStore";
import Page from "./Page";
import Redeem from "./Redeem";
import { Chip, CloseBtn, Img, Modal, Ph, lessonTitle, toast } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const RULE = { week: ["calendar-blank", "ruleWeek"], views: ["eye", "ruleViews"], life: ["infinity", "ruleLife"] };

export default function LessonDetail() {
  const params = useParams();
  const id = params.lessonId ?? params.id;
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: l, isLoading } = useLesson(id);
  const s = useStudent();
  const [dialog, setDialog] = useState(null); // "buy" | "short" | "code"

  if (isLoading)
    return (
      <Page>
        <div className="skel" style={{ height: 40, width: 240 }} aria-hidden="true" />
        <div className="skel" style={{ aspectRatio: "16/9" }} aria-hidden="true" />
      </Page>
    );
  if (!l)
    return (
      <Page>
        <Link className="back" to={studentPath.lessons}><Ph n="arrow-left" />{t("student.lesson.backAll")}</Link>
        <div className="card empty">
          <Img name="d_huh" w={100} h={128} />
          <h3>{t("student.lesson.notFound")}</h3>
          <p className="muted">{t("student.lesson.notFoundHint")}</p>
          <Link className="btn btn-s" to={studentPath.lessons}>{t("student.lesson.backAll")}</Link>
        </div>
      </Page>
    );

  const st = lessonStatus(l, s.unlocked);
  const open = st !== "locked" && st !== "expired";
  const [ruleIcon, ruleKey] = RULE[l.rule || "week"];
  const title = lessonTitle(t, l);
  const chapter = l.ch ? `${t("student.chapterN", { n: l.ch })} · ${t(`student.chapters.${l.ch}`)}` : t("student.lesson.extra");

  const pay = () => {
    setDialog(s.wallet < l.price ? "short" : "buy");
  };
  const confirm = () => {
    actions.buy(l.id);
    setDialog(null);
    toast(t("student.lesson.unlockedToast", { name: title }));
  };

  let accessText;
  if (!open) accessText = st === "expired" ? t("student.lesson.accessEnded") : t("student.lesson.notUnlocked");
  else if (l.free) accessText = t("student.lesson.freeForAll");
  else {
    const a = s.unlocked.includes(l.id) && l.access;
    accessText = a ? (
      <>
        {a.kind === "until" ? t("student.lesson.until", { date: fmt(a.date) }) : t("student.lesson.viewsLeft", { left: a.left, of: a.of })}
        <br />
        {l.via?.kind === "attended" ? t("student.lesson.viaAttended", { date: fmt(l.via.date) }) : l.via?.kind === "wallet" ? t("student.lesson.viaWallet") : ""}
      </>
    ) : (
      t("student.lesson.openNow")
    );
  }

  return (
    <Page>
      <nav className="crumb" aria-label={t("student.lesson.crumb")}>
        <Link to={studentPath.lessons}>{t("student.lessons.title")}</Link>
        <Ph n="caret-right" style={{ fontSize: 14 }} />
        <span>{l.ch ? t("student.chapterN", { n: l.ch }) : t("student.lesson.extra")}</span>
        <Ph n="caret-right" style={{ fontSize: 14 }} />
        <span style={{ color: "var(--text)" }}>{l.name ?? l.title ?? t("student.lesson.num", { num: l.num })}</span>
      </nav>

      <div className="lp">
        <div className="stack" style={{ gap: 24 }}>
          <LessonVideo l={l} st={st} />
          <div>
            <h1>{title}</h1>
            <p className="muted" style={{ marginTop: 4 }}>{chapter} · {l.dur} · {t("student.teacher")}</p>
          </div>
          {!open && (
            <div>
              <h2 style={{ marginBottom: 12 }}>{t("student.lesson.unlockThis")}</h2>
              <div className="ways">
                <div className="card way">
                  <div className="ico c-navy"><Ph n="qr-code" /></div>
                  <h3>{t("student.lesson.wayAttend")}</h3>
                  <p>{t("student.lesson.wayAttendHint", { when: l.center instanceof Date ? fmt(l.center, "EEE, MMM d") : t("student.lesson.nextClass") })}</p>
                  <Link className="btn btn-s" to={studentPath.profile}>{t("student.lessons.showQr")}</Link>
                </div>
                <div className="card way">
                  <div className="ico"><Ph n="wallet" /></div>
                  <h3>{t("student.lesson.wayWallet")}</h3>
                  <p>
                    {t("student.egp", { n: l.price })}
                    {l.old && <> <s>{t("student.egp", { n: l.old })}</s></>}. {t("student.lesson.balanceIs", { n: s.wallet })}
                  </p>
                  <button type="button" className="btn btn-p" onClick={pay}>{t("student.lesson.pay", { n: l.price })}</button>
                </div>
                <div className="card way">
                  <div className="ico c-ok"><Ph n="ticket" /></div>
                  <h3>{t("student.lesson.wayCode")}</h3>
                  <p>{t("student.lesson.wayCodeHint")}</p>
                  <button type="button" className="btn btn-s" onClick={() => setDialog("code")}>{t("student.lesson.enterCode")}</button>
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="stack">
          <LessonResources l={l} open={open} />
          {open && l.ch > 0 && (
            <div className="card pad stack chal">
              <div className="row">
                <div className="ico"><Ph n="target" w="duotone" /></div>
                <div style={{ flex: 1 }}>
                  <h3>{t("student.lesson.challenge")}</h3>
                  <p className="cap muted">{t("student.lesson.challengeHint")}</p>
                </div>
                <Chip icon="coins" iconW="fill" style={{ background: "var(--cyan-soft)", color: "var(--cyan-ink)" }}>+40</Chip>
              </div>
              <button type="button" className="btn btn-s" onClick={() => toast(t("student.lesson.challengeSoon"), "target")}>{t("student.lesson.startChallenge")}</button>
            </div>
          )}
          <div className="card pad">
            <h3>{t("student.lesson.access")}</h3>
            <p className="row" style={{ gap: 8, marginTop: 8 }}>
              <Ph n={ruleIcon} w="duotone" style={{ fontSize: 20, color: "var(--brand)" }} />
              <b>{t(`student.lesson.${ruleKey}`)}</b>
            </p>
            <p className="muted" style={{ marginTop: 4 }}>{accessText}</p>
          </div>
        </aside>
      </div>

      {dialog === "code" && <Redeem lessonId={l.id} onClose={() => setDialog(null)} />}
      {dialog === "short" && (
        <Modal label={t("student.lesson.noBalance")} onClose={() => setDialog(null)}>
          <div className="between"><h2>{t("student.lesson.noBalance")}</h2><CloseBtn onClose={() => setDialog(null)} /></div>
          <p className="muted">{t("student.lesson.noBalanceHint", { price: l.price, balance: s.wallet })}</p>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-s" onClick={() => setDialog(null)}>{t("student.common.cancel")}</button>
            <button type="button" className="btn btn-p" onClick={() => setDialog("code")}>{t("student.redeem.title")}</button>
          </div>
        </Modal>
      )}
      {dialog === "buy" && (
        <Modal label={t("student.lesson.confirmTitle", { name: title })} onClose={() => setDialog(null)}>
          <div className="between"><h2>{t("student.lesson.confirmTitle", { name: title })}</h2><CloseBtn onClose={() => setDialog(null)} /></div>
          <p className="muted">{t("student.lesson.confirmHint", { price: l.price })}</p>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-s" onClick={() => setDialog(null)}>{t("student.common.cancel")}</button>
            <button type="button" className="btn btn-p" onClick={confirm}>{t("student.lesson.pay", { n: l.price })}</button>
          </div>
        </Modal>
      )}
    </Page>
  );
}
