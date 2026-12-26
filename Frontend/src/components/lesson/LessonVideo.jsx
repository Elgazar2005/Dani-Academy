import { useTranslation } from "react-i18next";
import YouTube from "react-youtube";
import { IMG } from "../../assets/student";
import { Ph, Poster, coverTitle, toast } from "../../pages/student/parts";

// Three cases: locked or expired panel, the real YouTube player once videoId is set, or the prototype player
// (cover, play button, progress bar) while Eng. Daniel's unlisted links are missing.
export default function LessonVideo({ l, st }) {
  const { t } = useTranslation();
  const open = st !== "locked" && st !== "expired";
  const cover = l.img ? (
    <div style={{ position: "absolute", inset: 0, background: `url(${IMG[l.img]}) center/cover` }} />
  ) : (
    <Poster ch={l.ch} num={l.num} title={coverTitle(t, l)} />
  );

  if (open && l.videoId)
    return (
      <div className="player">
        <YouTube videoId={l.videoId} className="yt" iframeClassName="yt" opts={{ playerVars: { rel: 0, modestbranding: 1 } }} />
      </div>
    );

  if (open)
    return (
      <div className="player">
        {cover}
        <div className="veil" style={{ background: "rgba(15,23,42,.55)" }}>
          <button type="button" className="play" aria-label={t("student.lesson.play")} onClick={() => toast(t("student.lesson.videoSoon"), "video-camera")}>
            <Ph n="play" w="fill" />
          </button>
        </div>
        <div className="pbar" dir="ltr">
          <span>{l.progress ? "22:14" : "0:00"}</span>
          <div className="bar"><i style={{ width: `${l.progress || 0}%`, background: "#fff" }} /></div>
          <span>{l.dur}</span>
        </div>
      </div>
    );

  return (
    <div className="player">
      {cover}
      <div className="veil">
        <div className="ico" style={{ background: "rgba(255,255,255,.12)", color: "#fff" }}><Ph n="lock-simple" /></div>
        <h2>{t(st === "expired" ? "student.lesson.expiredTitle" : "student.lesson.lockedTitle")}</h2>
        <p>{t("student.lesson.lockedHint")}</p>
      </div>
    </div>
  );
}
