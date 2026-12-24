import { useTranslation } from "react-i18next";
import YouTube from "react-youtube";
import { Lock, Video } from "lucide-react";
import { IconTile } from "../../pages/student/parts";

const frame =
  "flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl bg-hero p-6 text-center text-[#f1f5f9]";

// Three cases: locked panel, "coming soon" panel while videoId is null, or the real YouTube player.
export default function LessonVideo({ lesson, children }) {
  const { t } = useTranslation();

  if (lesson.state === "locked") {
    return (
      <div className={frame}>
        <IconTile icon={Lock} tone="violet" size="lg" />
        <h2 className="text-2xl font-extrabold">{t("student.lesson.lockedTitle")}</h2>
        <p className="max-w-md text-sm text-[#cbd5e1]">{t("student.lesson.lockedHint")}</p>
        {children}
      </div>
    );
  }

  if (!lesson.videoId) {
    return (
      <div className={frame}>
        <IconTile icon={Video} tone="brand" size="lg" />
        <h2 className="text-2xl font-extrabold">{t("student.lesson.videoSoonTitle")}</h2>
        <p className="max-w-md text-sm text-[#cbd5e1]">{t("student.lesson.videoSoonHint")}</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-hero" aria-label={t("student.lesson.videoLabel")}>
      <YouTube
        videoId={lesson.videoId}
        host="https://www.youtube-nocookie.com"
        className="h-full w-full"
        iframeClassName="h-full w-full"
        opts={{ width: "100%", height: "100%", playerVars: { rel: 0, modestbranding: 1 } }}
      />
    </div>
  );
}
