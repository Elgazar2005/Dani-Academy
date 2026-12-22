import { useTranslation } from "react-i18next";
import { ProgressBar } from "../../pages/student/parts";

export default function LessonProgress({ value }) {
  const { t } = useTranslation();
  const label = t("student.lessons.progress", { value });
  return (
    <div className="flex flex-col gap-1">
      <ProgressBar value={value} label={label} />
      <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">{label}</p>
    </div>
  );
}
