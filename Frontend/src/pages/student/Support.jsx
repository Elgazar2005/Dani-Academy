import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useLessons } from "../../api/hooks/useLessons";
import { actions, useStudent } from "../../mock/studentStore";
import { ChatPanel } from "./Chat";
import Page from "./Page";
import { Chip, PageHead, Ph, lessonTitle, toast } from "./parts";
import { useFmt } from "./useFmt";

const CATS = { tech: "bug", subject: "code", general: "chat-circle-dots" };
const TECH = ["video", "login", "wallet", "qr", "other"];

export default function Support() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { cat, tickets } = useStudent();
  const { data: lessons } = useLessons();
  const [topic, setTopic] = useState("");
  const [msg, setMsg] = useState("");
  const [bad, setBad] = useState(false);
  const [file, setFile] = useState("");

  const topics = cat === "tech" ? TECH.map((k) => t(`student.support.tech.${k}`)) : (lessons ?? []).filter((l) => l.ch).map((l) => lessonTitle(t, l));
  const send = () => {
    if (!msg.trim()) return setBad(true);
    actions.addTicket({ id: `T-${1043 + tickets.length}`, cat, t: topic || topics[0], date: new Date(), st: "open" });
    setMsg("");
    setFile("");
    setBad(false);
    toast(t("student.support.sent"), "paper-plane-tilt");
  };

  return (
    <Page help={false}>
      <PageHead title={t("student.support.title")} sub={t("student.support.sub")} mascot="d_headset" />
      <div className="cats" role="radiogroup" aria-label={t("student.support.category")}>
        {Object.entries(CATS).map(([k, icon]) => (
          <button key={k} type="button" role="radio" aria-checked={cat === k} className="card catc" onClick={() => { actions.setCat(k); setTopic(""); }}>
            <span className="ico"><Ph n={icon} w="duotone" /></span>
            <b>{t(`student.support.cat.${k}`)}</b>
            <span className="cap muted">{t(`student.support.cat.${k}Hint`)}</span>
          </button>
        ))}
      </div>
      {cat === "general" ? (
        <ChatPanel />
      ) : (
        <>
          <div className="g2 sup">
            <div className="card pad stack">
              <h2>{t(cat === "tech" ? "student.support.techTitle" : "student.support.subjectTitle")}</h2>
              <div className="field">
                <label htmlFor="tt">{t(cat === "tech" ? "student.support.techAbout" : "student.support.whichLesson")}</label>
                <select className="sel inp" id="tt" value={topic || topics[0] || ""} onChange={(e) => setTopic(e.target.value)}>
                  {topics.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="tm">{t("student.support.message")}</label>
                <textarea className={`inp ${bad ? "err" : ""}`} id="tm" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t(cat === "tech" ? "student.support.techPh" : "student.support.subjectPh")} />
                {bad && <span className="errt">{t("student.support.empty")}</span>}
              </div>
              <label className="drop">
                <Ph n="image" w="duotone" />
                <span>{file || <>{t("student.support.screenshot")} <span className="muted">{t("student.support.optional")}</span></>}</span>
                <input type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files[0]?.name ?? "")} />
              </label>
              <div className="between" style={{ flexWrap: "wrap", gap: 8 }}>
                <span className="cap muted">{t(cat === "tech" ? "student.support.eta" : "student.support.etaSubject")}</span>
                <button type="button" className="btn btn-p" onClick={send}><Ph n="paper-plane-tilt" />{t("student.support.send")}</button>
              </div>
            </div>
            <div className="card pad stack">
              <h2>{t("student.support.requests")}</h2>
              <div className="list">
                {tickets.map((k) => (
                  <div className="li" key={k.id}>
                    <div className="ico"><Ph n={CATS[k.cat]} w="duotone" /></div>
                    <div>
                      <b>{k.t}</b>
                      <span className="cap muted">{k.id} · {fmt(k.date, "MMM d")}</span>
                    </div>
                    <span className="r"><Chip tone={k.st === "open" ? "c-warn" : "c-ok"}>{t(`student.support.st.${k.st}`)}</Chip></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <ChatPanel />
        </>
      )}
    </Page>
  );
}
