// Writing practice: prompts + a "structure detector" that spots the features examiners reward.
// The detector is a nudge, not a mark scheme — it can be fooled, and it can't judge accuracy.

export const PROMPTS = [
  { id: 'vacances', title: 'Mes dernières vacances', prompt: "Raconte tes dernières vacances. Où es-tu allé ? Avec qui ? Qu'est-ce que tu as fait ? C'était comment ? Où iras-tu l'année prochaine ?", en: 'Your last holiday + next year’s plans.', min: 120, max: 180, focus: ['pc', 'impf', 'futur', 'opinion'] },
  { id: 'autrefois', title: 'La vie d’autrefois', prompt: "Comment était la vie de tes grands-parents quand ils avaient ton âge ? Compare-la avec ta vie aujourd'hui. Quelle époque préfères-tu, et pourquoi ?", en: 'Grandparents’ childhood vs. your life today.', min: 120, max: 180, focus: ['impf', 'compar', 'opinion', 'conn'] },
  { id: 'college', title: 'Mon collège idéal', prompt: "Décris ton collège idéal. Comment serait-il ? Quelles matières étudierais-tu ? Qu'est-ce que tu changerais dans ton collège actuel ?", en: 'Your ideal school (conditional).', min: 120, max: 180, focus: ['cond', 'si', 'opinion', 'rel'] },
  { id: 'reseaux', title: 'Les réseaux sociaux : pour ou contre ?', prompt: 'Les réseaux sociaux sont-ils dangereux pour les jeunes ? Donne les avantages et les inconvénients, puis ton opinion.', en: 'Argue both sides, then conclude.', min: 140, max: 200, focus: ['opinion', 'conn', 'compar', 'subj'] },
  { id: 'planete', title: 'Protéger la planète', prompt: "Que fais-tu pour protéger l'environnement ? Qu'est-ce que tu as fait récemment ? Que devrait-on faire à l'avenir ?", en: 'Environment: present, past, future.', min: 140, max: 200, focus: ['pc', 'futur', 'cond', 'conn'] },
  { id: 'inoubliable', title: 'Une journée inoubliable', prompt: "Raconte une journée que tu n'oublieras jamais. Qu'est-ce qui s'est passé ? Qu'est-ce que tu as ressenti ?", en: 'A narrative — set the scene, then tell the events.', min: 140, max: 200, focus: ['pc', 'impf', 'apres', 'neg'] },
  { id: 'lettre', title: 'Lettre à un correspondant', prompt: 'Écris une lettre à ton correspondant français. Présente-toi, parle de ton école, de ce que tu as fait le week-end dernier et de tes projets pour les vacances.', en: 'Informal letter: present, past, future.', min: 120, max: 180, focus: ['pc', 'futur', 'depuis', 'opinion'] },
  { id: 'celebre', title: 'Si j’étais célèbre…', prompt: "Si tu étais célèbre, qu'est-ce que tu ferais ? Comment ta vie changerait-elle ? Est-ce que ce serait une bonne chose ?", en: 'Hypotheticals: si + imparfait → conditionnel.', min: 120, max: 180, focus: ['si', 'cond', 'opinion', 'neg'] },
];

const L = 'a-zà-ÿœæ';
const phrase = (core) => new RegExp(`(?:^|[^${L}])(?:${core})(?=[^${L}]|$)`);
const words = (text) => text.toLowerCase().match(new RegExp(`[${L}]+`, 'g')) || [];

const NOT_IMPF = new Set(['mais', 'jamais', 'français', 'anglais', 'fait', 'parfait', 'désormais', 'lait', 'souhait', 'palais', 'frais', 'épais', 'japonais', 'écossais', 'irlandais', 'gallois', 'portugais', 'anglaise', 'balais', 'relais', 'délais', 'satisfait', 'bienfait']);
const NOT_FUT = new Set(['bras', 'gras', 'extra', 'opéra', 'cobra', 'zébra', 'draps', 'vers', 'alors']);

