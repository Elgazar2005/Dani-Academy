/* eslint-disable react-refresh/only-export-components */
import { useTranslation } from "react-i18next";
import { Chip, Img } from "../../pages/student/parts";
import { actions, streakInfo, useStudent } from "../../mock/studentStore";
import StreakBadge from "./StreakBadge";
import StreakCalendar from "./StreakCalendar";
import { mascotImage } from "./StreakMascot";

export function streakText(t, s) {
  const info = streakInfo(s);
  const next = info.n + 1;
  const map = {
    activeOpen: [t("student.streak.days", { count: info.n }), t("student.streak.finishToday", { count: next })],
    activeDone: [t("student.streak.days", { count: info.n }), t("student.streak.doneToday")],
    newNone: [t("student.streak.none"), t("student.streak.startOne")],
    newDone: [t("student.streak.days", { count: 1 }), t("student.streak.dayOne")],
    brokenNone: [t("student.streak.ended"), t("student.streak.missed")],
    brokenDone: [t("student.streak.days", { count: 1 }), t("student.streak.newStarts")],
  };
  return { ...info, title: map[info.key][0], sub: map[info.key][1] };
}

// The little mascot next to the streak. Opens the milestone pop-up.
export function Buddy({ s, onOpen }) {
  const { t } = useTranslation();
  const info = streakInfo(s);
  const sad = s.mode === "broken" && !s.dq.counted;
  return (
    <button type="button" className="buddy" onClick={onOpen} aria-label={t("student.streak.openBuddy")}>
      <Img name={sad ? "d_sad" : mascotImage(info.n)} w={64} h={76} />
    </button>
  );
}

// Streak card used beside the daily questions. The Active / New / Broken switch is a demo control.
export default function StreakCard({ onMascot }) {
  const { t } = useTranslation();
  const s = useStudent();
  const k = streakText(t, s);
  return (
    <div className="card pad stack">
      <div className="row">
        <StreakBadge state={k.badge} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <b className="sk-t">{k.title}</b>
          <p className="cap muted">{k.sub}</p>
          {k.best > 0 && <Chip style={{ marginTop: 6 }}>{t("student.streak.best", { count: k.best })}</Chip>}
        </div>
        <Buddy s={s} onOpen={onMascot} />
      </div>
      <StreakCalendar days={k.days} />
      <div className="between" style={{ flexWrap: "wrap", gap: 8 }}>
        <span className="cap muted">{t("student.streak.demo")}</span>
        <div className="seg sm">
          {["active", "new", "broken"].map((m) => (
            <button key={m} type="button" aria-pressed={s.mode === m} onClick={() => actions.setMode(m)}>
              {t(`student.streak.mode.${m}`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
