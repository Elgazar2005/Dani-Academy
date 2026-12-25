import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import "../../locales/student";
import { dailyRules, walletHistory } from "../../mock/student";
import { actions, useStudent } from "../../mock/studentStore";
import Page from "./Page";
import Redeem from "./Redeem";
import { Chip, CloseBtn, Img, Modal, PageHead, Ph, toast } from "./parts";
import { useFmt } from "./useFmt";

const GOVS = ["Cairo", "Giza", "Alexandria", "Qalyubia", "Sharqia", "Dakahlia", "Gharbia", "Monufia", "Beheira", "Kafr El Sheikh", "Damietta", "Port Said", "Ismailia", "Suez", "Faiyum", "Beni Suef", "Minya", "Asyut", "Sohag", "Qena", "Luxor", "Aswan", "Red Sea", "New Valley", "Matrouh", "North Sinai", "South Sinai"];

// Decorative QR for the demo. The real one encodes the student id and is checked by the assistant's scanner.
function Qr() {
  const { t } = useTranslation();
  const cells = useMemo(() => {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const n = 25;
    const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    const out = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() > 0.52) out.push([x, y]);
    return out;
  }, []);
  const c = 8;
  const n = 25;
  const fp = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x * c} y={y * c} width={7 * c} height={7 * c} />
      <rect x={x * c + c} y={y * c + c} width={5 * c} height={5 * c} fill="#fff" />
      <rect x={x * c + 2 * c} y={y * c + 2 * c} width={3 * c} height={3 * c} />
    </g>
  );
  return (
    <svg width="200" height="200" viewBox={`0 0 ${n * c} ${n * c}`} fill="#0F172A" role="img" aria-label={t("student.profile.qrLabel")}>
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x * c} y={y * c} width={c} height={c} />)}
      {fp(0, 0)}{fp(n - 7, 0)}{fp(0, n - 7)}
    </svg>
  );
}

