// Verb engine: regular verbs are generated, irregulars are listed explicitly.
// Imperfect stem = nous-present minus -ons (except être), future/conditional stem = infinitive
// (minus final -e for -re verbs) unless an irregular `fut` stem is given.

export const TENSES = [
  { id: 'present', label: 'Présent', en: 'present — I do / I am doing' },
  { id: 'pc', label: 'Passé composé', en: 'perfect — I did / I have done' },
  { id: 'imparfait', label: 'Imparfait', en: 'imperfect — I was doing / I used to' },
  { id: 'futur', label: 'Futur simple', en: 'future — I will' },
  { id: 'conditionnel', label: 'Conditionnel', en: 'conditional — I would' },
];
export const tenseById = Object.fromEntries(TENSES.map((t) => [t.id, t]));

export const PRONOUNS = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];

// Listed roughly in order of importance for the exam.
export const VERBS = [
  { inf: 'être', en: 'to be', pres: 'suis es est sommes êtes sont', pp: 'été', impf: 'ét', fut: 'ser' },
  { inf: 'avoir', en: 'to have', pres: 'ai as a avons avez ont', pp: 'eu', fut: 'aur' },
  { inf: 'aller', en: 'to go', pres: 'vais vas va allons allez vont', pp: 'allé', aux: 'être', fut: 'ir' },
  { inf: 'faire', en: 'to do / to make', pres: 'fais fais fait faisons faites font', pp: 'fait', fut: 'fer' },
  { inf: 'pouvoir', en: 'to be able to (can)', pres: 'peux peux peut pouvons pouvez peuvent', pp: 'pu', fut: 'pourr' },
  { inf: 'vouloir', en: 'to want', pres: 'veux veux veut voulons voulez veulent', pp: 'voulu', fut: 'voudr' },
  { inf: 'devoir', en: 'to have to (must)', pres: 'dois dois doit devons devez doivent', pp: 'dû', fut: 'devr' },
  { inf: 'jouer', en: 'to play', reg: 'er' },
  { inf: 'parler', en: 'to speak', reg: 'er' },
  { inf: 'finir', en: 'to finish', reg: 'ir' },
  { inf: 'vendre', en: 'to sell', reg: 're' },
  { inf: 'prendre', en: 'to take', pres: 'prends prends prend prenons prenez prennent', pp: 'pris' },
  { inf: 'venir', en: 'to come', pres: 'viens viens vient venons venez viennent', pp: 'venu', aux: 'être', fut: 'viendr' },
  { inf: 'voir', en: 'to see', pres: 'vois vois voit voyons voyez voient', pp: 'vu', fut: 'verr' },
  { inf: 'savoir', en: 'to know (a fact)', pres: 'sais sais sait savons savez savent', pp: 'su', fut: 'saur' },
  { inf: 'dire', en: 'to say / to tell', pres: 'dis dis dit disons dites disent', pp: 'dit' },
  { inf: 'lire', en: 'to read', pres: 'lis lis lit lisons lisez lisent', pp: 'lu' },
  { inf: 'écrire', en: 'to write', pres: 'écris écris écrit écrivons écrivez écrivent', pp: 'écrit' },
  { inf: 'mettre', en: 'to put (on)', pres: 'mets mets met mettons mettez mettent', pp: 'mis' },
  { inf: 'manger', en: 'to eat', pres: 'mange manges mange mangeons mangez mangent', pp: 'mangé' },
  { inf: 'acheter', en: 'to buy', pres: 'achète achètes achète achetons achetez achètent', pp: 'acheté', fut: 'achèter' },
  { inf: 'sortir', en: 'to go out', pres: 'sors sors sort sortons sortez sortent', pp: 'sorti', aux: 'être' },
  { inf: 'partir', en: 'to leave', pres: 'pars pars part partons partez partent', pp: 'parti', aux: 'être' },
  { inf: 'devenir', en: 'to become', pres: 'deviens deviens devient devenons devenez deviennent', pp: 'devenu', aux: 'être', fut: 'deviendr' },
  { inf: 'boire', en: 'to drink', pres: 'bois bois boit buvons buvez boivent', pp: 'bu' },
  { inf: 'recevoir', en: 'to receive', pres: 'reçois reçois reçoit recevons recevez reçoivent', pp: 'reçu', fut: 'recevr' },
  { inf: 'croire', en: 'to believe', pres: 'crois crois croit croyons croyez croient', pp: 'cru' },
  { inf: 'connaître', en: 'to know (a person/place)', pres: 'connais connais connaît connaissons connaissez connaissent', pp: 'connu' },
  { inf: 'vivre', en: 'to live', pres: 'vis vis vit vivons vivez vivent', pp: 'vécu' },
  { inf: 'courir', en: 'to run', pres: 'cours cours court courons courez courent', pp: 'couru', fut: 'courr' },
  { inf: 'ouvrir', en: 'to open', pres: 'ouvre ouvres ouvre ouvrons ouvrez ouvrent', pp: 'ouvert' },
  { inf: 'dormir', en: 'to sleep', pres: 'dors dors dort dormons dormez dorment', pp: 'dormi' },
  { inf: 'tenir', en: 'to hold', pres: 'tiens tiens tient tenons tenez tiennent', pp: 'tenu', fut: 'tiendr' },
  { inf: 'comprendre', en: 'to understand', pres: 'comprends comprends comprend comprenons comprenez comprennent', pp: 'compris' },
  { inf: 'apprendre', en: 'to learn', pres: 'apprends apprends apprend apprenons apprenez apprennent', pp: 'appris' },
  { inf: 'envoyer', en: 'to send', pres: 'envoie envoies envoie envoyons envoyez envoient', pp: 'envoyé', fut: 'enverr' },
  { inf: 'appeler', en: 'to call', pres: 'appelle appelles appelle appelons appelez appellent', pp: 'appelé', fut: 'appeller' },
  { inf: 'commencer', en: 'to start', pres: 'commence commences commence commençons commencez commencent', pp: 'commencé' },
  { inf: 'préférer', en: 'to prefer', pres: 'préfère préfères préfère préférons préférez préfèrent', pp: 'préféré' },
  { inf: 'regarder', en: 'to watch', reg: 'er' },
  { inf: 'habiter', en: 'to live (in)', reg: 'er' },
  { inf: 'aimer', en: 'to like / to love', reg: 'er' },
  { inf: 'travailler', en: 'to work', reg: 'er' },
  { inf: 'choisir', en: 'to choose', reg: 'ir' },
  { inf: 'réussir', en: 'to succeed', reg: 'ir' },
  { inf: 'attendre', en: 'to wait (for)', reg: 're' },
  { inf: 'répondre', en: 'to answer', reg: 're' },
  { inf: 'arriver', en: 'to arrive', reg: 'er', aux: 'être' },
  { inf: 'rester', en: 'to stay', reg: 'er', aux: 'être' },
  { inf: 'tomber', en: 'to fall', reg: 'er', aux: 'être' },
  { inf: 'rentrer', en: 'to go home / to return', reg: 'er', aux: 'être' },
  { inf: 'naître', en: 'to be born', pres: 'nais nais naît naissons naissez naissent', pp: 'né', aux: 'être' },
  { inf: 'mourir', en: 'to die', pres: 'meurs meurs meurt mourons mourez meurent', pp: 'mort', aux: 'être', fut: 'mourr' },
  { inf: 'pleuvoir', en: 'to rain', pres: '- - pleut - - -', pp: 'plu', impf: 'pleuv', fut: 'pleuvr', impersonal: true },
];
for (const v of VERBS) v.irregular = !v.reg;
export const verbByInf = Object.fromEntries(VERBS.map((v) => [v.inf, v]));

