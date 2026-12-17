import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { ar as arLocale, enUS } from "date-fns/locale";
import { Award, CalendarCheck, Coins, PlayCircle, Trophy, Wallet } from "lucide-react";

import "../../locales/student";
import StreakCard from "../../components/streak/StreakCard";
import {
  announcements,
  continueWatching,
  latestResults,
  makeWeek,
  newLesson,
  streak,
  student,
  upcomingExam,
  wallet,
} from "../../mock/student";
import { Card, Chip, IconTile, ProgressBar, TextLink } from "./parts";
import { studentPath } from "./paths";

function greetingKey(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}

function gradeTone(score, total) {
  const pct = (score / total) * 100;
  if (pct >= 90) return ["excellent", "success"];
  if (pct >= 75) return ["veryGood", "violet"];
  if (pct >= 60) return ["good", "cyan"];
  return ["needsWork", "warning"];
}

function StatCard({ icon, tone, label, action, to, value, note }) {
  return (
    <Card className="flex items-start gap-4">
      <IconTile icon={icon} tone={tone} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-light-muted dark:text-dark-muted">{label}</p>
          <Link
            to={to}
            className="rounded-md text-xs font-bold text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:text-brand-dark"
          >
            {action}
          </Link>
        </div>
        <p className="font-mono text-2xl font-bold text-light-text dark:text-dark-text">{value}</p>
        <p className="text-xs text-light-faint dark:text-dark-faint">{note}</p>
      </div>
    </Card>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "ar" ? arLocale : enUS;
  const fmt = (date, pattern = "EEE, MMM d") => format(date, pattern, { locale });
  const week = makeWeek(streak.current);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 sm:p-6">
      <header>
        <p className="text-sm text-light-faint dark:text-dark-faint">{fmt(new Date(), "EEEE, MMM d")}</p>
        <h1 className="text-3xl font-extrabold text-light-text dark:text-dark-text">
          {t(`student.home.greeting.${greetingKey()}`, { name: student.name })}
        </h1>
        <p className="text-light-muted dark:text-dark-muted">
          {t("student.home.subtitle", { count: streak.questionsToday })}
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-5">
        <article className="flex flex-col gap-5 rounded-3xl bg-hero p-6 text-white lg:col-span-3">
          <Chip tone="cyan" className="self-start">
            {t("student.home.newLesson.badge", { date: fmt(newLesson.uploadedAt, "EEE, MMM d") })}
          </Chip>
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">{newLesson.title}</h2>
            <p className="text-xl font-bold text-slate-200">{newLesson.subtitle}</p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
            <li>
              {t("student.home.newLesson.meta", {
                chapter: newLesson.chapter,
                topic: newLesson.topic,
              })}
            </li>
            <li>{newLesson.duration}</li>
            <li>{t("student.home.newLesson.parts", { count: newLesson.parts })}</li>
            <li>
              {t("student.home.newLesson.centerClass", {
                date: fmt(newLesson.centerClass, "EEE, MMM d · h:mm a"),
              })}
            </li>
          </ul>
          <div className="mt-auto flex flex-col gap-4">
            <div>
              <p className="font-mono text-3xl font-bold">
                {t("student.home.newLesson.price", { amount: newLesson.priceEgp })}
              </p>
              <p className="text-sm text-slate-300">{t("student.home.newLesson.freeNote")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={studentPath.lesson(newLesson.id)}
                className="rounded-xl border border-white/30 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t("student.home.newLesson.details")}
              </Link>
              <Link
                to={studentPath.lesson(newLesson.id)}
                className="rounded-xl bg-gradient-to-r from-brand to-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t("student.home.newLesson.unlock")}
              </Link>
            </div>
          </div>
        </article>

        <div className="lg:col-span-2">
          <StreakCard streak={streak} week={week} />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Summary">
        <StatCard
          icon={Wallet}
          tone="brand"
          label={t("student.home.stats.wallet")}
          action={t("student.home.stats.walletAction")}
          to={studentPath.wallet}
          value={t("student.home.newLesson.price", { amount: wallet.balanceEgp })}
          note={t("student.home.stats.walletNote", { date: fmt(wallet.lastTopUp, "MMM d") })}
        />
        <StatCard
          icon={Coins}
          tone="warning"
          label={t("student.home.stats.coins")}
          action={t("student.home.stats.coinsAction")}
          to={studentPath.wallet}
          value={wallet.coins}
          note={t("student.home.stats.coinsNote", { count: streak.coinsToday })}
        />
        <StatCard
          icon={Trophy}
          tone="violet"
          label={t("student.home.stats.rank", { center: student.center })}
          action={t("student.home.stats.rankAction")}
          to={studentPath.leaderboard}
          value={`#${wallet.rank}`}
          note={t("student.home.stats.rankNote", { count: wallet.rankChange })}
        />
        <StatCard
          icon={CalendarCheck}
          tone="success"
          label={t("student.home.stats.attendance")}
          action={t("student.home.stats.attendanceAction")}
          to={studentPath.attendance}
          value={t("student.home.stats.attendanceValue", {
            attended: wallet.attended,
            total: wallet.totalClasses,
          })}
          note={t("student.home.stats.attendanceNote", {
            date: fmt(wallet.nextClass, "EEE, MMM d · h:mm a"),
          })}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <Card className="flex flex-col gap-4 sm:flex-row lg:col-span-3">
          <div
            aria-hidden="true"
            className="flex aspect-video w-full items-center justify-center rounded-xl bg-gradient-to-br from-hero to-hero-secondary text-white sm:w-56 sm:shrink-0"
          >
            <PlayCircle className="h-10 w-10 opacity-80" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="text-xs font-semibold text-light-faint dark:text-dark-faint">
              {t("student.home.continue.title")}
            </p>
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text">
              {continueWatching.title}
            </h2>
            <p className="text-sm text-light-muted dark:text-dark-muted">
              {t("student.home.newLesson.meta", {
                chapter: continueWatching.chapter,
                topic: continueWatching.topic,
              })}{" "}
              · {t("student.home.continue.left", { count: continueWatching.minutesLeft })}
            </p>
            <div className="flex items-center gap-3">
              <ProgressBar value={continueWatching.progress} label={t("student.home.continue.title")} />
              <span className="font-mono text-xs text-light-muted dark:text-dark-muted">
                {continueWatching.progress}%
              </span>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={studentPath.lesson(continueWatching.id)}
                className="rounded-xl bg-gradient-to-r from-brand to-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {t("student.home.continue.resume")}
              </Link>
              <span className="text-xs text-light-faint dark:text-dark-faint">
                {t("student.home.continue.unlockedUntil", {
                  date: fmt(continueWatching.unlockedUntil, "EEE, MMM d"),
                })}
              </span>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col gap-4 lg:col-span-2">
          <h2 className="text-xl font-bold text-light-text dark:text-dark-text">
            {t("student.home.exam.title")}
          </h2>
          <div className="flex items-center gap-3">
            <IconTile icon={Award} tone="violet" />
            <div>
              <p className="font-bold text-light-text dark:text-dark-text">{upcomingExam.title}</p>
              <p className="text-sm text-light-muted dark:text-dark-muted">
                {t("student.home.exam.opens", {
                  date: fmt(upcomingExam.opensAt, "EEE, MMM d · h:mm a"),
                  minutes: upcomingExam.minutes,
                })}
              </p>
            </div>
          </div>
          <Link
            to={studentPath.mistakes}
            className="mt-auto rounded-xl border border-light-border px-4 py-2.5 text-center text-sm font-bold text-light-text transition hover:bg-light-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:border-dark-border dark:text-dark-text dark:hover:bg-dark-hover"
          >
            {t("student.home.exam.fix", { count: upcomingExam.mistakesToFix })}
          </Link>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text">
              {t("student.home.results.title")}
            </h2>
            <TextLink to={studentPath.grades}>{t("student.home.results.seeAll")}</TextLink>
          </div>
          <ul className="divide-y divide-light-border dark:divide-dark-border">
            {latestResults.map((r) => {
              const [label, tone] = gradeTone(r.score, r.total);
              return (
                <li key={r.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-bold text-light-text dark:text-dark-text">{r.title}</p>
                    <p className="text-xs text-light-muted dark:text-dark-muted">
                      {t(`student.home.results.${r.kind}`)} · {fmt(r.date, "MMM d")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="font-mono font-bold text-light-text dark:text-dark-text">
                      {r.score} / {r.total}
                    </span>
                    <Chip tone={tone}>{t(`student.home.results.${label}`)}</Chip>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text">
              {t("student.home.announcements.title")}
            </h2>
            <span className="text-xs text-light-faint dark:text-dark-faint">
              {t("student.home.announcements.from")}
            </span>
          </div>
          <ul className="flex flex-col gap-3">
            {announcements.map((a) => (
              <li key={a.id} className="rounded-xl bg-light-surface p-3 dark:bg-dark-surface">
                <p className="font-bold text-light-text dark:text-dark-text">{a.title}</p>
                <p className="text-xs text-light-muted dark:text-dark-muted">{fmt(a.at, "EEE, MMM d")}</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
