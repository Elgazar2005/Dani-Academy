import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Timer } from "lucide-react";

const pad = (n) => String(n).padStart(2, "0");

// Counts down to `endsAt` (a timestamp in ms) and calls onExpire once. Turns amber under 5 minutes.
export default function QuizTimer({ endsAt, onExpire }) {
  const { t } = useTranslation();
  const [left, setLeft] = useState(() => Math.max(0, endsAt - Date.now()));
  const fired = useRef(false);
  const expire = useRef(onExpire);

  useEffect(() => {
    expire.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, endsAt - Date.now());
      setLeft(ms);
      if (ms === 0 && !fired.current) {
        fired.current = true;
        expire.current?.();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  const total = Math.ceil(left / 1000);
  const text = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  const warn = left < 5 * 60 * 1000;

  return (
    <div
      role="timer"
      aria-label={`${t("student.take.timer")} ${text}`}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm font-bold ${
        warn
          ? "bg-warning-soft text-warning dark:bg-warning-dark/15 dark:text-warning-dark"
          : "bg-light-surface text-light-text dark:bg-dark-surface dark:text-dark-text"
      }`}
    >
      <Timer className="h-4 w-4" aria-hidden="true" />
      <span dir="ltr">{text}</span>
    </div>
  );
}