const END = {
  er: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
  ir: ['is', 'is', 'it', 'issons', 'issez', 'issent'],
  re: ['s', 's', '', 'ons', 'ez', 'ent'],
};
const IMPF = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];

export function presentForms(v) {
  if (v.pres) return v.pres.split(' ');
  const stem = v.inf.slice(0, -2);
  return END[v.reg].map((e) => stem + e);
}
export function pastParticiple(v) {
  if (v.pp) return v.pp;
  return v.inf.slice(0, -2) + { er: 'é', ir: 'i', re: 'u' }[v.reg];
}
export function imperfectStem(v) {
  return v.impf || presentForms(v)[3].slice(0, -3);
}
export function futureStem(v) {
  if (v.fut) return v.fut;
  return v.inf.endsWith('re') ? v.inf.slice(0, -1) : v.inf;
}
// mangeons → mange- but nous mangions; commençons → commenç- but nous commencions
function join(stem, end) {
  if (end.startsWith('i')) {
    if (stem.endsWith('ge')) return stem.slice(0, -1) + end;
    if (stem.endsWith('ç')) return stem.slice(0, -1) + 'c' + end;
  }
  return stem + end;
}

// Past participle agreement for être verbs, by the pronoun actually shown.
export function etreAgreement(pp, pron) {
  switch (pron) {
    case 'je': case 'tu': return [pp, pp + 'e'];
    case 'il': return [pp];
    case 'elle': return [pp + 'e'];
    case 'on': return [pp, pp + 's', pp + 'e', pp + 'es'];
    case 'nous': return [pp + 's', pp + 'es'];
    case 'vous': return [pp, pp + 'e', pp + 's', pp + 'es'];
    case 'ils': return [pp + 's'];
    case 'elles': return [pp + 'es'];
    default: return [pp];
  }
}

