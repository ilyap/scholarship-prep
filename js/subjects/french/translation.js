// English → French sentences ("Traduisez en français").
// Each `fr` entry is a pattern: [a|b] = alternatives, [a|] = optional. Punctuation and case are ignored when checking.

export const TR_SETS = [
  {
    id: 'pack', title: 'Holiday pack: imperfect', icon: '📒',
    items: [
      { en: 'When I was 10, I used to go by bike every day.', fr: ["Quand j'avais [dix|10] ans, j'allais [à|en] vélo tous les jours", "Quand j'avais [dix|10] ans, je faisais du vélo tous les jours"], tip: 'Age = avoir: j’avais dix ans. “Used to” = imperfect.' },
      { en: 'We used to go to the cinema every Saturday.', fr: ['[Nous allions|On allait] au cinéma [tous les samedis|chaque samedi|le samedi]'] },
      { en: 'When I was 6, I used to live in France and used to go to a French school.', fr: ["Quand j'avais [six|6] ans, [j'habitais|je vivais] en France et j'allais [à|dans] une école française"] },
      { en: 'My brother used to be fun but now he is boring and lazy!', fr: ['Mon frère était [amusant|marrant|drôle|rigolo] mais maintenant il est ennuyeux et paresseux'] },
      { en: 'I used to share a room with my sister; it was very annoying.', fr: ["Je partageais une chambre avec ma sœur, c'était très [énervant|agaçant|embêtant]"] },
    ],
  },
  {
    id: 'present', title: 'Present & opinions', icon: '💬',
    items: [
      { en: 'I have been learning French for four years.', fr: ["J'apprends le français depuis [quatre|4] ans"], tip: 'depuis + PRESENT tense for something still going on.' },
      { en: 'In my opinion, history is more interesting than geography.', fr: ["[À mon avis|Selon moi], l'histoire est plus intéressante que la géographie"], tip: 'plus + adjective + que. intéressante agrees with l’histoire (f).' },
      { en: 'We don’t have any homework this evening.', fr: ["[Nous n'avons|On n'a] pas de devoirs ce soir"], tip: 'After a negative, du/de la/des → de.' },
      { en: 'I can’t stand people who are always late.', fr: ['Je ne supporte pas les gens qui sont toujours en retard'] },
      { en: 'There are a lot of tourists in Paris in summer.', fr: ["Il y a beaucoup de touristes à Paris en été"], tip: 'beaucoup DE (not des).' },
      { en: 'My sister never does her homework.', fr: ['Ma sœur ne fait jamais ses devoirs'] },
      { en: 'I am going to play chess with my father.', fr: ['Je vais jouer aux échecs avec mon père'], tip: 'Near future: aller + infinitive.' },
      { en: 'We are interested in history.', fr: ["[Nous nous intéressons|On s'intéresse] à l'histoire"] },
      { en: 'I have just finished my homework.', fr: ['Je viens de finir mes devoirs', "Je viens juste de finir mes devoirs"], tip: 'venir de + infinitive = to have just done.' },
      { en: 'My favourite subject is French because the teacher is kind.', fr: ['Ma matière préférée, [est|c\'est] le français [car|parce que] [le prof est gentil|la prof est gentille|le professeur est gentil|la professeure est gentille|le prof est sympa|la prof est sympa]'] },
    ],
  },
  {
    id: 'past', title: 'Past tenses', icon: '🕰️',
    items: [
      { en: 'Last weekend, I went to London with my family.', fr: ['Le week-end dernier, je suis [allé|allée] à Londres avec ma famille'] },
      { en: 'Yesterday it was raining, so we stayed at home.', fr: ['Hier, il pleuvait, [donc|alors] [nous sommes restés|nous sommes restées|on est restés|on est resté] à la maison'], tip: 'Background weather = imparfait; the completed action = passé composé.' },
      { en: 'When I arrived, my friends were watching a film.', fr: ['Quand je suis [arrivé|arrivée], mes [amis|copains|amies|copines] regardaient un film'] },
      { en: 'She read the book and then she saw the film.', fr: ['Elle a lu le livre et [ensuite|puis|après] elle a vu le film'] },
      { en: 'We took the train because it was quicker.', fr: ['[Nous avons pris|On a pris] le train [parce que|car] c\'était plus rapide'] },
      { en: 'After eating, we went to the beach.', fr: ['Après avoir mangé, [nous sommes allés|nous sommes allées|on est allés|on est allé] à la plage'], tip: 'après avoir + past participle — a classic scholarship structure.' },
      { en: 'Napoleon was born in Corsica in 1769.', fr: ['Napoléon est né en Corse en 1769'] },
      { en: 'The wall fell in 1989 and Germany was reunified in 1990.', fr: ["Le mur est tombé en 1989 et l'Allemagne [a été réunifiée|s'est réunifiée] en 1990"] },
      { en: 'I had never seen the sea before.', fr: ["Je n'avais jamais vu la mer [avant|auparavant|]"], tip: 'Pluperfect (had done) = imparfait of avoir/être + past participle.' },
      { en: 'My parents didn’t let me go out.', fr: ["Mes parents ne m'ont pas [laissé|permis de] sortir"] },
    ],
  },
  {
    id: 'future', title: 'Future & conditional', icon: '🔮',
    items: [
      { en: 'Next year, I will go to a new school.', fr: ["[L'année prochaine|L'an prochain], j'irai [dans|à] une nouvelle école"] },
      { en: 'If I have time, I will help you.', fr: ["Si j'ai le temps, je [t'aiderai|vous aiderai]"], tip: 'Si + present → future.' },
      { en: 'If I were rich, I would travel around the world.', fr: ["Si j'étais riche, [je ferais le tour du monde|je voyagerais autour du monde|je voyagerais dans le monde entier|je voyagerais partout dans le monde]"], tip: 'Si + imperfect → conditional.' },
      { en: 'We should protect the environment.', fr: ["[Nous devrions|On devrait] protéger l'environnement"] },
      { en: 'When I am older, I will be a doctor.', fr: ['Quand je serai [plus grand|plus âgé|grand|adulte], [je serai|je deviendrai] médecin'], tip: 'quand + FUTURE when talking about the future.' },
      { en: 'I would like to visit Paris with my friends.', fr: ["[Je voudrais|J'aimerais] visiter Paris avec mes [amis|copains]"] },
      { en: 'It will rain tomorrow, so we will stay at home.', fr: ['Il pleuvra demain, [donc|alors] [nous resterons|on restera] à la maison'] },
      { en: 'Could you help me, please? (to a teacher)', fr: ["Pourriez-vous m'aider, s'il vous plaît", "Vous pourriez m'aider, s'il vous plaît"] },
      { en: 'As soon as I arrive, I will phone you.', fr: ["Dès que j'arriverai, je [te téléphonerai|t'appellerai|vous téléphonerai|vous appellerai]"], tip: 'dès que + future.' },
      { en: 'If we had a dog, we would go for a walk every day.', fr: ['Si nous avions un chien, nous [nous promènerions|irions nous promener] tous les jours', 'Si on avait un chien, on [se promènerait|irait se promener] tous les jours'] },
    ],
  },
  {
    id: 'stretch', title: 'Scholarship stretch', icon: '🚀',
    items: [
      { en: 'The film that I saw yesterday was excellent.', fr: ["Le film que j'ai vu hier était excellent"], tip: 'que = which/that (object). The relative pronoun can’t be left out in French.' },
      { en: 'It’s the book I told you about.', fr: ["C'est le livre dont je [t'ai|vous ai] parlé"], tip: 'dont = about which / of which (parler DE).' },
      { en: 'By working hard, you will succeed.', fr: ['En travaillant dur, [tu réussiras|vous réussirez|on réussira]'], tip: 'en + present participle (-ant) = by / while doing.' },
      { en: 'Before leaving, he closed the windows.', fr: ['Avant de partir, il a fermé les fenêtres'], tip: 'avant de + infinitive.' },
      { en: 'What I like most is reading.', fr: ["Ce que j'aime le plus, c'est [la lecture|lire]"], tip: 'ce que = what (object).' },
      { en: 'I have been living in London since 2015.', fr: ["[J'habite|Je vis] à Londres depuis 2015"] },
      { en: 'We must leave now.', fr: ['Il faut que nous partions maintenant', "Il faut qu'on parte maintenant", '[Nous devons|On doit] partir maintenant', 'Il faut partir maintenant'], tip: 'il faut que + SUBJUNCTIVE (nous partions) impresses examiners.' },
      { en: 'The more I read, the more I learn.', fr: ["Plus je lis, plus j'apprends"] },
      { en: 'He was the best player in the team.', fr: ["[C'était|Il était] le meilleur joueur de l'équipe"], tip: 'the best … IN = le meilleur … DE.' },
      { en: 'I will phone you when I have finished my homework.', fr: ["Je [te téléphonerai|t'appellerai] quand j'aurai fini mes devoirs"], tip: 'Future perfect after quand: j’aurai fini.' },
      { en: 'If I had known, I would have come.', fr: ['Si j\'avais su, je serais [venu|venue]'], tip: 'Si + pluperfect → past conditional.' },
      { en: 'Although it was cold, we went out.', fr: ["Bien qu'il fasse froid, [nous sommes sortis|on est sortis]", "Même s'il faisait froid, [nous sommes sortis|on est sortis]", "Bien qu'il fît froid, [nous sommes sortis|on est sortis]"], tip: 'bien que + subjunctive (il fasse) — or keep it simple with même si + imparfait.' },
    ],
  },
];

const hash = (s) => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
for (const set of TR_SETS) for (const it of set.items) { it.id = `fr:t:${set.id}:${hash(it.en)}`; it.set = set.id; }
export const ALL_TR = TR_SETS.flatMap((s) => s.items);
