import { useTranslation } from "react-i18next";
import { Download, FileText, Presentation } from "lucide-react";
import { Card, Chip, IconTile } from "../../pages/student/parts";

const ICON = { slides: Presentation, pdf: FileText };

// resources: [{ id, title, type, url }]. url stays null until Eng. Daniel sends the files.
export default function LessonResources({ resources }) {
  const { t } = useTranslation();
  if (!resources?.length) return null;

  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-xl font-extrabold text-light-text dark:text-dark-text">{t("student.lesson.resources")}</h2>
      <ul className="flex flex-col gap-3">
        {resources.map((r) => {
          const Icon = ICON[r.type] ?? FileText;
          return (
            <li key={r.id} className="flex items-center gap-3">
              <IconTile icon={Icon} tone="cyan" />
              <span className="flex-1 font-semibold text-light-text dark:text-dark-text">{r.title}</span>
              {r.url ? (
                <a
                  href={r.url}
                  download
                  className="inline-flex items-center gap-1 rounded-md text-sm font-bold text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-brand-dark"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t("student.lesson.download")}
                </a>
              ) : (
                <Chip tone="violet">{t("student.lesson.soon")}</Chip>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
