import { Ph } from "../../pages/student/parts";

// state: idle | selected | correct | wrong | dim
export default function AnswerOption({ text, state, disabled, onSelect }) {
  const cls = state === "correct" ? "right" : state === "wrong" ? "wrong" : "";
  return (
    <button type="button" role="radio" aria-checked={state === "selected"} disabled={disabled} className={`opt ${cls}`} onClick={onSelect}>
      <i className="rad" />
      <span>{text}</span>
      {state === "correct" && <Ph n="check-circle" style={{ color: "var(--ok)" }} />}
      {state === "wrong" && <Ph n="x-circle" style={{ color: "var(--bad)" }} />}
    </button>
  );
}
