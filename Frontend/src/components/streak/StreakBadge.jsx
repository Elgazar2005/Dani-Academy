import { Flame } from "lucide-react";
import { IconTile } from "../../pages/student/parts";

// size "lg": the big flame tile on the streak card.
// size "sm": a small pill with the day count, for headers and lists.
export default function StreakBadge({ count, size = "sm" }) {
  if (size === "lg") return <IconTile icon={Flame} tone="brand" size="lg" />;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-xs font-bold text-warning dark:bg-warning-dark/15 dark:text-warning-dark">
      <Flame className="h-4 w-4" aria-hidden="true" />
      <span className="font-mono">{count}</span>
    </span>
  );
}
