import { useTranslation } from "react-i18next";
import { Chip, Ph } from "../../pages/student/parts";

// "In this lesson": video, homework and quiz, each opening after the one before it.
export default function LessonResources({ l, open }) {
  const { t } = useTranslation();
  const parts = [
    ["play-circle", t("student.lesson.partVideo"), l.dur],
    ["note-pencil", t("student.lesson.partHomework"), t("student.lesson.partHomeworkMeta")],
    ["exam", t("student.lesson.partQuiz"), t("student.lesson.partQuizMeta")],
  ].slice(0, l.parts);
  return (
    <div className="card pad">
      <h2>{t("student.lesson.inThis")}</h2>
      <div style={{ marginTop: 16 }}>
        {parts.map((p, i) => (
          <div className={`part ${open ? "" : "off"}`} key={p[0]}>
            <div className={`ico ${open ? "c-navy" : "c-grey"}`}><Ph n={p[0]} /></div>
            <div>
              <b>{p[1]}</b>
              <span className="cap muted">{p[2]}</span>
            </div>
            <span className="r">
              {open ? (
                i === 0 && l.progress === 100 ? (
                  <Ph n="check-circle" style={{ color: "var(--ok)" }} />
                ) : i === 0 ? (
                  <Chip tone="c-navy">{l.progress || 0}%</Chip>
                ) : (
                  <Chip>{t("student.lesson.next")}</Chip>
                )
              ) : (
                <Ph n="lock-simple" className="muted" />
              )}
            </span>
          </div>
        ))}
      </div>
      <p className="cap muted" style={{ marginTop: 12 }}>{t("student.lesson.order")}</p>
    </div>
  );
}
