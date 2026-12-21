import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { Card, Chip, IconTile } from "../../pages/student/parts";
import { studentPath } from "../../pages/student/paths";
import { useFmt } from "../../pages/student/useFmt";
import LessonProgress from "./LessonProgress";

const STATE = {
  locked: { icon: Lock, tone: "violet", chip: "violet" },
  unlocked: { icon: PlayCircle, tone: "brand", chip: "cyan" },
  watched: { icon: CheckCircle2, tone: "success", chip: "success" },
};

// lesson: one item of mock `lessons`. The price shows underneath only while the lesson is locked.
export default function LessonCard({ lesson }) {
  const { t } = useTranslation();
  const fmt = useFmt();
  const s = STATE[lesson.state];

  return (
    <Link
      to={studentPath.lesson(lesson.id)}
      className="group rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Card className="flex h-full flex-col gap-4 transition group-hover:-translate-y-0.5 group-hover:border-brand dark:group-hover:border-brand-dark">
        <div className="flex items-start justify-between gap-3">
          <IconTile icon={s.icon} tone={s.tone} />
          <Chip tone={s.chip}>{t(`student.lessons.states.${lesson.state}`)}</Chip>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs font-bold text-light-muted dark:text-dark-muted">
            {t("student.lessons.chapter", { n: lesson.chapter })} · {lesson.title}
          </p>
          <h3 className="text-lg font-extrabold text-light-text dark:text-dark-text">{lesson.subtitle}</h3>
          <p className="text-sm text-light-muted dark:text-dark-muted">
            {lesson.duration} · {t("student.lessons.parts", { count: lesson.parts })}
          </p>
        </div>

        {lesson.state === "unlocked" && (
          <div className="flex flex-col gap-2">
            {lesson.progress > 0 && <LessonProgress value={lesson.progress} />}
            {lesson.unlockedUntil && (
              <p className="text-xs font-semibold text-warning dark:text-warning-dark">
                {t("student.lessons.openUntil", { date: fmt(lesson.unlockedUntil) })}
              </p>
            )}
          </div>
        )}

        {lesson.state === "locked" && (
          <p className="mt-auto text-sm font-bold text-light-text dark:text-dark-text">
            {t("student.lessons.price", { amount: lesson.priceEgp })}
          </p>
        )}
      </Card>
    </Link>
  );
}
