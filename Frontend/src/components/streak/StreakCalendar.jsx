import { subDays } from "date-fns";
import { Ph } from "../../pages/student/parts";
import { useFmt } from "../../pages/student/useFmt";

// Last 7 days ending today. days: ["", "done", "done", "now", "miss", ...] oldest first.
export default function StreakCalendar({ days, pattern = "EEE" }) {
  const fmt = useFmt();
  const now = new Date();
  return (
    <div className="week">
      {days.map((k, i) => (
        <div className={`day ${k}`} key={i}>
          <span className="dc">{k === "done" ? <Ph n="check" w="bold" /> : k === "miss" ? <Ph n="x" w="bold" /> : null}</span>
          {fmt(subDays(now, 6 - i), pattern)}
        </div>
      ))}
    </div>
  );
}
