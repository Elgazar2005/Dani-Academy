// A tiny in-memory store so the demo stays consistent between pages: finish the daily questions and
// the streak, coins and mistakes update on Home, Mistakes and the leaderboard. Nothing is saved.
// When the backend exists, the actions below become API calls and this file goes away.
import { useSyncExternalStore } from "react";
import { dailyQuestions, dailyRules, lessons, student, tickets } from "./student";

const freshDaily = () => ({ i: 0, pick: null, checked: false, score: 0, wrong: [], picks: {}, counted: false });

let state = {
  wallet: 85,
  coins: 340,
  streak: 5,
  mode: "active", // demo switch: active | new | broken
  unlocked: ["2-2", "2-1"],
  fixed: [],
  freezes: 1,
  dq: freshDaily(),
  me: { ...student },
  tickets,
  cat: "tech",
  chat: [],
};

const subs = new Set();
const set = (patch) => {
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  subs.forEach((f) => f());
};
export const getStudent = () => state;
export function useStudent() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
  );
}

export const lessonStatus = (l, unlocked) =>
  l.free ? "free" : l.expired ? "expired" : unlocked.includes(l.id) ? (l.progress === 100 ? "done" : "open") : "locked";

// How many mistakes are left to fix (4 saved ones plus today's wrong daily answers, minus the fixed ones).
export const mistakeCount = (s) => Math.max(0, 4 + s.dq.wrong.length - s.fixed.length);

// n: streak length shown. days: 7 slots, oldest first. done | now | miss | "" (empty).
export function streakInfo(s) {
  const d = s.dq.counted;
  if (s.mode === "new") return { n: d ? 1 : 0, best: 0, days: ["", "", "", "", "", "", d ? "done" : "now"], key: d ? "newDone" : "newNone", badge: d ? "on" : "off" };
  if (s.mode === "broken")
    return { n: d ? 1 : 0, best: 12, days: ["", "done", "done", "done", "done", "miss", d ? "done" : "now"], key: d ? "brokenDone" : "brokenNone", badge: d ? "on" : "broken" };
  return { n: s.streak, best: 12, days: ["", "done", "done", "done", "done", "done", d ? "done" : "now"], key: d ? "activeDone" : "activeOpen", badge: "on" };
}

export const actions = {
  setMode: (mode) => set({ mode }),
  setCat: (cat) => set({ cat }),
  buy(id) {
    const l = lessons.find((x) => x.id === id);
    if (!l || state.wallet < l.price) return false;
    set((s) => ({ wallet: s.wallet - l.price, unlocked: [...s.unlocked, id] }));
    return true;
  },
  // A code either unlocks one lesson or adds money. Demo: any 8 characters work.
  redeem(lessonId) {
    if (lessonId) set((s) => ({ unlocked: s.unlocked.includes(lessonId) ? s.unlocked : [...s.unlocked, lessonId] }));
    else set((s) => ({ wallet: s.wallet + 200 }));
  },
  pick: (i) => set((s) => (s.dq.checked ? {} : { dq: { ...s.dq, pick: i } })),
  check() {
    const { dq } = state;
    const q = dailyQuestions[dq.i];
    const ok = dq.pick === q.answer;
    set((s) => ({
      coins: s.coins + (ok ? dailyRules.coinsPerCorrect : 0),
      dq: { ...dq, checked: true, picks: { ...dq.picks, [dq.i]: dq.pick }, score: dq.score + (ok ? 1 : 0), wrong: ok ? dq.wrong : [...dq.wrong, dq.i] },
    }));
    return ok;
  },
  // Returns true when this call finished the set and counted the day (so the page can show the streak card).
  next() {
    const { dq } = state;
    const i = dq.i + 1;
    const finished = i >= dailyQuestions.length && !dq.counted;
    set((s) => ({
      streak: finished && s.mode === "active" ? s.streak + 1 : s.streak,
      dq: { ...dq, i, pick: null, checked: false, counted: dq.counted || finished },
    }));
    return finished;
  },
  redoDaily: () => set({ dq: freshDaily(), streak: 5 }),
  fix: (id) => set((s) => (s.fixed.includes(id) ? {} : { fixed: [...s.fixed, id] })),
  buyFreeze() {
    if (state.coins < dailyRules.freezePrice) return false;
    set((s) => ({ coins: s.coins - dailyRules.freezePrice, freezes: s.freezes + 1 }));
    return true;
  },
  saveMe: (patch) => set((s) => ({ me: { ...s.me, ...patch } })),
  addTicket: (tk) => set((s) => ({ tickets: [tk, ...s.tickets] })),
  pushChat: (m) => set((s) => ({ chat: [...s.chat, m] })),
  patchLastChat: (p) => set((s) => ({ chat: s.chat.map((m, i) => (i === s.chat.length - 1 ? { ...m, ...p } : m)) })),
};
