import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, Chip } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";
import StreakBadge from "./StreakBadge";
import StreakCalendar from "./StreakCalendar";

export default function StreakCard({ streak, week }) {
  const { t } = useTranslation();

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <StreakBadge size="lg" count={streak.current} />
        <div>
          <h2 className="text-2xl font-extrabold text-light-text dark:text-dark-text">
            {t("student.home.streak.title", { count: streak.current })}
          </h2>
          <p className="text-sm text-light-muted dark:text-dark-muted">
            {t("student.home.streak.hint", { next: streak.current + 1 })}
          </p>
        </div>
      </div>

      <StreakCalendar days={week} />

      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
          {t("student.home.streak.todayTitle", {
            count: streak.questionsToday,
            minutes: streak.minutesToday,
          })}
        </h3>
        <p className="text-sm text-light-muted dark:text-dark-muted">
          {t("student.home.streak.todayHint", { coins: streak.coinsToday })}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip tone="violet">{t("student.home.streak.best", { count: streak.best })}</Chip>
        {streak.freezes > 0 && (
          <Chip tone="cyan">{t("student.home.streak.freeze", { count: streak.freezes })}</Chip>
        )}
        <Chip tone="success">{t("student.home.streak.coins", { count: streak.coinsToday })}</Chip>
      </div>

      <Link
        to={studentPath.daily}
        className="mt-auto flex items-center justify-center rounded-xl bg-gradient-to-r from-brand to-violet-600 px-4 py-3 text-base font-bold text-white transition hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {t("student.home.streak.start")}
      </Link>
    </Card>
  );
}
