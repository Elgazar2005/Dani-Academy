/* eslint-disable react-refresh/only-export-components */
// Building blocks shared by the student pages. Markup and class names follow the approved prototype;
// the styles live in student.css, scoped under ".dz" so nothing leaks into the rest of the app.
import "./phosphor.css";
import "./student.css";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { IMG } from "../../assets/student";

// Phosphor icon. w: "fill" | "bold" | "duotone" (regular when omitted).
export function Ph({ n, w, className = "", style }) {
  return <i className={`${w ? `ph-${w}` : "ph"} ph-${n} ${className}`.trim()} style={style} aria-hidden="true" />;
}

export function Chip({ tone = "c-grey", icon, iconW, className = "", style, children }) {
  return (
    <span className={`chip ${tone} ${className}`.trim()} style={style}>
      {icon && <Ph n={icon} w={iconW} />}
      {children}
    </span>
  );
}

export const Img = ({ name, w, h, contain = true, className, style }) => (
  <img
    src={IMG[name]}
    alt=""
    width={w}
    height={h}
    className={className}
    style={contain ? { objectFit: "contain", ...style } : style}
  />
);

export function Bar({ value, label }) {
  return (
    <div className="bar" style={{ flex: 1 }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}

export function PageHead({ title, sub, children, mascot }) {
  const text = (
    <div>
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </div>
  );
  return (
    <div className="page-h">
      {mascot ? (
        <div className="greet">
          <Img name={mascot} w={72} h={92} />
          {text}
        </div>
      ) : (
        text
      )}
      {children}
    </div>
  );
}

// icon tone: "" (brand) | c-grey | c-navy | c-ok | c-bad
export function Stat({ icon, tone = "", value, label, action, sub }) {
  return (
    <div className="card stat">
      <div className={`ico ${tone}`}>
        <Ph n={icon} w="duotone" />
      </div>
      <div className="sb">
        <div className="between">
          <small>{label}</small>
          {action}
        </div>
        <b>{value}</b>
        {sub && <span className="sub">{sub}</span>}
      </div>
    </div>
  );
}

// Lesson or exam cover. Uses the thumbnail when there is one, otherwise a generated cover.
export function Poster({ img, ch = 0, num, title, isNew, free, lock }) {
  const { t } = useTranslation();
  const tags = (
    <div className="ptag">
      {isNew && <span className="chip new">{t("student.lesson.new")}</span>}
      {free && <span className="chip">{t("student.lesson.free")}</span>}
    </div>
  );
  const lk = lock && (
    <div className="lockv">
      <span>
        <Ph n="lock-simple" />
      </span>
    </div>
  );
  if (img) {
    return (
      <div className="poster" style={{ backgroundImage: `url(${IMG[img]})` }}>
        {tags}
        {lk}
      </div>
    );
  }
  const c = ["", "c2", "c3", "c4"][ch % 4];
  return (
    <div className={`poster gen ${c}`}>
      {tags}
      <div className="k" style={{ marginTop: isNew || free ? 24 : 0 }}>
        {ch ? t("student.chapterN", { n: ch }) : t("student.bonus")}
      </div>
      <div>
        <div className="n" dir="ltr">
          {ch ? num ?? "" : "</>"}
        </div>
        <div className="t">{title}</div>
      </div>
      <div className="code" dir="ltr">{"{ }"}</div>
      {lk}
    </div>
  );
}
export const PW = (props) => (
  <div className="pw">
    <Poster {...props} />
  </div>
);

/* ---------- toasts ---------- */
let toasts = [];
const toastSubs = new Set();
const emit = () => toastSubs.forEach((f) => f());
export function toast(text, icon = "check-circle") {
  const id = Math.random();
  toasts = [...toasts.slice(-2), { id, text, icon }];
  emit();
  setTimeout(() => {
    toasts = toasts.filter((x) => x.id !== id);
    emit();
  }, 3200);
}
export function ToastHost() {
  const list = useSyncExternalStore(
    (f) => (toastSubs.add(f), () => toastSubs.delete(f)),
    () => toasts,
  );
  return createPortal(
    <div className="dz">
      <div className="toasts" role="status" aria-live="polite">
        {list.map((x) => (
          <div className="toast" key={x.id}>
            <Ph n={x.icon} w="fill" />
            {x.text}
          </div>
        ))}
      </div>
    </div>,
    document.body,
  );
}

/* ---------- modal ---------- */
export function Modal({ onClose, sheet, wide, cls = "", label, children }) {
  const box = useRef(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    const prev = document.activeElement;
    box.current?.querySelector("input,select,textarea,button")?.focus();
    const onKey = (e) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, []);
  return createPortal(
    <div className="dz">
      <div
        className={`scrim ${sheet ? "sheetwrap" : ""} ${wide ? "wide" : ""} ${cls}`.trim()}
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-label={label} ref={box}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
export function CloseBtn({ onClose }) {
  const { t } = useTranslation();
  return (
    <button type="button" className="ib" aria-label={t("student.common.close")} style={{ margin: "-8px -8px 0 0" }} onClick={onClose}>
      <Ph n="x" />
    </button>
  );
}

// Round hexagon streak badge from the prototype. st: on | off | broken
export function HexBadge({ st, size = 56 }) {
  const on = st === "on";
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M28 4l20.8 12v24L28 52 7.2 40V16z" fill={on ? "#2563EB" : "var(--surface2)"} stroke={on ? "#2563EB" : "var(--border)"} strokeWidth="3" strokeLinejoin="round" />
      <path
        d="M28 13c3 6 10 9 10 18a10 10 0 0 1-20 0c0-5 3-8 5-11 1 3 2 4 3.5 4.5C26 20 26 16 28 13z"
        fill={on ? "#67E8F9" : "var(--faint)"}
        opacity={st === "broken" ? 0.5 : 1}
      />
    </svg>
  );
}

export const lessonTitle = (t, l) => {
  if (!l.num) return l.title;
  return l.name ? t("student.lesson.full", { num: l.num, name: l.name }) : t("student.lesson.num", { num: l.num });
};
// Short title used on covers: the name when there is one, otherwise "Lesson 2.3".
export const coverTitle = (t, l) => l.name ?? (l.num ? t("student.lesson.num", { num: l.num }) : l.title);

const KIND_ICON = { lessonQuiz: "exam", chapterExam: "certificate", homework: "note-pencil", daily: "lightning" };
export const kindIcon = (k) => KIND_ICON[k] ?? "chart-bar";

// Result label from the score ratio. Cutoffs are placeholders until Eng. Daniel confirms them.
export function ResultChip({ ratio }) {
  const { t } = useTranslation();
  const [tone, key] = ratio >= 0.9 ? ["c-ok", "excellent"] : ratio >= 0.8 ? ["c-navy", "veryGood"] : ratio >= 0.65 ? ["c-warn", "good"] : ["c-bad", "review"];
  return <Chip tone={tone}>{t(`student.grades.label.${key}`)}</Chip>;
}
