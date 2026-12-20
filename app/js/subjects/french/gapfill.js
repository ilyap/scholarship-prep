// Gap-fill sentences in the style of the holiday pack ("Complétez le texte…").
// {answer|alternative} marks a blank; the verb in brackets after it is shown to the pupil.

export const GAP_SETS = [
  {
    id: 'imparfait', title: 'Imparfait', icon: '🕰️',
    rule: `Take the <b>nous</b> form of the present, remove <b>-ons</b>, add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.
      Only <b>être</b> is irregular (stem <b>ét-</b>). Use it for <i>used to</i>, <i>was …ing</i>, descriptions and setting the scene.`,
    items: [
      { t: "Quand j'{étais} (être) petit, je {jouais} (jouer) au foot tous les jours.", en: 'When I was little, I used to play football every day.' },
      { t: 'Autrefois, nous {habitions} (habiter) dans un petit village en Normandie.', en: 'In the past, we used to live in a small village in Normandy.' },
      { t: "Mes grands-parents n'{avaient} (avoir) pas de télévision.", en: "My grandparents didn't have a television." },
      { t: 'Le samedi, mon père {faisait} (faire) les courses et ma mère {lisait} (lire) le journal.', en: 'On Saturdays, my father did the shopping and my mother read the paper.' },
      { t: 'Il {faisait} (faire) beau et les oiseaux {chantaient} (chanter).', en: 'The weather was nice and the birds were singing.' },
      { t: 'Tu {mangeais} (manger) toujours à la cantine ?', en: 'Did you always use to eat in the canteen?', tip: 'manger keeps its e before a: mangeais. But nous mangions.' },
      { t: 'Nous {commencions} (commencer) les cours à huit heures.', en: 'We used to start lessons at eight o’clock.', tip: 'commençais has ç before a, but nous commencions has c before i.' },
      { t: 'Vous {alliez} (aller) souvent à la plage quand vous {étiez} (être) jeunes ?', en: 'Did you often go to the beach when you were young?' },
      { t: "À Berlin-Est, les gens ne {pouvaient} (pouvoir) pas dire ce qu'ils {pensaient} (penser).", en: "In East Berlin, people couldn't say what they thought." },
      { t: 'Quand elle {avait} (avoir) six ans, elle {voulait} (vouloir) devenir astronaute.', en: 'When she was six, she wanted to become an astronaut.', tip: 'Age in the past: avoir in the imperfect — elle avait six ans.' },
      { t: "Les soldats {attendaient} (attendre) l'ordre du général.", en: "The soldiers were waiting for the general's order." },
      { t: 'Je {finissais} (finir) mes devoirs quand le téléphone a sonné.', en: 'I was finishing my homework when the phone rang.', tip: 'finir → nous finissons → finiss- + ais.' },
      { t: 'Ils {croyaient} (croire) que la guerre {allait} (aller) finir bientôt.', en: 'They believed the war was going to end soon.' },
      { t: 'Le dimanche, nous {buvions} (boire) un chocolat chaud au café.', en: 'On Sundays, we used to drink a hot chocolate at the café.', tip: 'boire → nous buvons → buv-.' },
    ],
  },
  {
    id: 'futur', title: 'Futur simple', icon: '🔮',
    rule: `Infinitive (drop the final <b>-e</b> of -re verbs) + <b>-ai, -as, -a, -ons, -ez, -ont</b> — the endings of avoir!
      Irregular stems: être→<b>ser</b>, avoir→<b>aur</b>, aller→<b>ir</b>, faire→<b>fer</b>, pouvoir→<b>pourr</b>, vouloir→<b>voudr</b>,
      devoir→<b>devr</b>, venir→<b>viendr</b>, voir→<b>verr</b>, savoir→<b>saur</b>, pleuvoir→<b>pleuvr</b>.
      After <b>quand</b> or <b>dès que</b> about the future, French uses the future: <i>Quand j'aurai 18 ans…</i>`,
    items: [
      { t: 'Demain, je {regarderai} (regarder) le match avec mes copains.', en: 'Tomorrow I will watch the match with my friends.' },
      { t: "L'année prochaine, nous {irons} (aller) en France.", en: 'Next year we will go to France.' },
      { t: "Quand j'{aurai} (avoir) dix-huit ans, je {serai} (être) étudiant.", en: 'When I am eighteen, I will be a student.', tip: 'After quand about the future, French uses the FUTURE (English uses the present).' },
      { t: 'Il {pleuvra} (pleuvoir) ce week-end, alors nous {resterons} (rester) à la maison.', en: 'It will rain this weekend, so we will stay at home.' },
      { t: 'Tu {feras} (faire) tes devoirs avant le dîner ?', en: 'Will you do your homework before dinner?' },
      { t: 'Mes parents {viendront} (venir) me chercher à cinq heures.', en: 'My parents will come and pick me up at five.' },
      { t: 'On {verra} (voir) tous les sites historiques de Paris.', en: 'We will see all the historic sites of Paris.' },
      { t: "Vous {pourrez} (pouvoir) utiliser l'ordinateur ce soir.", en: 'You will be able to use the computer this evening.' },
      { t: "Je {devrai} (devoir) travailler dur pour réussir l'examen.", en: 'I will have to work hard to pass the exam.' },
      { t: 'Elle {deviendra} (devenir) médecin comme sa mère.', en: 'She will become a doctor like her mother.' },
      { t: 'Nous {prendrons} (prendre) le train de huit heures.', en: 'We will take the eight o’clock train.', tip: '-re verbs drop the final e: prendr-.' },
      { t: 'Ils {écriront} (écrire) des emails à tous leurs amis.', en: 'They will write emails to all their friends.' },
      { t: 'Je {saurai} (savoir) les résultats la semaine prochaine.', en: 'I will know the results next week.' },
      { t: 'Dès que tu {arriveras} (arriver), nous {mangerons} (manger).', en: 'As soon as you arrive, we will eat.', tip: 'dès que + future, just like quand.' },
      { t: "Ce soir, j'{enverrai} (envoyer) un message à ma grand-mère.", en: 'This evening I will send a message to my grandmother.', tip: 'envoyer → enverr- (irregular).' },
    ],
  },
  {
    id: 'conditionnel', title: 'Conditionnel', icon: '💭',
    rule: `Future stem + imperfect endings: <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. It means <i>would / could / should</i>.
      Irregular future stems stay irregular: <i>je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais, je devrais…</i>`,
    items: [
      { t: "Si j'avais le temps, j'{irais} (aller) au cinéma.", en: 'If I had time, I would go to the cinema.' },
      { t: 'Je {voudrais} (vouloir) un nouveau vélo pour Noël.', en: 'I would like a new bike for Christmas.' },
      { t: "Nous {devrions} (devoir) protéger l'environnement.", en: 'We should protect the environment.' },
      { t: 'Si elle travaillait plus, elle {réussirait} (réussir) à ses examens.', en: 'If she worked harder, she would pass her exams.' },
      { t: "Tu {pourrais} (pouvoir) m'aider avec mes devoirs ?", en: 'Could you help me with my homework?' },
      { t: 'Si on gagnait au loto, on {ferait} (faire) le tour du monde.', en: 'If we won the lottery, we would travel round the world.' },
      { t: 'Ils {seraient} (être) contents de te voir.', en: 'They would be happy to see you.' },
      { t: 'Si nous habitions à Paris, nous {visiterions} (visiter) le Louvre tous les week-ends.', en: 'If we lived in Paris, we would visit the Louvre every weekend.' },
      { t: 'À ta place, je {dirais} (dire) la vérité.', en: 'If I were you, I would tell the truth.' },
      { t: 'Vous {aimeriez} (aimer) venir avec nous ?', en: 'Would you like to come with us?' },
      { t: "Si j'étais riche, j'{achèterais} (acheter) une maison au bord de la mer.", en: 'If I were rich, I would buy a house by the sea.', tip: 'acheter → achèter- (grave accent in the future/conditional stem).' },
      { t: "S'il faisait beau, nous {jouerions} (jouer) au tennis.", en: 'If the weather were nice, we would play tennis.' },
      { t: 'Si tu avais un chien, tu {aurais} (avoir) moins de temps libre.', en: 'If you had a dog, you would have less free time.' },
      { t: 'Avec plus de temps, je {lirais} (lire) plus de romans.', en: 'With more time, I would read more novels.' },
    ],
  },
  {
    id: 'pc', title: 'Passé composé', icon: '✅',
    rule: `<b>avoir</b> or <b>être</b> (present) + past participle. Verbs of movement/change of state take être
      (aller, venir, partir, sortir, arriver, rester, tomber, naître, mourir, entrer, rentrer, retourner, monter, descendre, devenir…)
      and their participle <b>agrees</b>: <i>elle est partie, nous sommes allés</i>.`,
    items: [
      { t: "Hier soir, j'{ai regardé} (regarder) un film d'horreur.", en: 'Last night I watched a horror film.' },
      { t: 'Le week-end dernier, nous {sommes allés|sommes allées} (aller) au bord de la mer.', en: 'Last weekend we went to the seaside.', tip: 'aller takes être → allés (agreement with nous).' },
      { t: 'Elle {est partie} (partir) à huit heures.', en: 'She left at eight o’clock.', tip: 'être verb: partie agrees with elle.' },
      { t: 'Ils {ont fini} (finir) leurs devoirs avant le dîner.', en: 'They finished their homework before dinner.' },
      { t: "J'{ai pris} (prendre) le bus pour aller en ville.", en: 'I took the bus to go into town.' },
      { t: 'Tu {as vu} (voir) le nouveau film ?', en: 'Have you seen the new film?' },
      { t: 'Napoléon {est né} (naître) en Corse en 1769.', en: 'Napoleon was born in Corsica in 1769.' },
      { t: 'Le mur de Berlin {est tombé} (tomber) en 1989.', en: 'The Berlin Wall fell in 1989.' },
      { t: 'Mes copains {sont venus} (venir) chez moi samedi dernier.', en: 'My friends came to my house last Saturday.' },
      { t: "Qu'est-ce que vous {avez fait} (faire) pendant les vacances ?", en: 'What did you do during the holidays?' },
      { t: "J'{ai écrit} (écrire) une lettre à mon correspondant.", en: 'I wrote a letter to my penfriend.' },
      { t: 'Nous {avons dû} (devoir) rester à la maison parce qu’il pleuvait.', en: 'We had to stay at home because it was raining.', tip: 'devoir → dû (with a circumflex).' },
      { t: 'Ma sœur {est restée} (rester) au lit toute la journée.', en: 'My sister stayed in bed all day.' },
      { t: 'Il {a mis} (mettre) son manteau et il {est sorti} (sortir).', en: 'He put on his coat and went out.' },
    ],
  },
  {
    id: 'mixed', title: 'Imparfait or passé composé?', icon: '⚖️',
    rule: `<b>Imparfait</b> = background, description, ongoing or repeated action (<i>il faisait beau, je regardais la télé</i>).
      <b>Passé composé</b> = a single completed event that interrupts or moves the story on (<i>…quand le téléphone a sonné</i>).`,
    items: [
      { t: 'Je {regardais} (regarder) la télé quand mon frère {est entré} (entrer).', en: 'I was watching TV when my brother came in.' },
      { t: "Il {faisait} (faire) froid, alors j'{ai mis} (mettre) un pull.", en: 'It was cold, so I put on a jumper.' },
      { t: 'Pendant que nous {mangions} (manger), le téléphone {a sonné} (sonner).', en: 'While we were eating, the phone rang.' },
      { t: "Quand j'{étais} (être) petit, j'{allais} (aller) à l'école à pied.", en: 'When I was little, I used to walk to school.', tip: 'Both are repeated/background actions → both imperfect.' },
      { t: 'Hier, je {suis allé|suis allée} (aller) en ville, mais il y {avait} (avoir) trop de monde.', en: 'Yesterday I went into town, but there were too many people.' },
      { t: 'Soudain, le chien {a commencé} (commencer) à aboyer.', en: 'Suddenly the dog started to bark.', tip: 'Soudain / tout à coup signal a sudden event → passé composé.' },
      { t: 'Nous {étions} (être) en vacances quand nous {avons appris} (apprendre) la nouvelle.', en: 'We were on holiday when we heard the news.' },
      { t: "Elle {lisait} (lire) tranquillement quand quelqu'un {a frappé} (frapper) à la porte.", en: 'She was reading quietly when someone knocked at the door.' },
      { t: "D'habitude, je {prenais} (prendre) le bus, mais ce jour-là, j'{ai pris} (prendre) mon vélo.", en: 'Usually I took the bus, but that day I took my bike.' },
      { t: 'En 1989, Eike {avait} (avoir) treize ans et il {habitait} (habiter) à Berlin-Est.', en: 'In 1989, Eike was thirteen and he lived in East Berlin.' },
      { t: "Le 9 novembre 1989, des milliers de personnes {ont franchi} (franchir) le Mur.", en: 'On 9 November 1989, thousands of people crossed the Wall.' },
    ],
  },
  {
    id: 'si', title: 'Si clauses', icon: '🔀',
    rule: `<b>Si + présent → futur</b>: <i>S'il pleut, je resterai à la maison.</i><br>
      <b>Si + imparfait → conditionnel</b>: <i>Si j'étais riche, j'achèterais un château.</i><br>
      Never put the future or the conditional straight after <b>si</b>!`,
    items: [
      { t: 'Si tu {travailles} (travailler) bien, tu réussiras.', en: 'If you work well, you will succeed.', tip: 'Si + present → future.' },
      { t: "S'il fait beau demain, nous {irons} (aller) à la plage.", en: 'If the weather is nice tomorrow, we will go to the beach.' },
      { t: "Si j'{avais} (avoir) plus d'argent, j'achèterais un nouvel ordi.", en: 'If I had more money, I would buy a new computer.', tip: 'Si + imperfect → conditional.' },
      { t: 'Si nous {étions} (être) en France, nous parlerions français tout le temps.', en: 'If we were in France, we would speak French all the time.' },
      { t: 'Si tu viens, je {serai} (être) très content.', en: 'If you come, I will be very happy.' },
      { t: 'Si mes parents me le permettaient, je {ferais} (faire) de la plongée.', en: 'If my parents allowed me, I would go diving.' },
      { t: 'Si on {prenait} (prendre) le train, on arriverait plus vite.', en: 'If we took the train, we would arrive faster.' },
      { t: 'Si vous {pouviez} (pouvoir) voyager dans le temps, où iriez-vous ?', en: 'If you could travel in time, where would you go?' },
      { t: "S'il pleut, je {resterai} (rester) à la maison.", en: 'If it rains, I will stay at home.' },
      { t: "Si j'étais président, je {changerais} (changer) beaucoup de choses.", en: 'If I were president, I would change lots of things.' },
      { t: 'Si elle {savait} (savoir) la réponse, elle le dirait.', en: 'If she knew the answer, she would say so.' },
    ],
  },
];

const hash = (s) => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
for (const set of GAP_SETS) for (const it of set.items) { it.id = `fr:g:${set.id}:${hash(it.t)}`; it.set = set.id; }
export const ALL_GAPS = GAP_SETS.flatMap((s) => s.items);
