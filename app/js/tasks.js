// Reusable practice task types. Each task: { id, meta, label, requeue?, render(el, done) }.
// done(result, extra) where result ∈ 'correct' | 'accent' | 'wrong' | null (null = not graded).

import { h, accentBar, speak, speakBtn, shuffle } from './ui.js';
import { compare, expand, displayPattern, wordDiff } from './check.js';

const PRON_RE = /^\s*(j['’]\s*|je\s|tu\s|il\s|elle\s|on\s|nous\s|vous\s|ils\s|elles\s)/i;
const TITLES = { correct: '✓ Correct!', accent: '≈ Almost!', wrong: '✗ Not quite', self: 'Compare with the model' };

function answerInput(lang, placeholder) {
  return h('input', {
    type: 'text', class: 'answer', autocomplete: 'off', autocorrect: lang === 'en' ? 'on' : 'off',
    autocapitalize: 'off', spellcheck: lang === 'en' ? 'true' : 'false', lang, placeholder, enterkeyhint: 'go',
  });
}
function feedback() { return h('div', { class: 'feedback', 'aria-live': 'polite' }); }
function showFeedback(fb, kind, body, title) {
  fb.className = 'feedback show ' + kind;
  fb.replaceChildren(h('div', { class: 'fb-title' }, title || TITLES[kind]), ...body.filter(Boolean));
}
function once(fn) { let called = false; return (...a) => { if (!called) { called = true; fn(...a); } }; }
const tip = (t) => t && h('div', { class: 'tip', html: '💡 ' + t });

/** Single typed answer. */
export function typedTask(o) {
  return {
    id: o.id, meta: o.meta, label: o.label, requeue: o.requeue,
    render(el, done) {
      done = once(done);
      const inp = answerInput(o.lang, o.placeholder || (o.lang === 'fr' ? 'en français…' : 'in English…'));
      const fb = feedback();
      const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Check');
      let state = null;
      const form = h('form', {
        class: 'task', onsubmit: (e) => { e.preventDefault(); if (state) done(state.result, state); else check(); },
      }, o.prompt, inp, o.lang === 'fr' && accentBar(), fb, btn);
      el.append(form);
      inp.focus();

      function check() {
        let given = inp.value;
        if (!given.trim()) { inp.focus(); return; }
        if (o.stripPronoun) given = given.replace(PRON_RE, '');
        let r = compare(given, o.accepted, { english: o.lang === 'en' });
        let note = null;
        if (r.result === 'wrong' && o.articleLenient) {
          const strip = (s) => s.replace(/^(le |la |les |l'|un |une |des )/i, '');
          const r2 = compare(given, o.accepted.map(strip));
          if (r2.result !== 'wrong') {
            r = { result: 'accent', expected: o.accepted.find((a) => strip(a) === r2.expected) || o.accepted[0] };
            note = 'Remember the article (le / la / l’ / les) — the gender matters!';
          }
        }
        if (r.result === 'accent' && !note) note = 'Check the accents and spelling.';
        state = { result: r.result, given: inp.value, expected: r.expected };
        inp.readOnly = true; inp.classList.add(r.result);
        btn.textContent = 'Next →';
        showFeedback(fb, r.result, [
          r.result !== 'correct' && h('div', { class: 'fb-answer' }, 'Answer: ', h('b', {}, r.expected)),
          r.typo && h('div', { class: 'muted small' }, `Accepted (spelling: “${r.expected}”)`),
          note && h('div', { class: 'muted small' }, note),
          o.reveal,
          o.explain && h('div', { class: 'explain', html: typeof o.explain === 'function' ? o.explain() : o.explain }),
          o.after && o.after(),
          r.result !== 'correct' && h('button', {
            type: 'button', class: 'linkbtn',
            onclick: (e) => {
              state.result = 'correct'; state.override = true; fb.className = 'feedback show correct';
              e.currentTarget.replaceWith(h('div', { class: 'muted small' }, 'OK — counted as correct 👍'));
              inp.focus();
            },
          }, 'I was right — count it'),
        ]);
        if (o.speakAfter) speak(o.speakAfter);
      }
    },
  };
}

/** A "new word" card shown before the word is first tested. Not graded. */
export function introTask({ id, fr, note, en, themeTitle }) {
  return {
    id: id + ':intro', intro: true,
    render(el, done) {
      done = once(done);
      const btn = h('button', { class: 'btn primary', onclick: () => done(null) }, 'Got it →');
      el.append(h('div', { class: 'task' },
        h('div', { class: 'tag' }, '✨ New word', themeTitle ? ` · ${themeTitle}` : ''),
        h('div', { class: 'word-card' },
          h('div', { class: 'fr-big' }, fr, ' ', speakBtn(fr)),
          note && h('div', { class: 'muted' }, note === 'm' ? 'masculine' : note === 'f' ? 'feminine' : note),
          h('div', { class: 'en-big' }, en.join(' · '))),
        btn));
      speak(fr);
    },
  };
}

/** Sentence with one or more inline blanks: "Quand j'{étais} (être) petit…". */
export function gapTask({ id, meta, label, text, en, tip: tipText, header }) {
  return {
    id, meta, label,
    render(el, done) {
      done = once(done);
      const parts = text.split(/\{([^}]+)\}/);
      const inputs = [];
      const sentence = h('p', { class: 'gap-sentence', lang: 'fr' }, parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const inp = h('input', {
          type: 'text', class: 'gap', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off',
          spellcheck: 'false', lang: 'fr',
        });
        inp._acc = p.split('|');
        inputs.push(inp);
        return h('span', { class: 'gap-wrap' }, inp);
      }));
      const fb = feedback();
      const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Check');
      let state = null;
      const form = h('form', {
        class: 'task', onsubmit: (e) => { e.preventDefault(); if (state) done(state.result, state); else check(); },
      }, header, h('div', { class: 'tag' }, 'Fill in the gap', inputs.length > 1 ? 's' : ''), sentence, accentBar(), fb, btn);
      inputs.forEach((inp, k) => {
        inp.enterKeyHint = k < inputs.length - 1 ? 'next' : 'go';
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !state && k < inputs.length - 1) { e.preventDefault(); inputs[k + 1].focus(); }
        });
      });
      el.append(form);
      inputs[0].focus();

      function check() {
        if (inputs.every((i) => !i.value.trim())) { inputs[0].focus(); return; }
        const rank = { correct: 0, accent: 1, wrong: 2 };
        let worst = 'correct';
        const given = [], expected = [];
        for (const inp of inputs) {
          const r = compare(inp.value.replace(PRON_RE, ''), inp._acc);
          if (rank[r.result] > rank[worst]) worst = r.result;
          inp.readOnly = true; inp.classList.add(r.result);
          given.push(inp.value); expected.push(inp._acc[0]);
          if (r.result !== 'correct') inp.parentNode.append(h('span', { class: 'gap-fix' }, inp._acc[0]));
        }
        state = { result: worst, given: given.join(' / '), expected: expected.join(' / ') };
        btn.textContent = 'Next →';
        showFeedback(fb, worst, [
          worst === 'accent' && h('div', { class: 'muted small' }, 'Check the accents and spelling.'),
          en && h('div', { class: 'en-line' }, '🇬🇧 ', en),
          tip(tipText),
          worst !== 'correct' && h('button', {
            type: 'button', class: 'linkbtn',
            onclick: (e) => { state.result = 'correct'; state.override = true; fb.className = 'feedback show correct'; e.currentTarget.replaceWith(h('div', { class: 'muted small' }, 'OK — counted as correct 👍')); },
          }, 'I was right — count it'),
        ]);
        btn.focus();
      }
    },
  };
}

