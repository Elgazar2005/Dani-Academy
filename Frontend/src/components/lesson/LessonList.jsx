import { useTranslation } from "react-i18next";
import { Img } from "../../pages/student/parts";
import LessonCard from "./LessonCard";

// list: [{ lesson, st }]. Shows an empty state with a "clear filters" button when nothing matches.
export default function LessonList({ list, tab, onClear }) {
  const { t } = useTranslation();
  if (!list.length)
    return (
      <div className="card empty">
        <Img name="d_huh" w={100} h={128} />
        <h3>{t("student.lessons.empty")}</h3>
        <p className="muted">{t("student.lessons.emptyHint")}</p>
        <button type="button" className="btn btn-s" onClick={onClear}>{t("student.lessons.clear")}</button>
      </div>
    );
  return (
    <div className="grid">
      {list.map(({ lesson, st }) => (
        <LessonCard key={lesson.id} l={lesson} st={st} tab={tab} />
      ))}
    </div>
  );
}
