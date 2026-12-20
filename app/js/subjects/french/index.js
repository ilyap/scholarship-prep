import { h, page, progressBar, pct, speakBtn, speak, accentBar, shuffle, toast } from '../../ui.js';
import * as store from '../../store.js';
import { typedTask, introTask, gapTask, mcTask, translateTask, bankTask } from '../../tasks.js';
import { THEMES, VOCAB, frenchAnswersFor } from './vocab.js';
import { VERBS, TENSES, tenseById, conjugate, PRONOUNS, tenseHint, pastParticiple, etreAgreement, ETRE, verbByInf } from './verbs.js';
import { GAP_SETS, ALL_GAPS } from './gapfill.js';
import { TR_SETS, ALL_TR } from './translation.js';
import { PASSAGES, BANKS } from './reading.js';
import { PROMPTS, CHECKS, PHRASES, analyse } from './writing.js';

const themeById = Object.fromEntries(THEMES.map((t) => [t.id, t]));

// ---------------------------------------------------------------- task builders

function vocabTask(item) {
  const b = store.box(item.id);
  const dir = b < 2 ? 'fe' : Math.random() < 0.6 ? 'ef' : 'fe';
  const reveal = h('div', { class: 'reveal' }, h('b', { lang: 'fr' }, item.fr), item.note ? ` (${item.note})` : '', ' = ', item.en.join('; '), ' ', speakBtn(item.fr));
  const label = `${item.fr} = ${item.en[0]}`;
  if (dir === 'fe') {
    return typedTask({
      id: item.id, meta: { k: 'vocab', d: dir }, label, lang: 'en', accepted: item.en, reveal,
      prompt: h('div', { class: 'prompt' }, h('div', { class: 'tag' }, '🇫🇷 → 🇬🇧  What does it mean?'),
        h('div', { class: 'fr-big', lang: 'fr' }, item.fr, ' ', speakBtn(item.fr)),
        item.note && h('div', { class: 'muted small' }, item.note)),
    });
  }
  return typedTask({
    id: item.id, meta: { k: 'vocab', d: dir }, label, lang: 'fr', accepted: frenchAnswersFor(item), articleLenient: true,
    speakAfter: item.fr, reveal,
    prompt: h('div', { class: 'prompt' }, h('div', { class: 'tag' }, '🇬🇧 → 🇫🇷  Say it in French'),
      h('div', { class: 'en-big' }, item.en.join(' · ')),
      /^(le|la|les|l')\b/.test(item.fr) && h('div', { class: 'muted small' }, 'Include the article (le / la / l’ / les)')),
  });
}

/** Reviews first, then new words in chunks of 3: intro, intro, intro, quiz, quiz, quiz. */
function vocabTasks(due, fresh) {
  const tasks = shuffle(due).map(vocabTask);
  for (let k = 0; k < fresh.length; k += 3) {
    const chunk = fresh.slice(k, k + 3);
    chunk.forEach((it) => tasks.push(introTask({ ...it, themeTitle: themeById[it.theme].title })));
    shuffle(chunk).forEach((it) => tasks.push(vocabTask(it)));
  }
  return tasks;
}

function verbTask(v, tense, p = null) {
  const forms = conjugate(v, tense);
  if (p == null) { const valid = forms.map((f, i) => (f ? i : -1)).filter((i) => i >= 0); p = valid[Math.floor(Math.random() * valid.length)]; }
  // Pick a concrete pronoun to show, so agreement can be tested (elle est partie).
  const shown = { 2: ['il', 'elle', 'on'], 5: ['ils', 'elles'] }[p];
  let pron = shown ? shown[Math.floor(Math.random() * shown.length)] : PRONOUNS[p];
  if (v.impersonal) pron = 'il';
  let accepted = forms[p];
  if (tense === 'pc' && v.aux === 'être') accepted = etreAgreement(pastParticiple(v), pron).map((x) => `${ETRE[p]} ${x}`);
  const t = tenseById[tense];
  const table = conjugate(v, tense);
  return typedTask({
    id: `fr:vb:${v.inf}:${tense}`, meta: { k: 'verb', tense, v: v.inf }, label: `${pron} · ${v.inf} · ${t.label}`,
    lang: 'fr', accepted, stripPronoun: true, placeholder: 'verb form…',
    prompt: h('div', { class: 'prompt verb-prompt' },
      h('div', { class: `tense-tag t-${tense}` }, t.label),
      h('div', { class: 'verb-line' }, h('span', { class: 'pron' }, pron), ' ', h('span', { class: 'inf' }, `(${v.inf})`)),
      h('div', { class: 'muted small' }, `${v.en} · ${t.en}`)),
    explain: () => `${tenseHint(v, tense)}<table class="mini">${table.map((f, i) => (f ? `<tr><td>${PRONOUNS[i]}</td><td>${f[0]}</td></tr>` : '')).join('')}</table>`,
  });
}

function gapTaskFor(it) {
  const set = GAP_SETS.find((s) => s.id === it.set);
  return gapTask({
    id: it.id, meta: { k: 'gap', set: it.set }, label: `${set.title}: ${it.en}`, text: it.t, en: it.en, tip: it.tip,
    header: h('div', { class: `tense-tag t-${it.set}` }, set.title),
  });
}

function trTaskFor(it) {
  return translateTask({ id: it.id, meta: { k: 'tr', set: it.set }, label: it.en, source: it.en, patterns: it.fr, tip: it.tip });
}

// Pick items for a session: due first (oldest), then new ones, then weakest.
function pickItems(items, n, { newLimit = n } = {}) {
  const due = items.filter((i) => store.isDue(i.id)).sort((a, b) => store.item(a.id).due.localeCompare(store.item(b.id).due));
  const fresh = items.filter((i) => store.isNew(i.id)).slice(0, newLimit);
  const rest = shuffle(items.filter((i) => !store.isNew(i.id) && !store.isDue(i.id))).sort((a, b) => store.box(a.id) - store.box(b.id));
  return [...due, ...fresh, ...rest].slice(0, n);
}

// ---------------------------------------------------------------- daily mix

function tenseAccuracy(tense) { return store.accuracy((x) => x.k === 'verb' && x.tense === tense, 40); }

function pickVerbQuestions(n, tenses = TENSES.map((t) => t.id), group = 'all') {
  const verbs = VERBS.filter((v) => group === 'all' || (group === 'irregular' ? v.irregular : !v.irregular));
  const pairs = [];
  for (const v of verbs) for (const t of tenses) pairs.push({ v, t, id: `fr:vb:${v.inf}:${t}` });
  const due = shuffle(pairs.filter((p) => store.isDue(p.id)));
  // New pairs in priority order (VERBS is sorted by importance), spread across tenses.
  const fresh = [];
  for (const v of verbs) for (const t of shuffle(tenses)) { const id = `fr:vb:${v.inf}:${t}`; if (store.isNew(id)) fresh.push({ v, t, id }); }
  // Weakest tenses get extra practice.
  const weight = (t) => { const a = tenseAccuracy(t); return a ? 1.2 - a.pct : 1; };
  const practice = shuffle(pairs).sort((a, b) => weight(b.t) - weight(a.t) + (Math.random() - 0.5) * 0.4);
  const out = []; const seen = new Set();
  for (const p of [...due.slice(0, Math.ceil(n / 2)), ...fresh.slice(0, Math.ceil(n / 3)), ...due, ...practice]) {
    if (out.length >= n) break;
    if (!seen.has(p.id)) { seen.add(p.id); out.push(p); }
  }
  return shuffle(out).map((p) => verbTask(p.v, p.t));
}

function newWordsAllowed() {
  return Math.max(0, store.settings().newPerDay - store.newToday('fr:v:'));
}

function nextNewWords(n) {
  // Round-robin across themes in order, so each day mixes topics.
  const queues = THEMES.map((t) => t.items.filter((i) => store.isNew(i.id)));
  const out = [];
  while (out.length < n && queues.some((q) => q.length)) for (const q of queues) if (q.length && out.length < n) out.push(q.shift());
  return out;
}

function roundRobinNew(sets, getItems, n) {
  const queues = sets.map((s) => getItems(s).filter((i) => store.isNew(i.id)));
  const out = [];
  while (out.length < n && queues.some((q) => q.length)) for (const q of queues) if (q.length && out.length < n) out.push(q.shift());
  return out;
}

function dailyTasks() {
  const dueWords = VOCAB.filter((i) => store.isDue(i.id)).sort((a, b) => store.item(a.id).due.localeCompare(store.item(b.id).due)).slice(0, 8);
  const freshWords = nextNewWords(Math.min(newWordsAllowed(), 3 + Math.max(0, 5 - dueWords.length)));
  const gapsDue = ALL_GAPS.filter((i) => store.isDue(i.id)).slice(0, 3);
  const gaps = [...gapsDue, ...roundRobinNew(GAP_SETS, (s) => s.items, 3 - gapsDue.length)];
  const trDue = ALL_TR.filter((i) => store.isDue(i.id)).slice(0, 2);
  const trs = [...trDue, ...roundRobinNew(TR_SETS, (s) => s.items, 2 - trDue.length)];
  return [
    ...vocabTasks(dueWords, freshWords),
    ...pickVerbQuestions(6),
    ...shuffle(gaps).map(gapTaskFor),
    ...trs.map(trTaskFor),
  ];
}

// ---------------------------------------------------------------- screens

function frenchHome(ctx) {
  const learned = VOCAB.filter((i) => store.box(i.id) >= 3).length;
  const dueWords = VOCAB.filter((i) => store.isDue(i.id)).length;
  const weakest = TENSES.map((t) => ({ t, a: tenseAccuracy(t.id) })).filter((x) => x.a && x.a.n >= 5).sort((a, b) => a.a.pct - b.a.pct)[0];
  const card = (href, icon, title, desc, extra) => h('a', { class: 'card mode', href },
    h('div', { class: 'mode-icon' }, icon), h('div', { class: 'mode-body' }, h('div', { class: 'mode-title' }, title), h('div', { class: 'muted small' }, desc), extra), h('span', { class: 'chev' }, '›'));
  return page({ title: '🇫🇷 French', back: '#/' },
    h('button', { class: 'btn primary big', onclick: () => ctx.session({ title: 'Daily mix', tasks: dailyTasks() }) }, '▶  Daily mix  (~10 min)'),
    card('#/french/vocab', '📚', 'Vocabulary', `${learned} / ${VOCAB.length} words learned · ${dueWords} due`, progressBar(learned / VOCAB.length, 'thin')),
    card('#/french/verbs', '🔁', 'Verbs & tenses', weakest ? `Weakest: ${weakest.t.label} (${pct(weakest.a.pct)})` : `${VERBS.length} verbs · 5 tenses`),
    card('#/french/grammar', '✏️', 'Grammar gap-fills', 'Put the verb in the right tense'),
    card('#/french/translate', '🔤', 'Translation into French', 'Sentences like “Traduisez en français”'),
    card('#/french/reading', '📰', 'Reading comprehension', 'News & history articles with questions'),
    card('#/french/writing', '📝', 'Writing', 'Short essays with a structure checklist'),
    h('div', { class: 'card info' }, h('b', {}, 'Exam focus. '),
      'Scholarship French rewards accurate verbs in every tense, confident translation into French, careful reading of real-world texts, and writing that uses complex structures (si-clauses, après avoir, en + -ant, dont…).'));
}

function vocabScreen(ctx) {
  const due = VOCAB.filter((i) => store.isDue(i.id));
  const allowed = newWordsAllowed();
  return page({ title: 'Vocabulary', back: '#/french' },
    h('div', { class: 'row gap' },
      h('button', { class: 'btn primary', disabled: !due.length, onclick: () => ctx.session({ title: 'Vocabulary review', tasks: vocabTasks(due.slice(0, 25), []) }) }, `Review due (${due.length})`),
      h('button', { class: 'btn', disabled: !allowed, onclick: () => ctx.session({ title: 'New words', tasks: vocabTasks([], nextNewWords(Math.min(allowed, 9))) }) }, allowed ? `Learn new (${Math.min(allowed, 9)})` : 'New: done today ✓')),
    h('p', { class: 'muted small' }, 'Words come back after 1, 3, 7, 14 and 30 days. A word counts as learned once you have got it right 3 times in a row.'),
    THEMES.map((t) => {
      const learned = t.items.filter((i) => store.box(i.id) >= 3).length;
      const d = t.items.filter((i) => store.isDue(i.id)).length;
      return h('a', { class: 'card mode', href: `#/french/vocab/${t.id}` },
        h('div', { class: 'mode-icon' }, t.icon),
        h('div', { class: 'mode-body' }, h('div', { class: 'mode-title' }, t.title),
          h('div', { class: 'muted small' }, `${learned}/${t.items.length} learned${d ? ` · ${d} due` : ''}`),
          progressBar(learned / t.items.length, 'thin')),
        h('span', { class: 'chev' }, '›'));
    }));
}

function themeScreen(ctx, id) {
  const t = themeById[id];
  if (!t) return vocabScreen(ctx);
  const start = () => {
    const due = t.items.filter((i) => store.isDue(i.id));
    const fresh = t.items.filter((i) => store.isNew(i.id)).slice(0, Math.max(3, Math.min(9, newWordsAllowed())));
    const practice = due.length + fresh.length ? [] : pickItems(t.items, 10);
    ctx.session({ title: t.title, tasks: vocabTasks([...due, ...practice], fresh) });
  };
  const dots = (b) => h('span', { class: 'dots' }, [0, 1, 2, 3, 4].map((k) => h('i', { class: k < b ? 'on' : '' })));
  return page({ title: `${t.icon} ${t.title}`, back: '#/french/vocab' },
    h('button', { class: 'btn primary big', onclick: start }, 'Practise this topic'),
    h('div', { class: 'card list' }, t.items.map((it) => h('div', { class: 'word-row' },
      h('div', { class: 'word-fr', lang: 'fr' }, it.fr, it.note && h('span', { class: 'muted small' }, ` (${it.note})`)),
      h('div', { class: 'word-en muted' }, it.en.join('; ')),
      h('div', { class: 'word-meta' }, store.isNew(it.id) ? h('span', { class: 'muted small' }, 'new') : dots(store.box(it.id)), speakBtn(it.fr))))));
}

function verbsScreen(ctx) {
  const s = store.settings();
  let tenses = new Set(s.verbTenses), group = s.verbGroup;
  const chips = h('div', { class: 'chips' });
  const renderChips = () => chips.replaceChildren(...TENSES.map((t) => h('button', {
    class: 'chip-toggle t-' + t.id + (tenses.has(t.id) ? ' on' : ''),
    onclick: () => { if (tenses.has(t.id)) { if (tenses.size > 1) tenses.delete(t.id); } else tenses.add(t.id); store.setSetting('verbTenses', [...tenses]); renderChips(); },
  }, t.label)));
  renderChips();
  const seg = h('div', { class: 'segmented' });
  const renderSeg = () => seg.replaceChildren(...[['all', 'All verbs'], ['irregular', 'Irregular'], ['regular', 'Regular']].map(([k, l]) => h('button', {
    class: group === k ? 'on' : '', onclick: () => { group = k; store.setSetting('verbGroup', k); renderSeg(); },
  }, l)));
  renderSeg();
  return page({ title: 'Verbs & tenses', back: '#/french' },
    h('div', { class: 'card' }, h('h3', {}, 'Tenses'), chips, h('h3', {}, 'Verbs'), seg,
      h('button', { class: 'btn primary big', onclick: () => ctx.session({ title: 'Verb drill', tasks: pickVerbQuestions(15, [...tenses], group) }) }, 'Start drill (15)')),
    h('div', { class: 'card' }, h('h3', {}, 'Accuracy (last 40 answers per tense)'),
      h('table', { class: 'stats' }, TENSES.map((t) => { const a = tenseAccuracy(t.id); return h('tr', {}, h('td', {}, h('span', { class: `tense-dot t-${t.id}` }), t.label), h('td', { class: 'num' }, a ? `${pct(a.pct)}` : '–'), h('td', { class: 'num muted small' }, a ? `${a.n} ans.` : '')); }))),
    h('h2', {}, 'Verb tables'),
    h('div', { class: 'card list' }, VERBS.map((v) => h('a', { class: 'word-row link', href: `#/french/verb/${encodeURIComponent(v.inf)}` },
      h('div', { class: 'word-fr' }, v.inf, v.irregular && h('span', { class: 'badge' }, 'irr.')), h('div', { class: 'word-en muted' }, v.en), h('span', { class: 'chev' }, '›')))));
}

function verbTableScreen(ctx, inf) {
  const v = verbByInf[inf];
  if (!v) return verbsScreen(ctx);
  return page({ title: v.inf, back: '#/french/verbs' },
    h('p', { class: 'muted center' }, v.en, v.aux === 'être' ? ' · takes être in the passé composé' : ''),
    TENSES.map((t) => {
      const forms = conjugate(v, t.id);
      const rows = forms.map((f, i) => f && [PRONOUNS[i], f[0]]).filter(Boolean);
      return h('div', { class: 'card' },
        h('div', { class: 'row between' }, h('h3', {}, h('span', { class: `tense-dot t-${t.id}` }), t.label), speakBtn(rows.map(([p, f]) => `${p.split('/')[0]} ${f}`).join(', ').replace(/je ([aeéèêiouh])/g, "j'$1"))),
        h('div', { class: 'muted small', html: tenseHint(v, t.id) }),
        h('table', { class: 'conj' }, rows.map(([p, f]) => h('tr', {}, h('td', { class: 'muted' }, p), h('td', { lang: 'fr' }, f)))));
    }),
    h('button', { class: 'btn primary big', onclick: () => ctx.session({ title: `Drill: ${v.inf}`, tasks: shuffle(TENSES.flatMap((t) => [verbTask(v, t.id), verbTask(v, t.id)])) }) }, `Drill ${v.inf} (10)`));
}

function grammarScreen(ctx) {
  return page({ title: 'Grammar gap-fills', back: '#/french' },
    h('p', { class: 'muted small' }, 'Put the verb in brackets into the right form — just like the holiday pack. Open “Rule” for a reminder first.'),
    GAP_SETS.map((s) => {
      const a = store.accuracy((x) => x.k === 'gap' && x.set === s.id, 30);
      const done = s.items.filter((i) => store.box(i.id) >= 2).length;
      return h('div', { class: 'card' },
        h('div', { class: 'row between' }, h('div', { class: 'mode-title' }, s.icon, ' ', s.title), h('span', { class: 'muted small' }, a ? pct(a.pct) : `${s.items.length} sentences`)),
        progressBar(done / s.items.length, 'thin'),
        h('details', {}, h('summary', {}, 'Rule'), h('div', { class: 'rule', html: s.rule })),
        h('button', { class: 'btn', onclick: () => ctx.session({ title: s.title, tasks: pickItems(s.items, 8).map(gapTaskFor) }) }, 'Practise (8)'));
    }));
}

function translateScreen(ctx) {
  return page({ title: 'Translation', back: '#/french' },
    h('p', { class: 'muted small' }, 'Type your French. Exact matches are marked automatically; otherwise compare with the model answer and mark yourself honestly.'),
    TR_SETS.map((s) => {
      const done = s.items.filter((i) => store.box(i.id) >= 2).length;
      return h('div', { class: 'card' },
        h('div', { class: 'row between' }, h('div', { class: 'mode-title' }, s.icon, ' ', s.title), h('span', { class: 'muted small' }, `${done}/${s.items.length}`)),
        progressBar(done / s.items.length, 'thin'),
        h('button', { class: 'btn', onclick: () => ctx.session({ title: s.title, tasks: pickItems(s.items, 5).map(trTaskFor) }) }, 'Practise (5)'));
    }));
}

function passageEl(p, open = true) {
  return h('details', { class: 'passage', open },
    h('summary', {}, '📄 ', p.title),
    h('div', { class: 'passage-text', lang: 'fr' }, p.text.split('\n\n').map((para) => h('p', {}, para))),
    h('details', { class: 'glossary' }, h('summary', {}, 'Vocabulaire'), h('ul', {}, p.glossary.map((g) => h('li', {}, g)))));
}

function readingTasks(p) {
  const header = () => passageEl(p, true);
  return p.questions.map((q, i) => {
    const n = `Q${i + 1}`;
    if (q.type === 'tf') {
      return mcTask({ id: q.id, meta: { k: 'read', p: p.id }, label: `${n}. ${q.q}`, header: header(),
        prompt: h('div', { class: 'prompt' }, h('div', { class: 'tag' }, `${n} · Vrai ou faux ?`), h('div', { class: 'q', lang: 'fr' }, q.q)),
        options: ['Vrai', 'Faux'], answer: q.a ? 0 : 1 });
    }
    if (q.type === 'mc') {
      const opts = shuffle(q.options);
      return mcTask({ id: q.id, meta: { k: 'read', p: p.id }, label: `${n}. ${q.q}`, header: header(),
        prompt: h('div', { class: 'prompt' }, h('div', { class: 'tag' }, `${n} · Choisissez`), h('div', { class: 'q', lang: 'fr' }, q.q)),
        options: opts, answer: opts.indexOf(q.options[0]) });
    }
    if (q.type === 'find') {
      return typedTask({ id: q.id, meta: { k: 'read', p: p.id }, label: `${n}. ${q.q}`, lang: 'fr', accepted: q.a, requeue: false,
        prompt: h('div', {}, header(), h('div', { class: 'prompt' }, h('div', { class: 'tag' }, `${n} · Find in the text`), h('div', { class: 'q' }, q.q))) });
    }
    return translateTask({ id: q.id, meta: { k: 'read', p: p.id, tr: 1 }, label: `${n}. Translation`, header: header(),
      source: q.q, model: q.a, toLang: 'en' });
  });
}

function readingScreen(ctx) {
  return page({ title: 'Reading', back: '#/french' },
    h('h2', {}, 'Articles'),
    PASSAGES.map((p) => {
      const answered = p.questions.filter((q) => !store.isNew(q.id)).length;
      const a = store.accuracy((x) => x.k === 'read' && x.p === p.id, p.questions.length);
      return h('div', { class: 'card' },
        h('div', { class: 'row between' }, h('div', { class: 'mode-title' }, p.icon, ' ', p.title), h('span', { class: 'muted small' }, answered ? pct(a?.pct) : 'new')),
        h('div', { class: 'muted small' }, p.topic, ` · ${p.questions.length} questions`),
        h('button', { class: 'btn', onclick: () => ctx.session({ title: p.title, tasks: readingTasks(p) }) }, answered ? 'Try again' : 'Start'));
    }),
    h('h2', {}, 'Word-bank gap fills'),
    BANKS.map((b) => h('div', { class: 'card' },
      h('div', { class: 'row between' }, h('div', { class: 'mode-title' }, b.icon, ' ', b.title), h('span', { class: 'muted small' }, store.isNew(b.id_) ? 'new' : `best box ${store.box(b.id_)}`)),
      h('button', { class: 'btn', onclick: () => ctx.session({ title: b.title, tasks: [bankTask({ id: b.id_, meta: { k: 'bank' }, label: b.title, text: b.text, distractors: b.distractors })] }) }, 'Start'))));
}

function writingScreen() {
  return page({ title: 'Writing', back: '#/french' },
    h('p', { class: 'muted small' }, 'Aim for accuracy first, then show off structures. The checklist spots features examiners reward — it can’t check your spelling or grammar, so read your work back carefully.'),
    PROMPTS.map((p) => {
      const w = store.writing(p.id);
      const count = w?.text ? analyse(w.text).count : 0;
      return h('a', { class: 'card mode', href: `#/french/writing/${p.id}` },
        h('div', { class: 'mode-icon' }, w?.submitted ? '✅' : w?.text ? '✍️' : '📝'),
        h('div', { class: 'mode-body' }, h('div', { class: 'mode-title' }, p.title), h('div', { class: 'muted small' }, w?.text ? `${count} words${w.submitted ? ' · submitted' : ' · draft'}` : `${p.min}–${p.max} words · ${p.en}`)),
        h('span', { class: 'chev' }, '›'));
    }));
}

function writingEditor(ctx, id) {
  const p = PROMPTS.find((x) => x.id === id);
  if (!p) return writingScreen();
  const saved = store.writing(id) || {};
  const ta = h('textarea', { class: 'essay', lang: 'fr', autocorrect: 'off', autocapitalize: 'sentences', spellcheck: 'false', placeholder: 'Écris ici…' });
  ta.value = saved.text || '';
  const counter = h('div', { class: 'counter' });
  const list = h('ul', { class: 'checklist' });
  let timer = null;
  function update() {
    const { hits, count } = analyse(ta.value);
    counter.textContent = `${count} words (target ${p.min}–${p.max}) · ${hits.size} structures`;
    counter.className = 'counter ' + (count >= p.min ? 'good' : '');
    list.replaceChildren(...[...CHECKS].sort((a, b) => (p.focus.includes(b.id) ? 1 : 0) - (p.focus.includes(a.id) ? 1 : 0)).map((c) => h('li', { class: (hits.has(c.id) ? 'hit' : '') + (p.focus.includes(c.id) ? ' focus' : '') },
      h('span', { class: 'tick' }, hits.has(c.id) ? '✓' : '○'), h('span', {}, c.label, p.focus.includes(c.id) && h('span', { class: 'badge' }, 'key')), h('div', { class: 'muted small' }, 'e.g. ', c.ex))));
    clearTimeout(timer);
    timer = setTimeout(() => store.saveWriting(id, { text: ta.value }), 400);
  }
  ta.addEventListener('input', update);
  update();
  const submit = () => {
    const { hits, count } = analyse(ta.value);
    if (count < Math.round(p.min * 0.6)) { toast(`Write at least ${Math.round(p.min * 0.6)} words first`); return; }
    store.saveWriting(id, { text: ta.value, submitted: Date.now(), count, hits: [...hits] });
    store.record(`fr:w:${id}`, 'correct', { k: 'writing', words: count, score: hits.size });
    const bonus = Math.min(80, Math.round(count / 5) + hits.size * 4);
    store.bonusXp(bonus);
    toast(`Saved! +${bonus + 10} XP · ${hits.size} structures`);
    ctx.go('#/french/writing');
  };
  return page({ title: p.title, back: '#/french/writing' },
    h('div', { class: 'card' }, h('div', { lang: 'fr', class: 'q' }, p.prompt), h('div', { class: 'muted small' }, p.en)),
    ta, accentBar(), counter,
    h('button', { class: 'btn primary big', onclick: submit }, saved.submitted ? 'Re-submit' : 'Submit'),
    h('div', { class: 'card' }, h('h3', {}, 'Structure checklist'), list),
    h('div', { class: 'card' }, h('h3', {}, 'Phrase bank'),
      PHRASES.map(([title, items]) => h('details', {}, h('summary', {}, title), h('ul', { class: 'phrases' }, items.map((x) => h('li', { lang: 'fr' }, x, ' ', speakBtn(x))))))));
}

// ---------------------------------------------------------------- stats for progress page / parent report

function stats() {
  const learned = VOCAB.filter((i) => store.box(i.id) >= 3).length;
  const seen = VOCAB.filter((i) => !store.isNew(i.id)).length;
  const due = VOCAB.filter((i) => store.isDue(i.id)).length;
  const tenses = TENSES.map((t) => ({ label: t.label, a: tenseAccuracy(t.id) }));
  const gap = store.accuracy((x) => x.k === 'gap', 60);
  const tr = store.accuracy((x) => x.k === 'tr', 40);
  const read = store.accuracy((x) => x.k === 'read', 60);
  const overrides = store.logs((x) => x.o && x.id.startsWith('fr:') && x.t > Date.now() - 7 * 864e5).length;
  const writings = Object.values(store.allWriting()).filter((w) => w.submitted).length;
  const weakWords = VOCAB.map((i) => ({ i, it: store.item(i.id) })).filter((x) => x.it && x.it.bad >= 2).sort((a, b) => b.it.bad - a.it.bad).slice(0, 8).map((x) => x.i.fr);
  return {
    rows: [
      { label: 'Words learned', value: `${learned} / ${VOCAB.length}`, sub: `${seen} seen · ${due} due`, pct: learned / VOCAB.length },
      ...tenses.map((t) => ({ label: `Verbs: ${t.label}`, value: t.a ? pct(t.a.pct) : '–', sub: t.a ? `${t.a.n} answers` : 'not practised yet', pct: t.a?.pct })),
      { label: 'Grammar gap-fills', value: gap ? pct(gap.pct) : '–', pct: gap?.pct },
      { label: 'Translation', value: tr ? pct(tr.pct) : '–', pct: tr?.pct },
      { label: 'Reading', value: read ? pct(read.pct) : '–', pct: read?.pct },
      { label: 'Essays submitted', value: String(writings) },
    ],
    report: [
      `Vocabulary: ${learned}/${VOCAB.length} learned, ${seen} seen, ${due} due`,
      `Verbs: ${tenses.map((t) => `${t.label} ${t.a ? pct(t.a.pct) : '–'}`).join(' · ')}`,
      `Gap-fills ${gap ? pct(gap.pct) : '–'} · Translation ${tr ? pct(tr.pct) : '–'} · Reading ${read ? pct(read.pct) : '–'} · Essays ${writings}`,
      weakWords.length ? `Tricky words: ${weakWords.join(', ')}` : null,
      overrides ? `“I was right” used ${overrides}× this week` : null,
    ].filter(Boolean),
  };
}

// ---------------------------------------------------------------- export

export default {
  id: 'french', name: 'French', icon: '🇫🇷',
  subtitle: () => `${VOCAB.filter((i) => store.box(i.id) >= 3).length} words learned`,
  startDaily: (ctx) => ctx.session({ title: 'Daily French mix', tasks: dailyTasks() }),
  stats,
  route(parts, ctx) {
    const [a, b] = parts;
    switch (a) {
      case 'vocab': return b ? themeScreen(ctx, b) : vocabScreen(ctx);
      case 'verbs': return verbsScreen(ctx);
      case 'verb': return verbTableScreen(ctx, b);
      case 'grammar': return grammarScreen(ctx);
      case 'translate': return translateScreen(ctx);
      case 'reading': return readingScreen(ctx);
      case 'writing': return b ? writingEditor(ctx, b) : writingScreen();
      default: return frenchHome(ctx);
    }
  },
};
