// Reading comprehension in the style of the holiday pack (L'Actu-style news & history texts).
// Question types: tf (Vrai/Faux), mc (multiple choice, first option correct — shuffled at runtime),
// find (find the French in the text), tr (translate an extract into English, self-marked).

export const PASSAGES = [
  {
    id: 'jo2024', title: 'Paris 2024 : des Jeux pas comme les autres', topic: 'Sport · actualité', icon: '🏅',
    text: `Du 26 juillet au 11 août 2024, Paris a accueilli les Jeux olympiques pour la troisième fois de son histoire, après 1900 et 1924. Pour la première fois, la cérémonie d'ouverture n'a pas eu lieu dans un stade, mais sur la Seine : les athlètes ont défilé sur des bateaux devant des centaines de milliers de spectateurs, malgré une pluie battante.

Les organisateurs voulaient des Jeux « plus verts » que les précédents. La plupart des sites existaient déjà ou étaient temporaires, et on a installé le beach-volley au pied de la tour Eiffel. Chaque médaille contenait même un petit morceau de fer qui venait de la célèbre tour.

Côté sport, le héros français s'appelait Léon Marchand. Ce jeune nageur de Toulouse a remporté quatre médailles d'or individuelles. Chaque soir, la piscine tremblait sous les cris du public.

Cependant, tout le monde n'était pas content. Certains Parisiens se plaignaient des embouteillages, des prix trop élevés et des contrôles de sécurité. Beaucoup ont même quitté la capitale pendant l'été. Pourtant, à la fin des Jeux, la plupart des Français estimaient que la fête avait été réussie.`,
    glossary: ['accueillir = to host, to welcome', 'défiler = to parade', 'une pluie battante = pouring rain', 'remporter = to win', 'trembler = to shake', 'se plaindre = to complain', 'élevé = high', 'estimer = to consider, to reckon'],
    questions: [
      { type: 'tf', q: "C'était la première fois que Paris organisait les Jeux olympiques.", a: false },
      { type: 'tf', q: "La cérémonie d'ouverture s'est déroulée sur un fleuve.", a: true },
      { type: 'tf', q: 'Il faisait beau pendant la cérémonie d’ouverture.', a: false },
      { type: 'tf', q: 'Les médailles contenaient un peu de métal de la tour Eiffel.', a: true },
      { type: 'tf', q: 'Tous les Parisiens étaient ravis pendant les Jeux.', a: false },
      { type: 'mc', q: 'Léon Marchand est…', options: ['un nageur toulousain', 'un joueur de beach-volley', 'un organisateur des Jeux'] },
      { type: 'mc', q: 'Pourquoi certains Parisiens ont-ils quitté la ville ?', options: ['Ils n’aimaient pas les embouteillages, les prix et les contrôles.', 'Ils voulaient voir la mer.', 'Ils travaillaient pour les Jeux en province.'] },
      { type: 'find', q: 'Find the French for “despite”.', a: ['malgré'] },
      { type: 'find', q: 'Find the French for “traffic jams”.', a: ['les embouteillages', 'des embouteillages', 'embouteillages'] },
      { type: 'find', q: 'Find the French for “however” (paragraph 4).', a: ['cependant'] },
      { type: 'tr', q: 'Côté sport, le héros français s’appelait Léon Marchand. Ce jeune nageur de Toulouse a remporté quatre médailles d’or individuelles.', a: 'As far as sport is concerned, the French hero was called Léon Marchand. This young swimmer from Toulouse won four individual gold medals.' },
    ],
  },
  {
    id: 'napoleon', title: 'Napoléon Bonaparte : héros ou tyran ?', topic: 'Histoire', icon: '🎖️',
    text: `Napoléon Bonaparte est né en 1769 à Ajaccio, en Corse. Enfant, il n'était pas très riche et il parlait mal le français, car sa langue maternelle était le corse. Pourtant, il est devenu l'un des hommes les plus célèbres de l'histoire.

Après la Révolution française, ce jeune officier ambitieux a gagné de nombreuses batailles. Selon la légende, en 1796, au pont d'Arcole, en Italie, il a saisi un drapeau et s'est lancé à l'attaque sous les balles ennemies. Le peintre Horace Vernet a représenté cette scène bien plus tard.

En 1804, dans la cathédrale Notre-Dame de Paris, Napoléon s'est couronné lui-même empereur. La même année, il a créé le Code civil, un ensemble de lois qui existe encore aujourd'hui en France. Il a aussi fondé les lycées et la Banque de France.

Mais Napoléon voulait toujours plus de pouvoir. Ses guerres ont coûté la vie à des centaines de milliers de soldats. Après la terrible campagne de Russie en 1812, puis la défaite de Waterloo en 1815, il a été exilé sur l'île de Sainte-Hélène, au milieu de l'océan Atlantique, où il est mort en 1821.

Aujourd'hui encore, les Français ne sont pas d'accord : certains le voient comme un génie, d'autres comme un dictateur.`,
    glossary: ['la langue maternelle = mother tongue', 'saisir = to seize, to grab', 'la balle = bullet', 'couronner = to crown', 'un ensemble de = a set of', 'fonder = to found', 'coûter la vie à = to cost the lives of'],
    questions: [
      { type: 'tf', q: 'Napoléon est né sur une île.', a: true },
      { type: 'tf', q: 'Quand il était enfant, Napoléon parlait parfaitement le français.', a: false },
      { type: 'tf', q: "Napoléon a été couronné par quelqu'un d'autre.", a: false },
      { type: 'tf', q: "Le Code civil n'existe plus aujourd'hui.", a: false },
      { type: 'tf', q: 'Napoléon est mort en exil.', a: true },
      { type: 'mc', q: "Que s'est-il passé au pont d'Arcole, selon la légende ?", options: ['Napoléon a mené une attaque avec un drapeau.', 'Napoléon a perdu la guerre.', 'Napoléon a été couronné empereur.'] },
      { type: 'mc', q: "Selon le texte, aujourd'hui, les Français…", options: ['ont des opinions différentes sur Napoléon.', 'pensent tous que c’était un héros.', 'ont oublié Napoléon.'] },
      { type: 'find', q: 'Find the French for “mother tongue”.', a: ['langue maternelle', 'sa langue maternelle', 'la langue maternelle'] },
      { type: 'find', q: 'Find the French for “crowned himself”.', a: ["s'est couronné lui-même", "s'est couronné"] },
      { type: 'find', q: 'Find the French for “a set of laws”.', a: ['un ensemble de lois'] },
      { type: 'tr', q: 'Mais Napoléon voulait toujours plus de pouvoir. Ses guerres ont coûté la vie à des centaines de milliers de soldats.', a: 'But Napoleon always wanted more power. His wars cost the lives of hundreds of thousands of soldiers.' },
    ],
  },
  {
    id: 'notredame', title: 'Notre-Dame renaît de ses cendres', topic: 'Culture · actualité', icon: '⛪',
    text: `Le 15 avril 2019, le monde entier a regardé, choqué, les images de Notre-Dame de Paris en flammes. Ce soir-là, la célèbre flèche de la cathédrale s'est effondrée devant des milliers de Parisiens en larmes. Heureusement, les pompiers ont réussi à sauver les deux tours et la plupart des trésors qui se trouvaient à l'intérieur.

Dès le lendemain, le président de la République a promis de reconstruire la cathédrale en cinq ans. Beaucoup de gens pensaient que c'était impossible. Pourtant, grâce aux dons de plus de 300 000 personnes venues de nombreux pays, des centaines d'artisans se sont mis au travail : charpentiers, tailleurs de pierre, couvreurs, verriers… Pour refaire la charpente, ils ont utilisé des chênes et des outils semblables à ceux du Moyen Âge.

Le 7 décembre 2024, Notre-Dame a enfin rouvert ses portes. Les visiteurs ont découvert une cathédrale plus lumineuse que jamais, car les pierres avaient été nettoyées.

« Quand j'étais petit, je trouvais l'intérieur sombre et triste, raconte Hugo, 14 ans. Maintenant, c'est magnifique. Plus tard, je voudrais devenir tailleur de pierre, moi aussi ! »`,
    glossary: ['la flèche = spire', "s'effondrer = to collapse", 'en larmes = in tears', 'le pompier = firefighter', 'le don = donation', 'le tailleur de pierre = stonemason', 'la charpente = (roof) timber frame', 'le chêne = oak', 'semblable à = similar to'],
    questions: [
      { type: 'tf', q: 'Le feu a détruit les deux tours de Notre-Dame.', a: false },
      { type: 'tf', q: 'Le président a promis de reconstruire la cathédrale rapidement.', a: true },
      { type: 'tf', q: "Seuls les Français ont donné de l'argent.", a: false },
      { type: 'tf', q: 'Les artisans ont utilisé des techniques anciennes.', a: true },
      { type: 'tf', q: "Hugo préférait l'ancien intérieur de la cathédrale.", a: false },
      { type: 'mc', q: 'Pourquoi la cathédrale est-elle plus lumineuse aujourd’hui ?', options: ['On a nettoyé les pierres.', 'On a ajouté des lampes.', 'On a construit de nouvelles fenêtres.'] },
      { type: 'mc', q: 'Quel métier Hugo voudrait-il faire ?', options: ['tailleur de pierre', 'pompier', 'charpentier'] },
      { type: 'find', q: 'Find the French for “collapsed”.', a: ["s'est effondrée", 'effondrée'] },
      { type: 'find', q: 'Find the French for “the next day”.', a: ['le lendemain', 'dès le lendemain'] },
      { type: 'find', q: 'Find the French for “thanks to”.', a: ['grâce à', 'grâce aux'] },
      { type: 'tr', q: "Quand j'étais petit, je trouvais l'intérieur sombre et triste. Maintenant, c'est magnifique.", a: 'When I was little, I found the inside dark and sad. Now it is magnificent.' },
    ],
  },
  {
    id: 'ecrans', title: 'Les ados et les écrans', topic: 'Société · technologie', icon: '📱',
    text: `Lucas a treize ans et, comme beaucoup d'adolescents, il passe plusieurs heures par jour devant un écran. « Le matin, je regarde mes messages avant même de me lever, avoue-t-il. Le soir, je joue aux jeux vidéo en ligne avec mes copains. Parfois, je me couche après minuit. »

Ses parents s'inquiètent. Selon de nombreux médecins, trop de temps devant les écrans peut provoquer des problèmes de sommeil, de concentration et même de vue. Les réseaux sociaux présentent aussi d'autres dangers : le harcèlement en ligne, les fausses nouvelles et les inconnus qui se cachent derrière un faux profil.

En France, les portables sont interdits dans les collèges depuis 2018. Certains élèves trouvent cette règle injuste. « On n'est plus des bébés ! » proteste Inès, 12 ans. D'autres, au contraire, sont contents : pendant la récré, ils discutent, ils jouent au foot ou ils lisent.

Pourtant, les écrans ont aussi des avantages. Grâce à Internet, on peut apprendre une langue, faire des recherches pour ses devoirs ou parler avec sa famille à l'étranger.

Pour Lucas, la solution est simple : « Si je pouvais revenir en arrière, je passerais moins de temps sur mon portable. Désormais, je l'éteins à neuf heures et je lis un roman avant de dormir. »`,
    glossary: ['avouer = to admit', "s'inquiéter = to worry", 'la vue = eyesight', 'se cacher = to hide', 'interdit = banned', 'revenir en arrière = to go back (in time)', 'désormais = from now on', 'éteindre = to switch off'],
    questions: [
      { type: 'tf', q: "Lucas regarde son portable dès qu'il se réveille.", a: true },
      { type: 'tf', q: "Selon les médecins, les écrans n'ont aucun effet sur le sommeil.", a: false },
      { type: 'tf', q: "Depuis 2018, les collégiens français n'ont pas le droit d'utiliser leur portable au collège.", a: true },
      { type: 'tf', q: 'Tous les élèves sont contre cette règle.', a: false },
      { type: 'tf', q: 'Maintenant, Lucas lit avant de dormir.', a: true },
      { type: 'mc', q: "Qu'est-ce qu'Inès pense de la règle ?", options: ['Elle la trouve injuste.', 'Elle est contente.', 'Elle ne la connaît pas.'] },
      { type: 'mc', q: "Selon le texte, quel est un avantage d'Internet ?", options: ["On peut parler avec sa famille à l'étranger.", 'On peut se coucher plus tard.', 'On peut éviter les devoirs.'] },
      { type: 'find', q: 'Find the French for “he admits”.', a: ['avoue-t-il', 'avoue t il'] },
      { type: 'find', q: 'Find the French for “online bullying”.', a: ['le harcèlement en ligne', 'harcèlement en ligne'] },
      { type: 'find', q: 'Find the French for “from now on”.', a: ['désormais'] },
      { type: 'tr', q: 'Si je pouvais revenir en arrière, je passerais moins de temps sur mon portable.', a: 'If I could go back in time, I would spend less time on my phone.' },
    ],
  },
];

