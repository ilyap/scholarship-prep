import { h, progressBar } from './ui.js';
import * as store from './store.js';

/** Runs a list of tasks full-screen, records results, re-asks missed items once, then shows a summary. */
export function runSession(root, { title, tasks, onExit }) {
  window.scrollTo(0, 0);
  if (!tasks.length) {
    root.replaceChildren(h('div', { class: 'page' }, h('main', {},
      h('div', { class: 'card center' }, h('div', { class: 'big-emoji' }, '🎉'), h('h2', {}, 'All caught up!'),
        h('p', { class: 'muted' }, 'Nothing is due here right now. Try another activity, or come back tomorrow.'),
        h('button', { class: 'btn primary', onclick: onExit }, 'Back')))));
    return;
  }
  const queue = [...tasks];
  const results = [];
  const requeued = new Set();
  const start = Date.now();
  let i = 0, xp = 0, finished = false;

  const fill = h('div', { class: 'bar-fill' });
  const xpEl = h('span', { class: 'xp-chip' }, '0 XP');
  const body = h('div', { class: 'session-body' });
  root.replaceChildren(h('div', { class: 'session' },
    h('div', { class: 'session-head' },
      h('button', { class: 'icon-btn', 'aria-label': 'Stop', onclick: quit }, '✕'),
      h('div', { class: 'bar' }, fill), xpEl),
    h('div', { class: 'session-title' }, title),
    body));
  step();

  function step() {
    if (finished) return;
    fill.style.width = `${Math.round((i / queue.length) * 100)}%`;
    if (i >= queue.length) return finish();
    const t = queue[i];
    body.replaceChildren();
    t.render(body, (result, extra = {}) => {
      if (finished) return;
      if (result) {
        const meta = { ...t.meta };
        if (extra.override) meta.o = 1;
        if (extra.self) meta.s = 1;
        xp += store.record(t.id, result, meta);
        xpEl.textContent = `${xp} XP`;
        results.push({ t, result, extra, retry: requeued.has(t.id) });
        if (result === 'wrong' && t.requeue !== false && !requeued.has(t.id)) {
          requeued.add(t.id);
          queue.splice(Math.min(i + 4, queue.length), 0, t);
        }
      }
      i++;
      window.scrollTo(0, 0);
      step();
    });
  }

  function quit() {
    if (results.length && !confirm('Stop now? Everything you answered is saved.')) return;
    finished = true;
    store.addTime(Date.now() - start);
    onExit();
  }

  function finish() {
    finished = true;
    store.addTime(Date.now() - start);
    const firstTry = results.filter((r) => !r.retry);
    const right = firstTry.filter((r) => r.result === 'correct').length;
    const pctRight = firstTry.length ? right / firstTry.length : 1;
    const mistakes = firstTry.filter((r) => r.result !== 'correct' && r.extra.expected);
    const d = store.day(); const goal = store.settings().dailyGoal;
    const emoji = pctRight >= 0.9 ? '🏆' : pctRight >= 0.7 ? '🎉' : pctRight >= 0.5 ? '💪' : '🌱';
    root.replaceChildren(h('div', { class: 'page' }, h('main', {},
      h('div', { class: 'card center' },
        h('div', { class: 'big-emoji' }, emoji),
        h('h2', {}, 'Session complete!'),
        h('div', { class: 'summary-row' },
          h('div', {}, h('div', { class: 'stat-num' }, `${right}/${firstTry.length}`), h('div', { class: 'stat-label' }, 'right first time')),
          h('div', {}, h('div', { class: 'stat-num' }, `+${xp}`), h('div', { class: 'stat-label' }, 'XP')),
          h('div', {}, h('div', { class: 'stat-num' }, `🔥${store.streak()}`), h('div', { class: 'stat-label' }, 'day streak'))),
        h('div', { class: 'muted small' }, `Today: ${d.xp} / ${goal} XP`),
        progressBar(d.xp / goal)),
      mistakes.length > 0 && h('div', { class: 'card' },
        h('h3', {}, 'Worth another look'),
        h('ul', { class: 'mistakes' }, mistakes.map((m) => h('li', {},
          m.t.label && h('div', { class: 'muted small' }, m.t.label),
          m.extra.given && h('div', { class: 'given' }, m.extra.given),
          h('div', { class: 'expected' }, '→ ', m.extra.expected))))),
      h('button', { class: 'btn primary big', onclick: onExit }, 'Done'))));
    window.scrollTo(0, 0);
  }
}
