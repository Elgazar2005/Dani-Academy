import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Chip, Img, PW, Ph, coverTitle, lessonTitle } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";
import { useFmt } from "../../pages/student/useFmt";
import LessonProgress from "./LessonProgress";

// st: locked | open | done | expired | free. tab: which lessons tab the card is shown in.
export default function LessonCard({ l, st, tab = "online" }) {
  const { t } = useTranslation();
  const fmt = useFmt();
  const center = tab === "center";
  const to = studentPath.lesson(l.id);
  const btn = (cls, text, icon) => (
    <Link className={`btn ${cls}`} to={to}>
      {icon && <Ph n={icon} />}
      {text}
    </Link>
  );

  let foot;
  if (st === "locked" && center)
    foot = (
      <>
        <span className="tiny"><Ph n="qr-code" />{t("student.lessons.unlocksOnAttend")}</span>
        {btn("btn-s", t("student.lesson.details"))}
      </>
    );
  else if (st === "locked")
    foot = (
      <>
        <div className="price">
          <b>{t("student.egp", { n: l.price })}</b>
          {l.old && <s>{t("student.egp", { n: l.old })}</s>}
        </div>
        {btn("btn-p", t("student.lesson.unlock"), "lock-simple-open")}
      </>
    );
  else if (st === "expired")
    foot = (
      <>
        <Chip icon="clock-counter-clockwise">{t("student.lesson.ended")}</Chip>
        {btn("btn-s", t("student.lesson.renew", { price: l.price }))}
      </>
    );
  else if (st === "free")
    foot = (
      <>
        <Chip tone="c-ok" icon="gift">{t("student.lesson.free")}</Chip>
        {btn("btn-s", t("student.lesson.watch"))}
      </>
    );
  else
    foot = (
      <>
        <Chip tone={st === "done" ? "c-ok" : "c-navy"} icon={st === "done" ? "check" : "lock-simple-open"}>
          {st === "done" ? t("student.lesson.completed") : t("student.lesson.unlocked")}
        </Chip>
        {btn(st === "done" ? "btn-s" : "btn-p", st === "done" ? t("student.lesson.review") : t("student.lesson.continue"))}
      </>
    );

  let sub = null;
  if (st === "locked" && center && l.center)
    sub = <span className="tiny"><Ph n="calendar" />{l.center === "pack" ? t("student.lesson.pack") : fmt(l.center)}</span>;
  else if ((st === "open" || st === "done") && l.access)
    sub = (
      <span className="tiny">
        <Ph n="hourglass" />
        {l.access.kind === "until"
          ? t("student.lesson.until", { date: fmt(l.access.date) })
          : t("student.lesson.viewsLeft", { left: l.access.left, of: l.access.of })}
      </span>
    );

  return (
    <article className="card lc">
      <PW img={l.img} ch={l.ch} num={l.num} title={coverTitle(t, l)} isNew={l.isNew} free={l.free} lock={st === "locked" || st === "expired"} />
      <div className="body">
        <span className="cap muted" style={{ fontWeight: 600 }}>
          {l.ch ? `${t("student.chapterN", { n: l.ch })} · ${t(`student.chapters.${l.ch}`)}` : t("student.lesson.extra")}
        </span>
        <h3>{lessonTitle(t, l)}</h3>
        <div className="meta">
          <span><Ph n="clock" />{l.dur}</span>
          <span><Ph n="stack" />{t("student.lesson.parts", { count: l.parts })}</span>
          <span><Img name="dn" w={16} h={16} contain={false} style={{ borderRadius: 9999 }} />{t("student.teacher")}</span>
        </div>
        {sub}
        {l.progress > 0 && st !== "locked" && <LessonProgress value={l.progress} label={lessonTitle(t, l)} />}
      </div>
      <div className="foot">{foot}</div>
    </article>
  );
}