// Word-bank gap fills (like "Remplissez les blancs en choisissant un des mots de la grille").
export const BANKS = [
  {
    id: 'vacances', title: 'Mes vacances en Bretagne', icon: '🏖️',
    text: "L'été dernier, je {suis allé} en Bretagne avec ma famille. Nous {logions} dans un petit camping au bord de la mer. Tous les matins, il {faisait} beau, alors je {bronzais} sur la plage. Un jour, mon frère et moi avons fait de la {plongée} et nous avons vu des poissons {incroyables}. Malheureusement, le dernier jour, il a {plu} toute la journée et nous avons dû rester sous la {tente}. {Malgré} la pluie, c'étaient les meilleures vacances de ma vie !",
    distractors: ['ferait', 'piscine', 'pourtant', 'pleuvra'],
  },
  {
    id: 'ville', title: 'Ma ville', icon: '🏙️',
    text: "J'habite dans la {banlieue} de Londres depuis cinq ans. Ce que j'aime le plus, c'est le parc {où} je joue au foot avec mes copains. Par {contre}, il y a trop d'{embouteillages} le matin et l'air est {pollué}. À l'{avenir}, j'{aimerais} habiter à la campagne {car} il y a moins de bruit.",
    distractors: ['dont', 'habiterai', 'pourtant', 'rond-point'],
  },
  {
    id: 'matieres', title: 'Mes matières', icon: '📚',
    text: "Ma matière préférée, c'est l'histoire, car je {m'intéresse} au passé. J'aime {aussi} la géographie, mais je suis {faible} en maths. La matière que j'aime le {moins}, c'est la chimie, parce que le prof est {sévère} et les cours sont {ennuyeux}. Par contre, j'adore l'EPS, {puisque} je peux bouger et il n'y a pas de {devoirs} !",
    distractors: ['brille', 'trop', 'passionnants', 'lecture'],
  },
];

for (const p of PASSAGES) p.questions.forEach((q, i) => { q.id = `fr:r:${p.id}:${i}`; });
for (const b of BANKS) b.id_ = `fr:b:${b.id}`;
