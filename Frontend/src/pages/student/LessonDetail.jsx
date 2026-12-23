import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, CheckCircle2, Wallet } from "lucide-react";

import "../../locales/student";
import { useLesson } from "../../api/hooks/useLessons";
import LessonProgress from "../../components/lesson/LessonProgress";
import LessonResources from "../../components/lesson/LessonResources";
import LessonVideo from "../../components/lesson/LessonVideo";
import { wallet } from "../../mock/student";
import { Card, Chip, buttonClass, ghostButtonClass, pageClass } from "./parts";
import { studentPath } from "./paths";

export default function LessonDetail() {
  const params = useParams();
  const id = params.lessonId ?? params.id;
  const { t } = useTranslation();
  const { data, isLoading } = useLesson(id);
  // Sample unlock: spends from the sample wallet in this tab only. Real unlocks go through the backend.
  const [balance, setBalance] = useState(wallet.balanceEgp);
  const [justUnlocked, setJustUnlocked] = useState(false);

  const back = (
    <Link
      to={studentPath.lessons}
      className="inline-flex items-center gap-2 self-start rounded-md text-sm font-bold text-light-muted hover:text-light-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:text-dark-muted dark:hover:text-dark-text"
    >
      <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      {t("student.lesson.back")}
    </Link>
  );

  if (isLoading) {
    return (
      <div className={pageClass} aria-hidden="true">
        <div className="aspect-video w-full animate-pulse rounded-2xl bg-light-hover dark:bg-dark-hover" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className={pageClass}>
        {back}
        <Card>
          <p className="font-semibold text-light-text dark:text-dark-text">{t("student.lesson.notFound")}</p>
        </Card>
      </div>
    );
  }

  const lesson = justUnlocked ? { ...data, state: "unlocked" } : data;
  const canAfford = balance >= lesson.priceEgp;

  const unlock = () => {
    setBalance(balance - lesson.priceEgp);
    setJustUnlocked(true);
  };

  return (
    <div className={pageClass}>
      {back}

      <div className="flex flex-col gap-1">
        <Chip tone="violet" className="self-start">
          {t("student.lessons.chapter", { n: lesson.chapter })} · {lesson.title}
        </Chip>
        <h1 className="text-3xl font-extrabold text-light-text dark:text-dark-text">{lesson.subtitle}</h1>
        <p className="text-light-muted dark:text-dark-muted">
          {lesson.duration} · {t("student.lessons.parts", { count: lesson.parts })}
        </p>
      </div>

      <LessonVideo lesson={lesson}>
        {lesson.state === "locked" && (
          <div className="mt-2 flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" className={buttonClass} disabled={!canAfford} onClick={unlock}>
                <Wallet className="h-5 w-5" aria-hidden="true" />
                {t("student.lesson.unlockWallet", { amount: lesson.priceEgp })}
              </button>
              <Link to={studentPath.wallet} className={ghostButtonClass}>
                {t("student.lesson.haveCode")}
              </Link>
            </div>
            {!canAfford && (
              <p className="max-w-md text-sm text-slate-300">
                {t("student.lesson.notEnough", { balance })}
              </p>
            )}
          </div>
        )}
      </LessonVideo>

      <div aria-live="polite">
        {justUnlocked && (
          <p className="flex items-center gap-2 font-bold text-success dark:text-success-dark">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            {t("student.lesson.unlockedMsg")}
          </p>
        )}
      </div>

      {lesson.state !== "locked" && lesson.progress > 0 && (
        <Card>
          <LessonProgress value={lesson.progress} />
        </Card>
      )}

      {lesson.state !== "locked" && <LessonResources resources={lesson.resources} />}
    </div>
  );
}
