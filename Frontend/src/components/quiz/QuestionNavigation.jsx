import { useTranslation } from "react-i18next";

// "Question 2 of 3" and a bar with one segment per question; segments fill as you move on.
export default function QuestionNavigation({ total, index, chip }) {
  const { t } = useTranslation();
  return (
    <>
      <div className="between">
        <span className="cap muted" style={{ fontWeight: 600 }}>{t("student.daily.progress", { current: index + 1, total })}</span>
        {chip}
      </div>
      <div className="steps" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i <= index ? "on" : ""} />
        ))}
      </div>
    </>
  );
}
