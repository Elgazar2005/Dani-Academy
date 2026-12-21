import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Coins, PartyPopper } from "lucide-react";
import { Card, Chip, IconTile } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";
import StreakBadge from "../streak/StreakBadge";
import StreakCalendar from "../streak/StreakCalendar";

// Shown after the last daily question. `week` already includes today as done.
export default function QuizResult({ score, total, coins, streakCount, week, mistakes }) {
  const { t } = useTranslation();

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <IconTile icon={PartyPopper} tone="violet" size="lg" />
        <div>
          <h2 className="text-3xl font-extrabold text-light-text dark:text-dark-text">
            {t("student.daily.result.title")}
          </h2>
          <p className="text-light-muted dark:text-dark-muted">
            {t("student.daily.result.score", { score, total })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip tone="warning">
          <Coins className="h-4 w-4" aria-hidden="true" />
          {t("student.daily.result.coins", { count: coins })}
        </Chip>
        <Chip tone="cyan">
          {mistakes > 0
            ? t("student.daily.result.mistakes", { count: mistakes })
            : t("student.daily.result.noMistakes")}
        </Chip>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-light-surface p-4 dark:bg-dark-surface">
        <div className="flex items-center gap-3">
          <StreakBadge count={streakCount} />
          <div>
            <p className="font-bold text-light-text dark:text-dark-text">
              {t("student.daily.result.streak", { count: streakCount })}
            </p>
            <p className="text-sm text-light-muted dark:text-dark-muted">
              {t("student.daily.result.streakNote")}
            </p>
          </div>
        </div>
        <StreakCalendar days={week} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {mistakes > 0 && (
          <Link
            to={studentPath.mistakes}
            className="flex-1 rounded-xl border border-light-border px-4 py-3 text-center font-bold text-light-text transition hover:bg-light-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:border-dark-border dark:text-dark-text dark:hover:bg-dark-hover"
          >
            {t("student.daily.result.review")}
          </Link>
        )}
        <Link
          to={studentPath.home}
          className="flex-1 rounded-xl bg-gradient-to-r from-brand to-violet-600 px-4 py-3 text-center font-bold text-white transition hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {t("student.daily.result.home")}
        </Link>
      </div>
    </Card>
  );
}
