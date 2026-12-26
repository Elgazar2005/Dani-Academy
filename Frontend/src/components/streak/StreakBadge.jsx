import { HexBadge } from "../../pages/student/parts";

// Hexagon badge: lit when the streak is alive, grey when there is none, faded when it just broke.
export default function StreakBadge({ state = "on", size = 56 }) {
  return <HexBadge st={state} size={size} />;
}
