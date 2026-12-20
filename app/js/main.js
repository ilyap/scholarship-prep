import { h, page, progressBar, toast } from './ui.js';
import * as store from './store.js';
import { runSession } from './session.js';
import french from './subjects/french/index.js';

// Add a subject by creating subjects/<id>/index.js with the same shape as French and listing it here.
const SUBJECTS = [
  french,
  { id: 'maths', name: 'Maths', icon: '➗', soon: true },
  { id: 'latin', name: 'Latin', icon: '🏛️', soon: true },
  { id: 'geography', name: 'Geography', icon: '🌍', soon: true },
  { id: 'history', name: 'History', icon: '📜', soon: true },
];
const live = SUBJECTS.filter((s) => !s.soon);

const app = document.getElementById('app');
const ctx = {
  go: (hash) => { if (location.hash === hash) render(); else location.hash = hash; },
  session: (opts) => runSession(app, { ...opts, onExit: render }),
};

function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  let view;
  if (!parts.length) view = home();
  else if (parts[0] === 'progress') view = progress();
  else if (parts[0] === 'settings') view = settings();
  else {
    const s = live.find((x) => x.id === parts[0]);
    view = s ? s.route(parts.slice(1), ctx) : home();
  }
  app.replaceChildren(view);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

function home() {
  const s = store.settings();
  const d = store.day();
  return page({ title: s.name ? `Bonjour, ${s.name} !` : 'Bonjour !', right: h('a', { href: '#/settings', class: 'icon-btn', 'aria-label': 'Settings' }, '⚙︎') },
    h('div', { class: 'card hero' },
      h('div', { class: 'summary-row' },
        h('div', {}, h('div', { class: 'stat-num' }, `🔥 ${store.streak()}`), h('div', { class: 'stat-label' }, 'day streak')),
        h('div', {}, h('div', { class: 'stat-num' }, d.xp, h('small', {}, ` / ${s.dailyGoal}`)), h('div', { class: 'stat-label' }, 'XP today'))),
      progressBar(d.xp / s.dailyGoal),
      h('button', { class: 'btn primary big', onclick: () => french.startDaily(ctx) }, '▶  Daily French mix'),
      h('div', { class: 'muted small center' }, '≈10 min · words, verbs, grammar, translation')),
    h('h2', {}, 'Subjects'),
    h('div', { class: 'grid' }, SUBJECTS.map((sub) => (sub.soon
      ? h('div', { class: 'tile soon' }, h('div', { class: 'tile-icon' }, sub.icon), h('div', {}, sub.name), h('small', {}, 'coming soon'))
      : h('a', { class: 'tile', href: `#/${sub.id}` }, h('div', { class: 'tile-icon' }, sub.icon), h('div', {}, sub.name), h('small', {}, sub.subtitle?.() || ''))))),
    h('a', { class: 'card mode', href: '#/progress' }, h('div', { class: 'mode-icon' }, '📈'), h('div', { class: 'mode-body' }, h('div', { class: 'mode-title' }, 'My progress'), h('div', { class: 'muted small' }, 'Streak, accuracy, and a report to send home')), h('span', { class: 'chev' }, '›')));
}

const mins = (ms) => Math.round(ms / 60000);

function reportText() {
  const t = store.day(); const week = store.lastDays(7);
  const wk = week.reduce((a, d) => ({ xp: a.xp + d.xp, n: a.n + d.n, ms: a.ms + d.ms, active: a.active + (d.xp > 0 ? 1 : 0) }), { xp: 0, n: 0, ms: 0, active: 0 });
  const lines = [
    `📚 Scholarship prep — ${new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}`,
    `Streak: ${store.streak()} days`,
    `Today: ${t.xp} XP, ${t.n} answers, ${t.n ? Math.round((t.ok / t.n) * 100) : 0}% right, ${mins(t.ms)} min`,
    `Last 7 days: ${wk.active}/7 days active, ${wk.xp} XP, ${wk.n} answers, ${mins(wk.ms)} min`,
  ];
  for (const s of live) { lines.push('', `${s.icon} ${s.name}`); lines.push(...s.stats().report); }
  return lines.join('\n');
}

