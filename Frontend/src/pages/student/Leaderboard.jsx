import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Coins, Flame } from "lucide-react";

import "../../locales/student";
import { useLeaderboard } from "../../api/hooks/useStreak";
import { Card, Chip, PageHeader, SkeletonCards, pageClass } from "./parts";

function Row({ row, you }) {
  const { t } = useTranslation();
  return (
    <li>
      <Card
        className={`flex items-center gap-4 py-3 ${
          row.isYou ? "border-brand bg-brand/5 dark:border-brand-dark dark:bg-brand-dark/10" : ""
        }`}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-surface font-mono text-sm font-bold text-light-text dark:bg-dark-surface dark:text-dark-text"
          aria-label={`${t("student.leaderboard.rank")} ${row.rank}`}
        >
          {row.rank}
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-2 font-bold text-light-text dark:text-dark-text">
            {row.name}
            {row.isYou && <Chip tone="cyan">{you}</Chip>}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-light-muted dark:text-dark-muted">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {t("student.leaderboard.streak", { count: row.streak })}
          </span>
        </div>
        <span className="flex items-center gap-1 font-bold text-light-text dark:text-dark-text">
          <Coins className="h-4 w-4 text-warning dark:text-warning-dark" aria-hidden="true" />
          {t("student.leaderboard.coins", { count: row.coins })}
        </span>
      </Card>
    </li>
  );
}

export default function Leaderboard() {
  const { t } = useTranslation();
  const { data, isLoading } = useLeaderboard();
  const [scope, setScope] = useState("center");

  if (isLoading) {
    return (
      <div className={pageClass}>
        <PageHeader title={t("student.leaderboard.title")} />
        <SkeletonCards count={3} />
      </div>
    );
  }

  const you = t("student.leaderboard.you");
  const list = data[scope];
  const me = scope === "center" ? list.rows.find((r) => r.isYou) : list.you;
  const base =
    "rounded-full border px-4 py-1.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const on = "border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-dark-background";
  const off =
    "border-light-border bg-light-card text-light-text hover:border-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-text dark:hover:border-brand-dark";

  return (
    <div className={`${pageClass} max-w-3xl`}>
      <PageHeader title={t("student.leaderboard.title")} subtitle={t("student.leaderboard.subtitle")}>
        {me && <Chip tone="violet">{t("student.leaderboard.yourRank", { rank: me.rank })}</Chip>}
      </PageHeader>

      <div role="radiogroup" aria-label={t("student.leaderboard.scope")} className="flex flex-wrap gap-2">
        {["center", "all"].map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={scope === s}
            onClick={() => setScope(s)}
            className={`${base} ${scope === s ? on : off}`}
          >
            {t(`student.leaderboard.${s}`)}
          </button>
        ))}
      </div>

      <ol className="flex flex-col gap-3">
        {list.rows.map((r) => (
          <Row key={r.rank} row={r} you={you} />
        ))}
        {scope === "all" && list.you && (
          <>
            <li aria-hidden="true" className="text-center text-light-faint dark:text-dark-faint">
              ···
            </li>
            <Row row={list.you} you={you} />
          </>
        )}
      </ol>
    </div>
  );
}