export const CHECKS = [
  { id: 'pc', label: 'Passé composé', ex: "j'ai visité, je suis allé",
    test: (t) => phrase(`(?:ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) (?:[${L}]+(?:é|ée|és|ées|i|ie|is|u|ue|us|it|ert|ort)|fait|été|eu|pris|mis|dit|écrit|né)`).test(t) },
  { id: 'impf', label: 'Imparfait', ex: "c'était, il faisait, j'avais",
    test: (t, w) => w.some((x) => x.length >= 4 && !NOT_IMPF.has(x) && /(ais|ait|aient)$/.test(x) && !/r(ais|ait|aient)$/.test(x)) || /\b(c'était|j'étais|j'avais)/.test(t) },
  { id: 'futur', label: 'Futur simple', ex: "j'irai, ce sera",
    test: (t, w) => w.some((x) => x.length >= 3 && !NOT_FUT.has(x) && /[^r]r(ai|as|a|ons|ez|ont)$/.test(x)) },
  { id: 'cond', label: 'Conditionnel', ex: "je voudrais, ce serait",
    test: (t, w) => w.some((x) => /r(ais|ait|ions|iez|aient)$/.test(x)) },
  { id: 'si', label: 'Si-clause', ex: "si j'avais…, je ferais…",
    test: (t) => new RegExp(`(?:^|[^${L}])(?:si (?:j'|je |tu |il |elle |on |nous |vous |ils |elles )|s'ils? )`).test(t) },
  { id: 'apres', label: 'Après avoir / après être + participle', ex: 'après avoir mangé',
    test: (t) => phrase(`après (?:avoir|être|m'être|s'être|nous être)`).test(t) },
  { id: 'avantde', label: 'Avant de + infinitive', ex: 'avant de partir',
    test: (t) => phrase(`avant d(?:e|')`).test(t) },
  { id: 'gerondif', label: 'En + -ant (gerund)', ex: 'en travaillant',
    test: (t) => phrase(`en [${L}]{2,}ant`).test(t) && !phrase('en (?:avant|tant|attendant que)').test(t) },
  { id: 'depuis', label: 'Depuis + present', ex: "j'apprends le français depuis…",
    test: (t) => phrase('depuis').test(t) },
  { id: 'venirde', label: 'Venir de (have just)', ex: 'je viens de finir',
    test: (t) => phrase(`(?:viens|vient|venons|venez|viennent|venais|venait) d(?:e|')`).test(t) },
  { id: 'neg', label: 'Negative beyond ne…pas', ex: 'ne… jamais / plus / rien / personne',
    test: (t) => new RegExp(`(?:^|[^${L}])n(?:e |')[^.!?]*?(?:^|[^${L}])(?:jamais|plus|rien|personne|aucun|aucune|ni)(?=[^${L}]|$)`).test(t) },
  { id: 'rel', label: 'Relative pronoun (dont, ce qui, ce que, où)', ex: "ce que j'aime, le livre dont…",
    test: (t) => phrase(`dont|ce qui|ce que|ce qu'|lequel|laquelle|lesquels|où`).test(t) },
  { id: 'opinion', label: 'Justified opinion', ex: 'à mon avis… parce que…',
    test: (t) => /(à mon avis|selon moi|je pense que|je crois que|je trouve que|il me semble que|pour moi)/.test(t) },
  { id: 'conn', label: '3+ sophisticated connectives', ex: 'cependant, pourtant, d’ailleurs, puisque…',
    test: (t) => new Set((t.match(new RegExp(`(?:^|[^${L}])(cependant|pourtant|néanmoins|en revanche|par contre|d'ailleurs|de plus|en outre|bien que|tandis que|alors que|puisque|grâce à|malgré|donc|car|enfin|ensuite|soudain|tout à coup)(?=[^${L}]|$)`, 'g')) || []).map((s) => s.replace(new RegExp(`^[^${L}]`), ''))).size >= 3 },
  { id: 'compar', label: 'Comparative or superlative', ex: 'plus intéressant que, le meilleur',
    test: (t) => phrase(`(?:plus|moins|aussi) [${L}']+ (?:que|qu')|(?:le|la|les) (?:plus|moins)|meilleur|meilleure|pire`).test(t) },
  { id: 'subj', label: 'Subjunctive (bonus!)', ex: 'il faut que je fasse, bien que ce soit',
    test: (t) => phrase(`il faut que|il faut qu'|bien que|bien qu'|pour que|pour qu'|avant que|à condition que|je veux que`).test(t) },
];

export function analyse(raw) {
  const text = ' ' + raw.toLowerCase().replace(/[’‘]/g, "'") + ' ';
  const w = words(raw.replace(/[’‘]/g, "'"));
  const hits = new Set(CHECKS.filter((c) => c.test(text, w)).map((c) => c.id));
  const count = raw.trim() ? raw.trim().split(/\s+/).length : 0;
  return { hits, count };
}

export const PHRASES = [
  ['Setting the scene', ['Il était une fois…', 'Ce jour-là, il faisait…', "C'était un samedi matin et…", "Quand j'étais plus jeune, …"]],
  ['Moving the story on', ['Soudain, …', 'Tout à coup, …', 'Le lendemain, …', 'Après avoir mangé, nous sommes partis.', 'Avant de partir, j’ai…', 'Une heure plus tard, …']],
  ['Feelings & reactions', ["J'avais tellement peur que…", "Je n'oublierai jamais…", 'Quelle journée !', "Ce qui m'a plu, c'est…", "Ce que j'ai préféré, c'était…"]],
  ['Opinions & arguments', ['À mon avis, …', "D'un côté… d'un autre côté…", 'Il vaut mieux…', 'Bien que ce soit cher, …', 'Je suis convaincu que…', 'En revanche, …', "D'ailleurs, …"]],
  ['Future & hypotheses', ['Plus tard, j’aimerais…', "À l'avenir, je ferai…", "Si j'avais le choix, je…", 'Si je pouvais, je…', 'Il faudrait que…']],
];
