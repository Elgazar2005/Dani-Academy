import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useMistakes } from "../../api/hooks/useStreak";
import { dailyQuestions } from "../../mock/student";
import { actions, useStudent } from "../../mock/studentStore";
import { promptParts } from "../../components/quiz/QuestionCard";
import Page from "./Page";
import { Chip, Img, PageHead, Ph, Stat, toast } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

// On touch screens, drag a card to the right to mark it as understood.
function Swipe({ onDone, children }) {
  const card = useRef(null);
  const start = useRef(null);
  const down = (e) => {
    if (e.pointerType === "mouse" || e.target.closest("button,a")) return;
    start.current = { x: e.clientX, y: e.clientY, on: false, dx: 0 };
  };
  const move = (e) => {
    const s = start.current;
    if (!s) return;
    s.dx = e.clientX - s.x;
    if (!s.on && Math.abs(s.dx) > 12 && Math.abs(s.dx) > Math.abs(e.clientY - s.y)) s.on = true;
    if (s.on) card.current.style.transform = `translateX(${Math.max(0, s.dx)}px)`;
  };
  const up = () => {
    const s = start.current;
    start.current = null;
    if (!s?.on) return;
    if (s.dx > card.current.offsetWidth * 0.35) {
      card.current.style.transform = "translateX(110%)";
      setTimeout(onDone, 300);
    } else card.current.style.transform = "";
  };
  return (
    <div className="swipe" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {children(card)}
    </div>
  );
}

export default function Mistakes() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: saved, isLoading } = useMistakes();
  const { dq, fixed } = useStudent();
  const [f, setF] = useState("all");

  const fromToday = dq.wrong.map((i, k) => {
    const q = dailyQuestions[i];
    return { id: `d${k}`, ch: q.chapter, q: q.prompt.replaceAll("`", ""), yours: q.options[dq.picks[i]], right: q.options[q.answer], today: true, why: q.explanation };
  });
  const all = [...fromToday, ...(saved ?? [])].filter((m) => !fixed.includes(m.id));
  const list = all.filter((m) => f === "all" || String(m.ch) === f);
  const count = (n) => all.filter((m) => m.ch === n).length;
  const most = [1, 2, 3, 4].reduce((a, n) => (count(n) > count(a) ? n : a), 1);
  const fix = (id) => {
    actions.fix(id);
    toast(t("student.mistakes.fixedToast"));
  };

  return (
    <Page>
      <PageHead title={t("student.mistakes.title")} sub={t("student.mistakes.sub")} mascot="d_mag" />
      <div className="stats three">
        <Stat icon="warning-circle" tone="c-bad" value={all.length} label={t("student.mistakes.toFix")} />
        <Stat icon="check-circle" tone="c-ok" value={9 + fixed.length} label={t("student.mistakes.fixed")} />
        <Stat icon="target" tone="c-navy" value={all.length ? t("student.chapterN", { n: most }) : "–"} label={t("student.mistakes.most")} />
      </div>
      <div className="chips">
        <button type="button" className="fchip" aria-pressed={f === "all"} onClick={() => setF("all")}>{t("student.mistakes.all", { count: all.length })}</button>
        {[1, 2, 3, 4].map((n) => (
          <button key={n} type="button" className="fchip" aria-pressed={f === String(n)} onClick={() => setF(String(n))}>
            {t("student.mistakes.chapterCount", { n, count: count(n) })}
          </button>
        ))}
      </div>
      <p className="cap muted mobile-only"><Ph n="hand-swipe-right" /> {t("student.mistakes.swipe")}</p>
      {isLoading ? (
        <div className="skel" style={{ height: 220 }} aria-hidden="true" />
      ) : list.length ? (
        list.map((m) => (
          <Swipe key={m.id} onDone={() => fix(m.id)}>
            {(ref) => (
              <>
                <div className="under"><Ph n="check-circle" w="bold" />{t("student.mistakes.understood")}</div>
                <article className="card mk" ref={ref}>
                  <div className="between" style={{ flexWrap: "wrap" }}>
                    <Chip>{t("student.chapterN", { n: m.ch })} · {t(`student.chapters.${m.ch}`)}</Chip>
                    <span className="cap muted">{m.today ? `${t("student.kind.daily")} · ${t("student.common.today")}` : `${m.src} · ${fmt(m.date, "MMM d")}`}</span>
                  </div>
                  <h3>{promptParts(m.q)}</h3>
                  <div className="ans">
                    <div className="c-bad"><small>{t("student.mistakes.yours")}</small>{m.yours}</div>
                    <div className="c-ok"><small>{t("student.mistakes.right")}</small>{m.right}</div>
                  </div>
                  <div className="why"><b style={{ color: "var(--text)" }}>{t("student.daily.why")}: </b>{m.why}</div>
                  <div className="row" style={{ flexWrap: "wrap" }}>
                    <button type="button" className="btn btn-p" onClick={() => fix(m.id)}><Ph n="check" />{t("student.mistakes.understand")}</button>
                    <Link className="btn btn-s" to={studentPath.lesson(m.ch === 2 ? "2-2" : "R1")}>{t("student.mistakes.rewatch")}</Link>
                  </div>
                </article>
              </>
            )}
          </Swipe>
        ))
      ) : (
        <div className="card empty">
          <Img name="d_trophy" w={120} h={140} />
          <h3>{t("student.mistakes.emptyTitle")}</h3>
          <p className="muted">{t("student.mistakes.emptyHint")}</p>
        </div>
      )}
    </Page>
  );
}
