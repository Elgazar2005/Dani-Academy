import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ClipboardList } from "lucide-react";

import "../../locales/student";
import { useExams } from "../../api/hooks/useExams";
import { Card, Chip, IconTile, PageHeader, SkeletonCards, buttonClass, ghostButtonClass, pageClass } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const SECTIONS = ["open", "upcoming", "done"];

export default function Exams() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data: exams, isLoading } = useExams();

  return (
    <div className={pageClass}>
      <PageHeader title={t("student.exams.title")} subtitle={t("student.exams.subtitle")} />

      {isLoading && <SkeletonCards count={3} />}

      {!isLoading && exams.length === 0 && (
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <IconTile icon={ClipboardList} tone="violet" size="lg" />
          <p className="font-semibold text-light-muted dark:text-dark-muted">{t("student.exams.empty")}</p>
        </Card>
      )}

      {!isLoading &&
        SECTIONS.map((status) => {
          const items = exams.filter((e) => e.status === status);
          if (items.length === 0) return null;
          return (
            <section key={status} aria-labelledby={`exams-${status}`} className="flex flex-col gap-3">
              <h2 id={`exams-${status}`} className="text-xl font-extrabold text-light-text dark:text-dark-text">
                {t(`student.exams.sections.${status}`)}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {items.map((e) => (
                  <li key={e.id}>
                    <Card className="flex h-full flex-col gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <IconTile icon={ClipboardList} tone={status === "open" ? "brand" : "violet"} />
                        <Chip tone={status === "open" ? "cyan" : "violet"}>{t(`student.exams.kinds.${e.kind}`)}</Chip>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-extrabold text-light-text dark:text-dark-text">{e.title}</h3>
                        {status !== "done" && (
                          <p className="text-sm text-light-muted dark:text-dark-muted">
                            {t("student.exams.meta", { count: e.questions, minutes: e.minutes })}
                          </p>
                        )}
                        {status === "open" && (
                          <p className="text-sm font-semibold text-warning dark:text-warning-dark">
                            {t("student.exams.closes", { date: fmt(e.closesAt, "EEE, MMM d · h:mm a") })}
                          </p>
                        )}
                        {status === "upcoming" && (
                          <p className="text-sm font-semibold text-light-text dark:text-dark-text">
                            {t("student.exams.opens", { date: fmt(e.opensAt, "EEE, MMM d · h:mm a") })}
                          </p>
                        )}
                        {status === "done" && (
                          <p className="text-sm text-light-muted dark:text-dark-muted">
                            {fmt(e.date, "MMM d")} · <b>{t("student.exams.score", { score: e.score, total: e.total })}</b>
                          </p>
                        )}
                      </div>
                      {status === "open" && (
                        <Link to={studentPath.exam(e.id)} className={`${buttonClass} mt-auto`}>
                          {t("student.exams.start")}
                        </Link>
                      )}
                      {status === "done" && (
                        <Link to={studentPath.mistakes} className={`${ghostButtonClass} mt-auto`}>
                          {t("student.exams.review")}
                        </Link>
                      )}
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
    </div>
  );
}
