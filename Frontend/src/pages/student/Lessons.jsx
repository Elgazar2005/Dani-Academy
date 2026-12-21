import { useTranslation } from "react-i18next";

import "../../locales/student";
import { useLessons } from "../../api/hooks/useLessons";
import LessonList from "../../components/lesson/LessonList";
import { chapters } from "../../mock/student";
import { PageHeader, SkeletonCards, pageClass } from "./parts";

export default function Lessons() {
  const { t } = useTranslation();
  const { data: lessons, isLoading } = useLessons();

  return (
    <div className={pageClass}>
      <PageHeader title={t("student.lessons.title")} subtitle={t("student.lessons.subtitle")} />
      {isLoading ? <SkeletonCards count={6} /> : <LessonList lessons={lessons} chapters={chapters} />}
    </div>
  );
}