/** Multiple choice (also used for Vrai/Faux). `answer` is the index of the right option. */
export function mcTask({ id, meta, label, prompt, options, answer, explain, header }) {
  return {
    id, meta, label, requeue: false,
    render(el, done) {
      done = once(done);
      let picked = null;
      const fb = feedback();
      const next = h('button', { class: 'btn primary hidden', onclick: () => done(picked === answer ? 'correct' : 'wrong', { given: options[picked], expected: options[answer] }) }, 'Next →');
      const btns = options.map((o, i) => h('button', { type: 'button', class: 'option', onclick: () => pick(i) }, o));
      function pick(i) {
        if (picked !== null) return;
        picked = i;
        btns.forEach((b, j) => { b.disabled = true; if (j === answer) b.classList.add('correct'); else if (j === i) b.classList.add('wrong'); });
        showFeedback(fb, i === answer ? 'correct' : 'wrong', [explain && h('div', { class: 'explain', html: explain })]);
        next.classList.remove('hidden');
      }
      el.append(h('div', { class: 'task' }, header, prompt, h('div', { class: 'options' }, btns), fb, next));
    },
  };
}

/** Free translation. EN→FR is auto-checked against model patterns, otherwise self-marked against the model. */
export function translateTask({ id, meta, label, source, patterns, model, toLang = 'fr', tip: tipText, header }) {
  return {
    id, meta, label,
    render(el, done) {
      done = once(done);
      const ta = h('textarea', {
        class: 'answer', rows: 3, autocomplete: 'off', autocorrect: toLang === 'en' ? 'on' : 'off',
        autocapitalize: 'sentences', spellcheck: toLang === 'en' ? 'true' : 'false', lang: toLang,
        placeholder: toLang === 'fr' ? 'Traduisez en français…' : 'Translate into English…',
      });
      const fb = feedback();
      const actions = h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'button', onclick: check }, 'Check'));
      el.append(h('div', { class: 'task' }, header,
        h('div', { class: 'tag' }, toLang === 'fr' ? '🇫🇷 Translate into French' : '🇬🇧 Translate into English'),
        h('div', { class: 'source', lang: toLang === 'fr' ? 'en' : 'fr' }, source),
        ta, toLang === 'fr' && accentBar(), fb, actions));
      ta.focus();

      function check() {
        if (!ta.value.trim()) { ta.focus(); return; }
        ta.readOnly = true;
        const accepted = patterns ? patterns.flatMap(expand) : [model];
        const r = compare(ta.value, accepted, { english: toLang === 'en' });
        const extra = { given: ta.value, expected: r.expected };
        if (r.result !== 'wrong') {
          showFeedback(fb, r.result, [
            r.result === 'accent' && h('div', { class: 'fb-answer' }, 'Check the accents: ', h('b', {}, r.expected)),
            tip(tipText),
          ]);
          actions.replaceChildren(h('button', { class: 'btn primary', onclick: () => done(r.result, extra) }, 'Next →'));
          if (toLang === 'fr') speak(r.expected);
          return;
        }
        const diff = wordDiff(ta.value, r.expected);
        showFeedback(fb, 'self', [
          h('div', { class: 'diff' }, h('div', { class: 'muted small' }, 'Your answer (words not in the model are marked):'),
            h('div', {}, diff.map((d) => h('span', { class: d.ok ? '' : 'miss' }, d.w + ' ')))),
          h('div', { class: 'fb-answer' }, h('div', { class: 'muted small' }, 'Model answer:'), h('b', {}, r.expected),
            toLang === 'fr' && speakBtn(r.expected)),
          patterns && accepted.length > 1 && h('div', { class: 'muted small' }, 'Also accepted: ', patterns.map(displayPattern).join('  •  ')),
          tip(tipText),
          h('div', { class: 'muted small' }, 'How did you do? Different wording can still be right — be honest!'),
        ]);
        actions.replaceChildren(h('div', { class: 'self-grade' },
          h('button', { class: 'btn good', onclick: () => done('correct', { ...extra, self: true }) }, '✓ Right'),
          h('button', { class: 'btn ok', onclick: () => done('accent', { ...extra, self: true }) }, '≈ Small slips'),
          h('button', { class: 'btn bad', onclick: () => done('wrong', { ...extra, self: true }) }, '✗ Not yet')));
      }
    },
  };
}

