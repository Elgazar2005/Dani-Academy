import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BookOpen } from "lucide-react";
import { Card, IconTile } from "../../pages/student/parts";
import LessonCard from "./LessonCard";

const chipBase =
  "rounded-full border px-4 py-1.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const chipOn = "border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-dark-background";
const chipOff =
  "border-light-border bg-light-card text-light-text hover:border-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-text dark:hover:border-brand-dark";

export default function LessonList({ lessons, chapters }) {
  const { t } = useTranslation();
  const [chapter, setChapter] = useState("all");
  const shown = chapter === "all" ? lessons : lessons.filter((l) => l.chapter === chapter);
  const options = [{ id: "all", label: t("student.lessons.filterAll") }].concat(
    chapters.map((c) => ({ id: c.id, label: t("student.lessons.chapter", { n: c.id }) })),
  );

  return (
    <div className="flex flex-col gap-5">
      <div role="radiogroup" aria-label={t("student.lessons.filterLabel")} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={chapter === o.id}
            onClick={() => setChapter(o.id)}
            className={`${chipBase} ${chapter === o.id ? chipOn : chipOff}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <IconTile icon={BookOpen} tone="violet" size="lg" />
          <p className="font-semibold text-light-muted dark:text-dark-muted">{t("student.lessons.empty")}</p>
        </Card>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <li key={l.id}>
              <LessonCard lesson={l} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