/** Returns 6 entries (je…ils), each an array of accepted forms (first = canonical), or null if not used. */
export function conjugate(v, tense) {
  let forms;
  switch (tense) {
    case 'present': forms = presentForms(v).map((f) => [f]); break;
    case 'imparfait': forms = IMPF.map((e) => [join(imperfectStem(v), e)]); break;
    case 'futur': forms = FUT.map((e) => [futureStem(v) + e]); break;
    case 'conditionnel': forms = IMPF.map((e) => [futureStem(v) + e]); break;
    case 'pc': {
      const pp = pastParticiple(v);
      const pron = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
      forms = v.aux === 'être'
        ? ETRE.map((a, i) => etreAgreement(pp, pron[i]).map((x) => `${a} ${x}`))
        : AVOIR.map((a) => [`${a} ${pp}`]);
      break;
    }
    default: throw new Error('Unknown tense ' + tense);
  }
  if (v.impersonal) forms = forms.map((f, i) => (i === 2 ? f : null));
  return forms;
}

/** Short explanation of how this tense of this verb is built. */
export function tenseHint(v, tense) {
  switch (tense) {
    case 'present':
      return v.irregular ? `<b>${v.inf}</b> is irregular in the present — learn the table.` : `Regular -${v.reg} verb: stem <b>${v.inf.slice(0, -2)}-</b> + present endings.`;
    case 'imparfait':
      return v.inf === 'être'
        ? 'Être is the only irregular imperfect: stem <b>ét-</b> + -ais, -ais, -ait, -ions, -iez, -aient.'
        : v.impersonal ? 'Il pleuvait — it was raining.'
          : `nous <b>${presentForms(v)[3]}</b> → stem <b>${imperfectStem(v)}-</b> + -ais, -ais, -ait, -ions, -iez, -aient.`;
    case 'futur':
      return `${v.fut ? 'Irregular stem' : 'Stem'} <b>${futureStem(v)}-</b> + -ai, -as, -a, -ons, -ez, -ont (avoir endings).`;
    case 'conditionnel':
      return `Future stem <b>${futureStem(v)}-</b> + imperfect endings -ais, -ais, -ait, -ions, -iez, -aient.`;
    case 'pc':
      return v.aux === 'être'
        ? `<b>être</b> + past participle <b>${pastParticiple(v)}</b> — it agrees with the subject (e/s/es).`
        : `<b>avoir</b> + past participle <b>${pastParticiple(v)}</b>.`;
  }
  return '';
}
