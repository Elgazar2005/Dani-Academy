import { useTranslation } from "react-i18next";
import { CalendarCheck } from "lucide-react";

import "../../locales/student";
import { useAttendance } from "../../api/hooks/useAttendance";
import { Card, Chip, IconTile, PageHeader, SkeletonCards, TextLink, pageClass } from "./parts";
import { studentPath } from "./paths";
import { useFmt } from "./useFmt";

const TONE = { present: "success", late: "warning", absent: "error", excused: "cyan" };

export default function Attendance() {
  const { t } = useTranslation();
  const fmt = useFmt();
  const { data, isLoading } = useAttendance();

  if (isLoading) {
    return (
      <div className={pageClass}>
        <PageHeader title={t("student.attendance.title")} />
        <SkeletonCards count={3} />
      </div>
    );
  }

  const count = (s) => data.sessions.filter((x) => x.status === s).length;
  const attended = count("present") + count("late");

  return (
    <div className={pageClass}>
      <PageHeader title={t("student.attendance.title")} subtitle={t("student.attendance.center", { center: data.center })} />

      <Card className="flex items-center gap-4">
        <IconTile icon={CalendarCheck} tone="brand" size="lg" />
        <p className="text-xl font-extrabold text-light-text dark:text-dark-text">
          {t("student.attendance.summary", { present: attended, total: data.sessions.length })}
        </p>
      </Card>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Object.keys(TONE).map((s) => (
          <li key={s}>
            <Card className="flex flex-col gap-1 py-4">
              <span className="text-3xl font-extrabold text-light-text dark:text-dark-text">{count(s)}</span>
              <Chip tone={TONE[s]} className="self-start">
                {t(`student.attendance.status.${s}`)}
              </Chip>
            </Card>
          </li>
        ))}
      </ul>

      <section aria-labelledby="att-history" className="flex flex-col gap-3">
        <h2 id="att-history" className="text-xl font-extrabold text-light-text dark:text-dark-text">
          {t("student.attendance.history")}
        </h2>
        <ul className="flex flex-col gap-3">
          {data.sessions.map((s) => (
            <li key={s.id}>
              <Card className="flex items-center justify-between gap-3 py-4">
                <span className="font-semibold text-light-text dark:text-dark-text">
                  {t("student.attendance.classOf", { date: fmt(s.date, "EEE, MMM d") })}
                </span>
                <Chip tone={TONE[s.status]}>{t(`student.attendance.status.${s.status}`)}</Chip>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <TextLink to={studentPath.support}>{t("student.attendance.report")}</TextLink>
    </div>
  );
}
