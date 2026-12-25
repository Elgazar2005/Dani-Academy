import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { differenceInCalendarDays } from "date-fns";

import "../../locales/student";
import { useLessons } from "../../api/hooks/useLessons";
import { useGrades } from "../../api/hooks/useGrades";
import StreakBadge from "../../components/streak/StreakBadge";
import StreakCalendar from "../../components/streak/StreakCalendar";
import StreakMascot from "../../components/streak/StreakMascot";
import { Buddy, streakText } from "../../components/streak/StreakCard";
import { announcements, streak, upcomingExam, wallet } from "../../mock/student";
import { lessonStatus, mistakeCount, useStudent } from "../../mock/studentStore";
import Page from "./Page";
import Redeem from "./Redeem";
import { Bar, Chip, Img, PW, Ph, ResultChip, Stat, coverTitle, kindIcon, lessonTitle } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const MOTTOS = 6;

export default function Home() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const s = useStudent();
  const { data: lessons } = useLessons();
  const { data: grades } = useGrades();
  const [motto] = useState(() => Math.floor(Math.random() * MOTTOS));
  const [redeem, setRedeem] = useState(false);
  const [pop, setPop] = useState(false);

  const h = new Date().getHours();
  const greet = h < 5 ? "late" : h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
  const sk = streakText(t, s);
  const fresh = lessons?.find((l) => l.id === "3-2");
  const cur = lessons?.find((l) => l.id === "2-2");
  const nst = fresh && lessonStatus(fresh, s.unlocked);
  const mc = mistakeCount(s);
  const dayWord = (d) => {
    const n = differenceInCalendarDays(new Date(), d);
    return n <= 0 ? t("student.common.today") : n === 1 ? t("student.common.yesterday") : fmt(d);
  };

  return (
    <Page>
      <div className="page-h">
        <div className="greet">
          <Img name="d_wave" w={72} h={92} />
          <div>
            <span className="cap muted greetd">{fmt(new Date(), "EEEE, MMM d")}</span>
            <h1>{t(`student.home.greet.${greet}`, { name: s.me.firstName })}</h1>
            <p className="motto">{t(`student.home.motto.${motto}`)}</p>
          </div>
        </div>
      </div>

      <div className="g2">
        {fresh ? (
          <article className="hero">
            <div className="hb">
              <span className="live"><b />{t("student.home.newWeek", { date: fmt(fresh.center, "EEE, MMM d") })}</span>
              <h2>
                {t("student.lesson.num", { num: fresh.num })}
                <br />
                {fresh.name}
              </h2>
              <div className="meta2">
                <span><Ph n="folder-simple" w="duotone" />{t("student.chapterN", { n: fresh.ch })} · {t(`student.chapters.${fresh.ch}`)}</span>
                <span><Ph n="clock" w="duotone" />{fresh.dur}</span>
                <span><Ph n="stack" w="duotone" />{t("student.lesson.parts", { count: fresh.parts })}</span>
              </div>
              <div className="meta2">
                <span><Ph n="buildings" w="duotone" />{t("student.home.centerClass", { date: fmt(fresh.center, "EEE, MMM d · h:mm a") })}</span>
              </div>
              <div className="buy">
                {nst === "locked" ? (
                  <>
                    <div>
                      <b>{t("student.egp", { n: fresh.price })}</b>
                      <small>{t("student.home.orFree", { day: fmt(fresh.center, "EEEE") })}</small>
                    </div>
                    <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                      <Link className="btn btn-ghost" to={studentPath.lesson(fresh.id)}>{t("student.lesson.details")}</Link>
                      <Link className="btn btn-p btn-lg" to={studentPath.lesson(fresh.id)}><Ph n="lock-simple-open" w="bold" />{t("student.home.unlockLesson")}</Link>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <b>{t("student.lesson.unlocked")}</b>
                    </div>
                    <Link className="btn btn-p btn-lg" to={studentPath.lesson(fresh.id)}><Ph n="play" w="fill" />{t("student.home.watchNow")}</Link>
                  </>
                )}
              </div>
            </div>
            <PW img={fresh.img} ch={fresh.ch} num={fresh.num} title={coverTitle(t, fresh)} lock={nst === "locked"} />
          </article>
        ) : (
          <div className="card skel" style={{ minHeight: 320 }} aria-hidden="true" />
        )}

        <div className="card today">
          <div className="flamebig">
            <StreakBadge state={sk.badge} size={64} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <b className="sk-t" style={{ fontSize: 24, lineHeight: "32px" }}>{sk.title}</b>
              <p className="cap muted">{sk.sub}</p>
            </div>
            <Buddy s={s} onOpen={() => setPop(true)} />
          </div>
          <StreakCalendar days={sk.days} pattern="EEEEE" />
          <div>
            <span className="cap muted">{t("student.home.todayChapter", { n: 2 })}</span>
            <h2 style={{ marginTop: 4 }}>{t("student.home.threeQ", { count: streak.questionsToday, minutes: streak.minutesToday })}</h2>
            <p className="muted" style={{ marginTop: 4 }}>{t("student.home.upTo", { coins: streak.coinsToday })}</p>
          </div>
          <div className="chiprow">
            {sk.best > 0 && <Chip icon="medal" iconW="fill">{t("student.streak.best", { count: sk.best })}</Chip>}
            <Chip tone="c-navy" icon="snowflake" iconW="fill">{t("student.home.freezeReady", { count: s.freezes })}</Chip>
            <Chip icon="coins" iconW="fill" style={{ background: "var(--cyan-soft)", color: "var(--cyan-ink)" }}>{t("student.home.coinsToday", { coins: streak.coinsToday })}</Chip>
          </div>
          <Link className="btn btn-p btn-lg" to={studentPath.daily} style={{ marginTop: "auto" }}>
            {s.dq.counted ? t("student.home.seeResult") : t("student.home.startQ")}
            <Ph n="arrow-right" w="bold" />
          </Link>
        </div>
      </div>

      <div className="stats">
        <Stat
          icon="wallet"
          value={t("student.egp", { n: s.wallet })}
          label={t("student.home.wallet")}
          action={<button type="button" className="btn btn-t act" onClick={() => setRedeem(true)}>{t("student.home.topUp")}</button>}
          sub={t("student.home.lastTopUp", { date: fmt(wallet.lastTopUp, "MMM d") })}
        />
        <Stat
          icon="coins"
          value={s.coins}
          label={t("student.home.coins")}
          action={<Link className="btn btn-t act" to={studentPath.profile}>{t("student.home.shop")}</Link>}
          sub={t("student.home.possible", { coins: streak.coinsToday })}
        />
        <Stat
          icon="trophy"
          value={`#${wallet.rank}`}
          label={t("student.home.rankIn", { center: s.me.center })}
          action={<Link className="btn btn-t act" to={studentPath.leaderboard}>{t("student.home.board")}</Link>}
          sub={t("student.home.upVs", { n: wallet.rankChange })}
        />
        <Stat
          icon="calendar-check"
          value={t("student.home.xOfY", { x: wallet.attended, y: wallet.totalClasses })}
          label={t("student.home.attended")}
          action={<Link className="btn btn-t act" to={studentPath.attendance}>{t("student.home.view")}</Link>}
          sub={t("student.home.nextClass", { date: fmt(wallet.nextClass, "EEE, MMM d · h:mm a") })}
        />
      </div>

      <div className="g2">
        {cur ? (
          <div className="card cont">
            <PW img={cur.img} ch={cur.ch} num={cur.num} title={coverTitle(t, cur)} />
            <div>
              <span className="cap muted">{t("student.home.continue")}</span>
              <h2>{lessonTitle(t, cur)}</h2>
              <p className="muted">{t("student.chapterN", { n: cur.ch })} · {t(`student.chapters.${cur.ch}`)} · {t("student.home.minLeft", { count: cur.minutesLeft })}</p>
              <div className="row" style={{ margin: "16px 0" }}>
                <Bar value={cur.progress} label={lessonTitle(t, cur)} />
                <span className="cap muted">{cur.progress}%</span>
              </div>
              <div className="row" style={{ flexWrap: "wrap" }}>
                <Link className="btn btn-p" to={studentPath.lesson(cur.id)}><Ph n="play" w="fill" />{t("student.home.resume")}</Link>
                <span className="tiny"><Ph n="hourglass" />{t("student.home.openUntil", { date: fmt(cur.access.date) })}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="card skel" style={{ minHeight: 160 }} aria-hidden="true" />
        )}
        <div className="card pad exc">
          <Img name="d_pencil" w={56} h={84} className="cornerimg" />
          <h2>{t("student.home.upcoming")}</h2>
          <div className="li" style={{ paddingBottom: 0 }}>
            <div className="ico"><Ph n="calendar-dots" w="duotone" /></div>
            <div>
              <b>{upcomingExam.title}</b>
              <span className="cap muted">{t("student.home.opens", { date: fmt(upcomingExam.opensAt, "EEE, MMM d · h:mm a"), min: upcomingExam.minutes })}</span>
            </div>
          </div>
          <div className="sep" style={{ margin: "16px 0" }} />
          <Link className="btn btn-s" to={studentPath.mistakes} style={{ width: "100%" }}>
            <Ph n="arrow-counter-clockwise" />
            {t("student.home.fixFirst", { count: mc })}
          </Link>
        </div>
      </div>

      <div className="g2">
        <div className="card pad">
          <div className="between">
            <h2>{t("student.home.latest")}</h2>
            <Link className="btn btn-t" to={studentPath.grades}>{t("student.home.seeAll")}</Link>
          </div>
          <div className="list" style={{ marginTop: 8 }}>
            {(grades ?? []).slice(0, 3).map((g) => (
              <div className="li" key={g.id}>
                <div className="ico"><Ph n={kindIcon(g.kind)} w="duotone" /></div>
                <div>
                  <b>{g.title}</b>
                  <span className="cap muted">{t(`student.kind.${g.kind}`)} · {fmt(g.date, "MMM d")}</span>
                </div>
                <div className="r">
                  <b>{g.s} / {g.m}</b>
                  <ResultChip ratio={g.s / g.m} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card pad">
          <div className="between">
            <h2>{t("student.home.announcements")}</h2>
            <span className="cap muted">{t("student.home.fromTeacher")}</span>
          </div>
          <div style={{ marginTop: 16 }}>
            {announcements.map((a) => (
              <div className="ann" key={a.id}>
                <b>{t(`student.home.ann.${a.id}`)}</b>
                <p className="cap muted">{t(`student.home.where.${a.where}`)} · {dayWord(a.at)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {redeem && <Redeem onClose={() => setRedeem(false)} />}
      {pop && <StreakMascot n={sk.n || 1} onClose={() => setPop(false)} />}
    </Page>
  );
}
