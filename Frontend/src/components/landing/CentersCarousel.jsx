import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { centers, weekdays } from "../../data/centers";

// Horizontal, scrollable strip of centers. Auto-advances every 3.2s, pauses on hover,
// focus or touch, and does not auto-move when the user prefers reduced motion.
// Works in RTL: the scroll direction flips with the document direction.
export default function CentersCarousel() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const step = () => {
    const el = trackRef.current;
    const card = el?.firstElementChild;
    return card ? card.getBoundingClientRect().width + 16 : 316;
  };
  const dir = () => (document.documentElement.dir === "rtl" ? -1 : 1);
  const move = (n) =>
    trackRef.current?.scrollBy({ left: n * step() * dir(), behavior: "smooth" });

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = Math.abs(el.scrollLeft) >= el.scrollWidth - el.clientWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else move(1);
    }, 3200);
    return () => clearInterval(id);
  }, [paused]);

  const dayName = (key) => {
    const index = weekdays.indexOf(key);
    // 2026-01-04 is a Sunday
    const date = new Date(2026, 0, 4 + index);
    return new Intl.DateTimeFormat(lang, { weekday: "long" }).format(date);
  };
  const timeText = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit" }).format(
      new Date(2026, 0, 4, h, m),
    );
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label={t("landing.centers.label", "Centers and class times")}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {centers.map((c) => (
          <article
            key={c.id}
            className="flex min-w-[min(300px,80%)] snap-start flex-col gap-2 rounded-2xl border border-light-border bg-light-card p-5 dark:border-dark-border dark:bg-dark-card"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-chip-cyan text-chip-cyan-text dark:bg-chip-dark-cyan/15 dark:text-chip-dark-cyan-text">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text">{c.name[lang]}</h3>
            <p className="min-h-6 text-sm text-light-muted dark:text-dark-muted">
              {c.area?.[lang]}
            </p>
            <p className="mt-auto flex items-center justify-between border-t border-light-border pt-3 text-sm dark:border-dark-border">
              <b className="text-light-text dark:text-dark-text">{dayName(c.day)}</b>
              <span className="font-mono text-light-muted dark:text-dark-muted">{timeText(c.time)}</span>
            </p>
          </article>
        ))}
      </div>

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={t("landing.centers.prev", "Previous centers")}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-light-border bg-light-card text-light-muted transition hover:bg-light-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-hover"
        >
          <ArrowLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={t("landing.centers.next", "Next centers")}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-light-border bg-light-card text-light-muted transition hover:bg-light-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand dark:border-dark-border dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-hover"
        >
          <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
