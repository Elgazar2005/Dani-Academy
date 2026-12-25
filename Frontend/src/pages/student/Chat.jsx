import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { actions, useStudent } from "../../mock/studentStore";
import { CloseBtn, Img, Modal, Ph } from "./parts";

// Canned answers for the demo. The real helper will call the AI endpoint; keep the same shape.
const CANNED = [
  [/pass|login|sign in|account|كلمة|حساب|دخول/i, "password"],
  [/code|redeem|card|كود|كارت|بطاقة/i, "codes"],
  [/streak|freeze|coin|ستريك|عملات|سلسلة/i, "streak"],
  [/video|play|stop|load|فيديو|تشغيل/i, "video"],
  [/exam|study|tips|revise|امتحان|مذاكرة|نصائح/i, "study"],
  [/pay|wallet|money|fawry|vodafone|instapay|محفظة|دفع|فلوس/i, "pay"],
];
const SUGGEST = ["password", "codes", "streak", "study"];

export function ChatPanel() {
  const { t } = useTranslation();
  const { chat } = useStudent();
  const box = useRef(null);
  const [text, setText] = useState("");
  const list = [{ t: t("student.chat.hello") }, ...chat];

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [chat]);

  const ask = (q) => {
    q = q.trim();
    if (!q) return;
    setText("");
    actions.pushChat({ me: true, t: q });
    actions.pushChat({ typing: true, t: "" });
    const hit = CANNED.find((c) => c[0].test(q));
    setTimeout(() => actions.patchLastChat({ typing: false, t: t(hit ? `student.chat.canned.${hit[1]}` : "student.chat.fallback") }), 700);
  };

  return (
    <section className="card chat">
      <div className="chath">
        <Img name="d_robot" w={48} h={74} />
        <div style={{ flex: 1 }}>
          <b>{t("student.chat.title")}</b>
          <span className="cap muted">{t("student.chat.sub")}</span>
        </div>
      </div>
      <div className="msgs" aria-live="polite" ref={box}>
        {list.map((m, i) => (
          <div className={`msg ${m.me ? "me" : ""}`} key={i}>
            {m.typing && !m.t ? (
              <span className="typing">
                <i />
                <i />
                <i />
              </span>
            ) : (
              m.t
            )}
          </div>
        ))}
      </div>
      {chat.length < 2 && (
        <div className="sugg">
          {SUGGEST.map((k) => (
            <button type="button" key={k} className="fchip" onClick={() => ask(t(`student.chat.suggest.${k}`))}>
              {t(`student.chat.suggest.${k}`)}
            </button>
          ))}
        </div>
      )}
      <form
        className="chatin"
        onSubmit={(e) => {
          e.preventDefault();
          ask(text);
        }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("student.chat.placeholder")} aria-label={t("student.chat.message")} />
        <button type="submit" className="btn btn-p" aria-label={t("student.chat.send")}>
          <Ph n="paper-plane-right" w="fill" />
        </button>
      </form>
    </section>
  );
}

// Floating "Need help?" button that opens the helper in a sheet.
export function ChatFab() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="fab" onClick={() => setOpen(true)}>
        <Img name="d_robot" w={44} h={52} />
        <span>{t("student.chat.fab")}</span>
      </button>
      {open && (
        <Modal sheet cls="chatm" label={t("student.chat.help")} onClose={() => setOpen(false)}>
          <div className="between">
            <h2>{t("student.chat.help")}</h2>
            <CloseBtn onClose={() => setOpen(false)} />
          </div>
          <ChatPanel />
        </Modal>
      )}
    </>
  );
}
