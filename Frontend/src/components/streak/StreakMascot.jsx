/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CloseBtn, Img, Modal } from "../../pages/student/parts";

export const mascotLevel = (n) => (n >= 7 ? 3 : n >= 4 ? 2 : 1);
export const mascotImage = (n) => (mascotLevel(n) === 3 ? "d_bfire" : mascotLevel(n) === 2 ? "d_fist" : "d_laptop");

// Pop-up shown after the last daily question. The 3, 4 and 7 buttons are demo shortcuts to preview other levels.
export default function StreakMascot({ n: start, onClose }) {
  const { t } = useTranslation();
  const [n, setN] = useState(start);
  const lv = mascotLevel(n);
  const goal = n < 7 ? 7 : n < 14 ? 14 : 30;
  const sub = lv === 3 ? t("student.mascot.sub3") : lv === 2 ? t("student.mascot.sub2", { count: goal - n }) : t("student.mascot.sub1");
  return (
    <Modal label={t("student.mascot.done")} onClose={onClose}>
      <div className="between">
        <span className="cap muted">{t("student.mascot.done")}</span>
        <CloseBtn onClose={onClose} />
      </div>
      <div className="mascot">
        <div className="bub">{t(`student.mascot.bubble${lv}`)}</div>
        <Img name={mascotImage(n)} w={200} h={236} className="dnimg" />
      </div>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 24, lineHeight: "32px" }}>{t("student.streak.days", { count: n })}</h2>
        <p className="muted" style={{ marginTop: 4 }}>{sub}</p>
      </div>
      <div className="mile">
        <div className="between cap">
          <b>{t("student.mascot.milestone", { count: goal })}</b>
          <span className="muted">{Math.min(n, goal)} / {goal}</span>
        </div>
        <div className="segs">
          {Array.from({ length: goal }, (_, i) => (
            <i key={i} className={i < n ? "on" : ""} />
          ))}
        </div>
      </div>
      <button type="button" className="btn btn-p btn-lg" onClick={onClose}>{t("student.common.continue")}</button>
      <div className="prev">
        <span className="cap muted">{t("student.mascot.demo")}</span>
        {[3, 4, 7].map((x) => (
          <button key={x} type="button" className="btn btn-t" style={{ padding: "4px 8px" }} onClick={() => setN(x)}>{x}</button>
        ))}
      </div>
    </Modal>
  );
}
