// Local progress store (localStorage). Shaped so it can later be synced to a server
// for parent monitoring: `log` is an append-only list of attempts.

const KEY = 'scholarship-prep.v1';
const INTERVALS = [0, 1, 3, 7, 14, 30]; // days per Leitner box
const XP = { correct: 10, accent: 6, wrong: 2 };

export function today(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function addDays(s, n) {
  const [y, m, d] = s.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
}

function blank() {
  return {
    v: 1, created: Date.now(),
    settings: { name: '', dailyGoal: 150, newPerDay: 12, verbTenses: ['present', 'pc', 'imparfait', 'futur', 'conditionnel'], verbGroup: 'all' },
    items: {}, days: {}, log: [], writing: {},
  };
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) { const b = blank(); s.settings = { ...b.settings, ...s.settings }; s.writing ||= {}; return s; }
  } catch (e) { /* ignore */ }
  return blank();
}
let S = load();
try { navigator.storage?.persist?.(); } catch (e) { /* ignore */ }

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn('save failed', e); }
}

export const settings = () => S.settings;
export function setSetting(k, v) { S.settings[k] = v; save(); }

export const item = (id) => S.items[id];
export const isNew = (id) => !S.items[id];
export const isDue = (id) => !!S.items[id] && S.items[id].due <= today();
export const box = (id) => S.items[id]?.box ?? -1;

function dayRec(d = today()) { return S.days[d] || (S.days[d] = { xp: 0, n: 0, ok: 0, ms: 0 }); }

export function record(id, result, meta = {}) {
  const t = today();
  const it = S.items[id] || (S.items[id] = { box: 0, due: t, seen: 0, ok: 0, bad: 0, first: t });
  it.seen++; it.last = Date.now();
  if (result === 'correct') { it.ok++; it.box = Math.min(it.box + 1, 5); it.due = addDays(t, INTERVALS[it.box]); }
  else if (result === 'accent') { it.ok++; it.due = addDays(t, 1); }
  else { it.bad++; it.box = 0; it.due = t; }
  const xp = XP[result] ?? 0;
  const d = dayRec(t);
  d.xp += xp; d.n++; if (result !== 'wrong') d.ok++;
  S.log.push({ t: Date.now(), id, r: result[0], ...meta });
  if (S.log.length > 5000) S.log.splice(0, S.log.length - 5000);
  save();
  return xp;
}
export function bonusXp(xp) { dayRec().xp += xp; save(); }
export function addTime(ms) { dayRec().ms += Math.max(0, Math.min(ms, 60 * 60 * 1000)); save(); }

export function day(d = today()) { return S.days[d] || { xp: 0, n: 0, ok: 0, ms: 0 }; }
export function streak() {
  let n = 0, d = today();
  if (!(S.days[d]?.xp > 0)) d = addDays(d, -1);
  while (S.days[d]?.xp > 0) { n++; d = addDays(d, -1); }
  return n;
}
export function lastDays(n) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) { const d = addDays(today(), -i); out.push({ date: d, ...day(d) }); }
  return out;
}
export const totalXp = () => Object.values(S.days).reduce((a, d) => a + d.xp, 0);

/** Accuracy over the last N attempts matching pred; accent slips count half. */
export function accuracy(pred, lastN = 50) {
  const l = S.log.filter(pred).slice(-lastN);
  if (!l.length) return null;
  const score = l.reduce((a, x) => a + (x.r === 'c' ? 1 : x.r === 'a' ? 0.5 : 0), 0);
  return { pct: score / l.length, n: l.length };
}
export const logs = (pred) => S.log.filter(pred);
export const newToday = (prefix) => Object.entries(S.items).filter(([id, it]) => it.first === today() && id.startsWith(prefix)).length;

export const writing = (id) => S.writing[id];
export function saveWriting(id, data) { S.writing[id] = { ...S.writing[id], ...data, updated: Date.now() }; save(); }
export const allWriting = () => S.writing;

export const exportData = () => JSON.stringify(S);
export function importData(json) {
  const s = JSON.parse(json);
  if (!s || s.v !== 1 || !s.items) throw new Error('This does not look like a backup.');
  S = s; save();
}
export function reset() { S = blank(); save(); }
