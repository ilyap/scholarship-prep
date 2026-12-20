export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function page({ title, back, right }, ...children) {
  return h('div', { class: 'page' },
    h('header', { class: 'topbar' },
      back ? h('a', { href: back, class: 'icon-btn', 'aria-label': 'Back' }, '‹') : h('span', { class: 'icon-btn ghost' }),
      h('h1', {}, title),
      right || h('span', { class: 'icon-btn ghost' })),
    h('main', {}, ...children));
}

export function progressBar(pct, cls = '') {
  return h('div', { class: 'pbar ' + cls }, h('div', { class: 'pbar-fill', style: { width: `${Math.round(Math.max(0, Math.min(1, pct)) * 100)}%` } }));
}

export function pct(x) { return x == null ? '–' : `${Math.round(x * 100)}%`; }

export function toast(msg) {
  const t = h('div', { class: 'toast' }, msg);
  document.body.append(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
}

// ---- Accent bar: inserts characters at the cursor without dismissing the iOS keyboard.
export const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'ï', 'û', 'ù', 'ë', 'œ'];
let lastField = null;
document.addEventListener('focusin', (e) => { if (e.target.matches?.('input[type=text], textarea')) lastField = e.target; });

export function accentBar() {
  return h('div', { class: 'accents' }, ACCENTS.map((ch) => h('button', {
    type: 'button', class: 'acc', tabindex: '-1',
    onpointerdown: (e) => { e.preventDefault(); insertAtCursor(ch); },
  }, ch)));
}
function insertAtCursor(ch) {
  const a = document.activeElement;
  const f = a && a.matches?.('input[type=text], textarea') ? a : lastField;
  if (!f || f.readOnly) return;
  const s = f.selectionStart ?? f.value.length, e = f.selectionEnd ?? s;
  f.value = f.value.slice(0, s) + ch + f.value.slice(e);
  f.selectionStart = f.selectionEnd = s + ch.length;
  f.focus();
  f.dispatchEvent(new Event('input', { bubbles: true }));
}

// ---- Speech (uses the iPhone's built-in French voice).
let frVoice = null;
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices() || [];
  frVoice = vs.find((v) => v.lang === 'fr-FR' && /Thomas|Amélie|Audrey|Aurélie|Marie/i.test(v.name))
    || vs.find((v) => v.lang === 'fr-FR') || vs.find((v) => v.lang?.startsWith('fr')) || null;
}
if ('speechSynthesis' in window) { pickVoice(); window.speechSynthesis.onvoiceschanged = pickVoice; }

export function speak(text, lang = 'fr-FR') {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g, ''));
    u.lang = lang; if (frVoice && lang.startsWith('fr')) u.voice = frVoice;
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch (e) { /* ignore */ }
}
export function speakBtn(text) {
  return h('button', { type: 'button', class: 'speak', 'aria-label': 'Listen', onclick: (e) => { e.preventDefault(); speak(text); } }, '🔊');
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
