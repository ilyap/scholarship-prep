// Answer checking: forgiving about case, punctuation, apostrophe style and spacing;
// strict about accents (reported separately as "almost").

export function norm(s) {
  return String(s ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[’‘`´ʼ]/g, "'")
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/[.,!?;:«»"“”… ]/g, ' ')
    .replace(/[-–—]/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripAccents(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
}

// "[a|b] c [d|]" → ["a c d", "a c", "b c d", "b c"]
export function expand(pattern) {
  const m = pattern.match(/\[([^[\]]*)\]/);
  if (!m) return [pattern.replace(/\s+/g, ' ').replace(/\s+([,.!?])/g, '$1').trim()];
  return m[1].split('|').flatMap((opt) => expand(pattern.slice(0, m.index) + opt + pattern.slice(m.index + m[0].length)));
}

export function displayPattern(pattern) {
  return pattern.replace(/\[([^[\]]*)\]/g, (_, g) => {
    const o = g.split('|');
    const filled = o.filter(Boolean);
    if (filled.length === 1 && o.length > 1) return `(${filled[0]})`;
    return o.includes('') ? `(${filled.join(' / ')})` : filled.join(' / ');
  }).replace(/\s+/g, ' ').replace(/\s+([,.!?])/g, '$1').trim();
}

export function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

const canonEn = (s) => stripAccents(s)
  .replace(/^(to|the|a|an) /, '')
  .replace(/\b(i'm)\b/g, 'i am').replace(/\b(can't)\b/g, 'cannot').replace(/\b(it's)\b/g, 'it is')
  .replace(/\s+/g, ' ').trim();

/**
 * @returns {{result:'correct'|'accent'|'wrong', expected:string, typo?:boolean}}
 */
export function compare(given, accepted, { english = false } = {}) {
  const g = norm(given);
  const list = accepted.map((raw) => ({ raw, n: norm(raw) }));
  if (!g) return { result: 'wrong', expected: accepted[0] };
  let hit = list.find((a) => a.n === g);
  if (hit) return { result: 'correct', expected: hit.raw };
  const gs = stripAccents(g);
  hit = list.find((a) => stripAccents(a.n) === gs);
  if (hit) return { result: english ? 'correct' : 'accent', expected: hit.raw };
  if (english) {
    const ge = canonEn(g);
    hit = list.find((a) => canonEn(a.n) === ge);
    if (hit) return { result: 'correct', expected: hit.raw };
    for (const a of list) {
      const ae = canonEn(a.n);
      const tol = ae.length >= 10 ? 2 : ae.length >= 5 ? 1 : 0;
      if (tol && lev(ae, ge) <= tol) return { result: 'correct', expected: a.raw, typo: true };
    }
  }
  return { result: 'wrong', expected: closest(g, list).raw };
}

function closest(g, list) {
  let best = list[0], bd = Infinity;
  for (const a of list) { const d = lev(stripAccents(a.n), stripAccents(g)); if (d < bd) { bd = d; best = a; } }
  return best;
}

/** Word-level diff: marks which of the pupil's words don't appear (in order) in the model. */
export function wordDiff(given, model) {
  const a = norm(given).split(' '), b = norm(model).split(' ');
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < a.length) {
    if (j < b.length && a[i] === b[j]) { out.push({ w: a[i], ok: true }); i++; j++; }
    else if (j < b.length && dp[i][j + 1] > dp[i + 1][j]) j++;
    else { out.push({ w: a[i], ok: false }); i++; }
  }
  return out;
}