async function shareText(text) {
  if (navigator.share) {
    try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); toast('Copied — paste it into a message'); } catch (e) { prompt('Copy this:', text); }
}

function progress() {
  const days = store.lastDays(14);
  const max = Math.max(50, ...days.map((d) => d.xp));
  const week = store.lastDays(7);
  return page({ title: 'My progress', back: '#/' },
    h('div', { class: 'card' },
      h('div', { class: 'summary-row' },
        h('div', {}, h('div', { class: 'stat-num' }, `🔥${store.streak()}`), h('div', { class: 'stat-label' }, 'streak')),
        h('div', {}, h('div', { class: 'stat-num' }, store.totalXp()), h('div', { class: 'stat-label' }, 'total XP')),
        h('div', {}, h('div', { class: 'stat-num' }, mins(week.reduce((a, d) => a + d.ms, 0))), h('div', { class: 'stat-label' }, 'min this week'))),
      h('div', { class: 'chart' }, days.map((d) => h('div', { class: 'col', title: `${d.date}: ${d.xp} XP` },
        h('div', { class: 'colbar' + (d.xp >= store.settings().dailyGoal ? ' goal' : ''), style: { height: `${(d.xp / max) * 100}%` } }),
        h('div', { class: 'collabel' }, ['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(d.date + 'T12:00').getDay()])))),
      h('div', { class: 'muted small center' }, 'XP per day, last 14 days (gold = daily goal reached)')),
    live.map((s) => h('div', { class: 'card' }, h('h3', {}, s.icon, ' ', s.name),
      h('table', { class: 'stats' }, s.stats().rows.map((r) => h('tr', {},
        h('td', {}, r.label, r.sub && h('div', { class: 'muted small' }, r.sub)),
        h('td', { class: 'num' }, r.value),
        h('td', { class: 'bar-cell' }, r.pct != null && progressBar(r.pct, 'thin'))))))),
    h('button', { class: 'btn primary big', onclick: () => shareText(reportText()) }, '📤  Send report to a parent'),
    h('p', { class: 'muted small center' }, 'Opens the share sheet so you can send it via Messages or WhatsApp.'));
}

function settings() {
  const s = store.settings();
  const field = (label, control) => h('label', { class: 'field' }, h('span', {}, label), control);
  const select = (key, opts) => h('select', { onchange: (e) => store.setSetting(key, Number(e.target.value)) },
    opts.map((o) => h('option', { value: o, selected: s[key] === o }, o)));
  return page({ title: 'Settings', back: '#/' },
    h('div', { class: 'card' },
      field('Your name', h('input', { type: 'text', value: s.name, autocapitalize: 'words', oninput: (e) => store.setSetting('name', e.target.value.trim()) })),
      field('Daily XP goal', select('dailyGoal', [100, 150, 200, 300, 400])),
      field('New words per day', select('newPerDay', [6, 9, 12, 15, 20, 30]))),
    h('div', { class: 'card' }, h('h3', {}, 'Install on iPhone'),
      h('p', { class: 'small' }, 'In Safari tap the Share button → “Add to Home Screen”. Always open the app from the home-screen icon — that keeps progress safe and makes it work offline.')),
    h('div', { class: 'card' }, h('h3', {}, 'Backup'),
      h('p', { class: 'muted small' }, 'Progress lives only on this phone. Make a backup before changing phones.'),
      h('div', { class: 'row gap' },
        h('button', { class: 'btn', onclick: () => shareText(store.exportData()) }, 'Export backup'),
        h('button', { class: 'btn', onclick: () => { const j = prompt('Paste a backup here:'); if (!j) return; try { store.importData(j); toast('Backup restored'); render(); } catch (e) { alert(e.message); } } }, 'Restore'))),
    h('div', { class: 'card' }, h('h3', {}, 'Danger zone'),
      h('button', { class: 'btn bad', onclick: () => { if (confirm('Delete ALL progress on this phone?') && confirm('Really? This cannot be undone.')) { store.reset(); toast('Progress reset'); location.hash = '#/'; render(); } } }, 'Reset all progress')),
    h('p', { class: 'muted small center' }, 'Scholarship Prep · prototype v0.1'));
}

render();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
