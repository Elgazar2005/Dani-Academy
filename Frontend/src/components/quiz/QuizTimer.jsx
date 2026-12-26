import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Ph } from "../../pages/student/parts";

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
  return (
    <div role="timer" aria-label={`${t("student.take.timer")} ${text}`} className={`timer ${left < 5 * 60 * 1000 ? "warn" : ""}`}>
      <Ph n="timer" />
      <span dir="ltr">{text}</span>
    </div>
  );
}
