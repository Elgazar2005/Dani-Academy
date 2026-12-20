import { useTranslation } from "react-i18next";
import { Award, ClipboardList, TrendingUp } from "lucide-react";

import "../../locales/student";
import { useGrades } from "../../api/hooks/useGrades";
import { Card, Chip, IconTile, PageHeader, ProgressBar, SkeletonCards, pageClass } from "./parts";
import { useFmt } from "./useFmt";

const pct = (g) => Math.round((g.score / g.total) * 100);

function Stat({ icon, tone, label, value }) {
  return (
    <Card className="flex items-center gap-4">
      <IconTile icon={icon} tone={tone} />
      <div>
        <p className="text-sm font-semibold text-light-muted dark:text-dark-muted">{label}</p>
        <p className="text-2xl font-extrabold text-light-text dark:text-dark-text">{value}</p>
      </div>
    </Card>
  );
}

export default function Grades() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: grades, isLoading } = useGrades();

  if (isLoading) {
    return (
      <div className={pageClass}>
        <PageHeader title={t("student.grades.title")} />
        <SkeletonCards count={3} />
      </div>
    );
  }

  const average = grades.length ? Math.round(grades.reduce((s, g) => s + pct(g), 0) / grades.length) : 0;
  const best = grades.length ? Math.max(...grades.map(pct)) : 0;
  const chapterIds = [...new Set(grades.map((g) => g.chapter))].sort();
  const byChapter = chapterIds.map((c) => {
    const items = grades.filter((g) => g.chapter === c);
    return { chapter: c, value: Math.round(items.reduce((s, g) => s + pct(g), 0) / items.length) };
  });

  return (
    <div className={pageClass}>
      <PageHeader title={t("student.grades.title")} subtitle={t("student.grades.subtitle")} />

      {grades.length === 0 ? (
        <Card>
          <p className="font-semibold text-light-muted dark:text-dark-muted">{t("student.grades.empty")}</p>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Stat icon={TrendingUp} tone="brand" label={t("student.grades.average")} value={t("student.grades.percent", { value: average })} />
            <Stat icon={Award} tone="warning" label={t("student.grades.best")} value={t("student.grades.percent", { value: best })} />
            <Stat icon={ClipboardList} tone="cyan" label={t("student.grades.count")} value={grades.length} />
          </div>

          <Card className="flex flex-col gap-4">
            <h2 className="text-xl font-extrabold text-light-text dark:text-dark-text">{t("student.grades.byChapter")}</h2>
            <ul className="flex flex-col gap-4">
              {byChapter.map((c) => (
                <li key={c.chapter} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm font-bold text-light-text dark:text-dark-text">
                    <span>{t("student.grades.chapter", { n: c.chapter })}</span>
                    <span>{t("student.grades.percent", { value: c.value })}</span>
                  </div>
                  <ProgressBar value={c.value} label={t("student.grades.chapter", { n: c.chapter })} />
                </li>
              ))}
            </ul>
          </Card>

          <section aria-labelledby="grades-all" className="flex flex-col gap-3">
            <h2 id="grades-all" className="text-xl font-extrabold text-light-text dark:text-dark-text">
              {t("student.grades.all")}
            </h2>
            <ul className="flex flex-col gap-3">
              {grades.map((g) => (
                <li key={g.id}>
                  <Card className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-bold text-light-text dark:text-dark-text">{g.title}</p>
                      <p className="text-sm text-light-muted dark:text-dark-muted">
                        {t("student.grades.chapter", { n: g.chapter })} · {fmt(g.date, "MMM d")}
                      </p>
                    </div>
                    <Chip tone={pct(g) >= 75 ? "success" : pct(g) >= 50 ? "warning" : "error"}>
                      {g.score} / {g.total} · {t("student.grades.percent", { value: pct(g) })}
                    </Chip>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