/** Word-bank passage: each {answer} becomes a picker containing all bank words. */
export function bankTask({ id, meta, label, text, distractors, header }) {
  return {
    id, meta, label, requeue: false,
    render(el, done) {
      done = once(done);
      const parts = text.split(/\{([^}]+)\}/);
      const answers = parts.filter((_, i) => i % 2);
      const bank = shuffle([...new Set([...answers, ...distractors])]);
      const selects = [];
      const para = h('p', { class: 'gap-sentence bank-text', lang: 'fr' }, parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const s = h('select', { class: 'gap-select' }, h('option', { value: '' }, '……'), bank.map((w) => h('option', { value: w }, w)));
        s._ans = p; selects.push(s);
        return h('span', { class: 'gap-wrap' }, s);
      }));
      const fb = feedback();
      const btn = h('button', { class: 'btn primary', onclick: () => (state ? done(state.result, state) : check()) }, 'Check');
      let state = null;
      el.append(h('div', { class: 'task' }, header,
        h('div', { class: 'tag' }, 'Choose a word from the bank for each gap'),
        h('div', { class: 'bank' }, bank.map((w) => h('span', { class: 'chip' }, w))),
        para, fb, btn));

      function check() {
        let ok = 0;
        for (const s of selects) {
          const right = s.value === s._ans; if (right) ok++;
          s.disabled = true; s.classList.add(right ? 'correct' : 'wrong');
          if (!right) s.parentNode.append(h('span', { class: 'gap-fix' }, s._ans));
        }
        const ratio = ok / selects.length;
        const result = ratio === 1 ? 'correct' : ratio >= 0.7 ? 'accent' : 'wrong';
        state = { result, given: `${ok}/${selects.length}`, expected: 'all gaps' };
        showFeedback(fb, result, [h('div', {}, `${ok} / ${selects.length} gaps correct`)], ratio === 1 ? '✓ Parfait !' : undefined);
        btn.textContent = 'Next →';
      }
    },
  };
}
