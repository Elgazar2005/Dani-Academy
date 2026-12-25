import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRedeem } from "../../api/hooks/useRedeem";
import { CloseBtn, Img, Modal, toast } from "./parts";

// "Redeem a code" dialog: CZ + 4 + 4 characters. With a lessonId the code unlocks that lesson, otherwise it tops up the wallet.
export default function Redeem({ lessonId, onClose }) {
  const { t } = useTranslation();
  const redeem = useRedeem();
  const [vals, setVals] = useState(Array(8).fill(""));
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(false);
  const refs = useRef([]);

  const set = (i, v) => setVals((a) => a.map((x, k) => (k === i ? v : x)));
  const go = () => {
    const code = vals.join("");
    if (code.length < 8) {
      setErr(t("student.redeem.missing", { count: 8 - code.length }));
      setShake(false);
      requestAnimationFrame(() => setShake(true));
      return;
    }
    redeem.mutate(
      { code, lessonId },
      {
        onSuccess: () => {
          onClose();
          toast(lessonId ? t("student.redeem.unlocked") : t("student.redeem.added"), lessonId ? "lock-simple-open" : "wallet");
        },
      },
    );
  };
  const input = (i) => (
    <input
      key={i}
      ref={(el) => (refs.current[i] = el)}
      maxLength={1}
      inputMode="text"
      autoComplete="off"
      className={vals[i] ? "f" : ""}
      value={vals[i]}
      aria-label={t("student.redeem.char", { n: i + 1 })}
      onChange={(e) => {
        const v = e.target.value.replace(/[^a-z0-9]/gi, "").slice(-1);
        set(i, v);
        if (v) refs.current[i + 1]?.focus();
      }}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && !vals[i] && i > 0) {
          refs.current[i - 1]?.focus();
          set(i - 1, "");
        }
        if (e.key === "Enter") go();
      }}
      onPaste={(e) => {
        e.preventDefault();
        const text = e.clipboardData.getData("text").replace(/^cz/i, "").replace(/[^a-z0-9]/gi, "");
        setVals((a) => a.map((x, k) => (k >= i && k < i + text.length ? text[k - i] : x)));
        refs.current[Math.min(7, i + text.length)]?.focus();
      }}
    />
  );
  return (
    <Modal label={t("student.redeem.title")} onClose={onClose}>
      <div className="between">
        <div className="row" style={{ gap: 12 }}>
          <Img name="d_ticket" w={64} h={80} />
          <h2>{t("student.redeem.title")}</h2>
        </div>
        <CloseBtn onClose={onClose} />
      </div>
      <p className="muted">{t("student.redeem.hint")}</p>
      <div className="field">
        <label>{t("student.redeem.code")}</label>
        <div className={`otp ${shake ? "err" : ""}`} dir="ltr">
          <span>CZ</span>
          {[0, 1, 2, 3].map(input)}
          <i className="dash" />
          {[4, 5, 6, 7].map(input)}
        </div>
        {err && <span className="errt">{err}</span>}
        <span className="cap muted">{t("student.redeem.demo")}</span>
      </div>
      <button type="button" className="btn btn-p btn-lg" onClick={go}>{t("student.redeem.go")}</button>
    </Modal>
  );
}