function EditInfo({ me, onClose }) {
  const { t } = useTranslation();
  const [v, setV] = useState({ name: me.name, email: me.email, school: me.school, birth: me.birth, gov: me.gov, city: me.city });
  const [photo, setPhoto] = useState(me.photo);
  const [bad, setBad] = useState(false);
  const field = (k, label, type = "text") => (
    <div className="field">
      <label htmlFor={`e-${k}`}>{label}</label>
      <input className={`inp ${bad && k === "name" && !v.name.trim() ? "err" : ""}`} id={`e-${k}`} type={type} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
    </div>
  );
  const save = () => {
    if (!v.name.trim()) return setBad(true);
    actions.saveMe({ ...v, name: v.name.trim(), photo });
    onClose();
    toast(t("student.profile.updated"));
  };
  return (
    <Modal wide label={t("student.profile.edit")} onClose={onClose}>
      <div className="between"><h2>{t("student.profile.editTitle")}</h2><CloseBtn onClose={onClose} /></div>
      <div className="row" style={{ gap: 16 }}>
        <div className="av big">{photo ? <img src={photo} alt="" /> : v.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}</div>
        <label className="btn btn-s">
          <Ph n="camera" />{t("student.profile.photo")}
          <input type="file" accept="image/*" hidden onChange={(e) => e.target.files[0] && setPhoto(URL.createObjectURL(e.target.files[0]))} />
        </label>
      </div>
      <div className="fgrid">
        {field("name", t("student.profile.fullName"))}
        {field("email", t("student.profile.email"), "email")}
        {field("school", t("student.profile.school"))}
        {field("birth", t("student.profile.birth"))}
        <div className="field">
          <label htmlFor="e-gov">{t("student.profile.gov")}</label>
          <select className="sel inp" id="e-gov" value={v.gov} onChange={(e) => setV({ ...v, gov: e.target.value })}>
            {GOVS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        {field("city", t("student.profile.city"))}
      </div>
      <p className="cap muted">{t("student.profile.phoneNote")}</p>
      <div className="row" style={{ justifyContent: "flex-end" }}>
        <button type="button" className="btn btn-s" onClick={onClose}>{t("student.common.cancel")}</button>
        <button type="button" className="btn btn-p" onClick={save}>{t("student.profile.save")}</button>
      </div>
    </Modal>
  );
}

export default function Profile() {
  const { t, i18n } = useTranslation();
  const fmt = useFmt();
  const s = useStudent();
  const { me } = s;
  const [redeem, setRedeem] = useState(false);
  const [edit, setEdit] = useState(false);
  const initials = me.photo ? <img src={me.photo} alt="" /> : me.name.split(" ").map((x) => x[0]).join("").slice(0, 2);
  const groups = [
    ["user", "student", [["fullName", me.name], ["phone", me.phone], ["email", me.email], ["birth", me.birth]]],
    ["map-pin", "place", [["school", me.school], ["gov", me.gov], ["city", me.city], ["language", i18n.language === "ar" ? "العربية" : "English"]]],
    ["users", "parent", [["parentName", me.parentName], ["parentPhone", me.parentPhone, true], ["parentAccount", t("student.profile.parentActive")]]],
    ["buildings", "class", [["batch", me.batch], ["centerGroup", `${me.center} · ${t("student.profile.group", { g: me.group })}`], ["type", t("student.profile.centerStudent")]]],
  ];

  return (
    <Page>
      <PageHead title={t("student.profile.title")} sub={t("student.profile.sub")} />
      <div className="g2">
        <div className="idc">
          <div className="stack" style={{ gap: 16 }}>
            <div className="row">
              <img className="lface" src="/Dan-logo.svg" alt="" />
              <div>
                <b>{t("student.profile.card")}</b>
                <span className="k">{t("student.teacher")} · {t("student.profile.term")}</span>
              </div>
            </div>
            <div className="row" style={{ gap: 16 }}>
              <div className="av big" style={{ background: "#2563EB" }}>{initials}</div>
              <div>
                <b className="disp" style={{ fontSize: 24, lineHeight: "32px" }}>{me.name}</b>
                <span className="k">{t("student.profile.grade")} · {me.gov}</span>
              </div>
            </div>
            <div className="row" style={{ gap: 32, flexWrap: "wrap" }}>
              <div><span className="k">{t("student.profile.id")}</span><b className="mono">{me.code}</b></div>
              <div><span className="k">{t("student.profile.center")}</span><b>{me.center.replace("Center ", "")} · {t("student.profile.group", { g: me.group })}</b></div>
              <div><span className="k">{t("student.profile.type")}</span><b>{t("student.profile.centerStudent")}</b></div>
            </div>
          </div>
          <div className="qr"><Qr /></div>
        </div>
        <div className="wcard">
          <div className="between"><span style={{ fontWeight: 600 }}>{t("student.profile.wallet")}</span><span className="chipm" /></div>
          <div>
            <span style={{ opacity: 0.8, fontSize: 13 }}>{t("student.profile.balance")}</span>
            <div className="bal">{t("student.egp", { n: s.wallet })}</div>
          </div>
          <div className="between">
            <span className="mono" dir="ltr">CZ •••• 1005</span>
            <button type="button" className="btn" style={{ background: "#fff", color: "#1D4ED8" }} onClick={() => setRedeem(true)}><Ph n="ticket" />{t("student.profile.redeem")}</button>
          </div>
        </div>
      </div>

      <div className="g2">
        <div className="card pad stack">
          <div className="shoph">
            <Img name="d_coin" w={72} h={84} />
            <div style={{ flex: 1 }}>
              <h2>{t("student.profile.shop")}</h2>
              <p className="cap muted">{t("student.profile.shopHint")}</p>
            </div>
            <span className="coinchip"><Ph n="coins" w="fill" />{s.coins}</span>
          </div>
          <div className="shop">
            <Img name="d_shield" w={44} h={56} />
            <div style={{ flex: 1 }}>
              <b>{t("student.profile.freeze")}</b>
              <p className="cap muted">{t("student.profile.freezeHint")}</p>
            </div>
            <button type="button" className="btn btn-s" onClick={() => (actions.buyFreeze() ? toast(t("student.profile.freezeAdded")) : toast(t("student.profile.noCoins"), "coins"))}>
              {t("student.profile.coinsPrice", { n: dailyRules.freezePrice })}
            </button>
          </div>
          <div className="shop" style={{ opacity: 0.6 }}>
            <div className="ico c-grey"><Ph n="gift" w="duotone" /></div>
            <div style={{ flex: 1 }}>
              <b>{t("student.profile.prizes")}</b>
              <p className="cap muted">{t("student.profile.soon")}</p>
            </div>
            <Chip>{t("student.profile.soonChip")}</Chip>
          </div>
        </div>
        <div className="card pad stack">
          <h2>{t("student.profile.history")}</h2>
          <div className="list">
            {walletHistory.map((w) => (
              <div className="li" key={w.id}>
                <div className="ico"><Ph n={w.icon} w="duotone" /></div>
                <div>
                  <b>{w.title}</b>
                  <span className="cap muted">{fmt(w.date, "MMM d")} · {t(`student.profile.how.${w.how}`)}</span>
                </div>
                <span className="r" style={{ color: w.amount < 0 ? "var(--bad)" : "var(--ok)", fontWeight: 700 }}>
                  <span dir="ltr">{w.amount < 0 ? "−" : "+"}{Math.abs(w.amount)}</span> EGP
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card pad stack">
        <div className="between" style={{ alignItems: "flex-start", gap: 16 }}>
          <div>
            <h2>{t("student.profile.info")}</h2>
            <p className="cap muted">{t("student.profile.infoHint")}</p>
          </div>
          <button type="button" className="btn btn-s" onClick={() => setEdit(true)}><Ph n="pencil-simple" />{t("student.profile.edit")}</button>
        </div>
        <div className="info">
          {groups.map(([icon, key, rows]) => (
            <div className="ig" key={key}>
              <span className="igh"><Ph n={icon} w="duotone" />{t(`student.profile.g.${key}`)}</span>
              <dl>
                {rows.map(([k, val, verified]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt>{t(`student.profile.f.${k}`)}</dt>
                    <dd>
                      {val}
                      {verified && <Chip tone="c-ok" icon="check">{t("student.profile.verified")}</Chip>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>

      {redeem && <Redeem onClose={() => setRedeem(false)} />}
      {edit && <EditInfo me={me} onClose={() => setEdit(false)} />}
    </Page>
  );
}
