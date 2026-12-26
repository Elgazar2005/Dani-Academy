import { Bar } from "../../pages/student/parts";

export default function LessonProgress({ value, label }) {
  return (
    <div className="row" style={{ gap: 8 }}>
      <Bar value={value} label={label} />
      <span className="cap muted">{value}%</span>
    </div>
  );
}
