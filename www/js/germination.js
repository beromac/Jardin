/* Germination, repiquage, endurcissement : méthodes et schémas ; rétro-planning des semis avant la plantation. */
const GERM_METHODES = [
  { nom: 'Test de germination (graines gardées)', e: '🧪', q: 'Vérifier une vieille graine avant de semer', etapes: ['Poser 10 graines sur un papier absorbant humide (pas détrempé).', 'Plier ou mettre dans un sachet à zip entrouvert, à 20 °C environ, à l’abri du soleil direct.', 'Compter les graines germées après la durée indiquée dans le tableau (5 à 14 jours selon la plante).', '8 à 10 germées : excellent. 5 à 7 : semer plus dense. Moins de 5 : renouveler les graines.'] },
  { nom: 'Semis en caissette ou en godet', e: '🌱', q: 'Tomate, poivron, aubergine, chou, salade, céleri, aromates', etapes: ['Remplir de terreau fin tamisé, tasser légèrement, arroser avant de semer.', 'Semer en surface et recouvrir de 2 à 3 fois la hauteur de la graine (les graines minuscules : ne pas recouvrir).', 'Humidifier en brumisant, couvrir d’un film ou d’un couvercle transparent.', 'Placer à 18–22 °C (25 °C pour poivron et aubergine) ; retirer le couvercle dès la levée.', 'Donner beaucoup de lumière : fenêtre sud ou lampe horticole à 10 cm, 12 à 14 h par jour.'] },
  { nom: 'Semis en godets biodégradables ou blocs de terre', e: '🥚', q: 'Courge, courgette, concombre, haricot, maïs (racines fragiles)', etapes: ['Un godet ou bloc de 6 à 8 cm par graine : aucun repiquage nécessaire.', 'Semer 1 à 2 graines, garder la plus belle.', 'Planter le godet entier en terre : les racines ne sont pas dérangées.'] },
  { nom: 'Semis en cubes de laine de roche ou fibre de coco', e: '🧊', q: 'Hydroponie : salades, herbes', etapes: ['Tremper les cubes dans de l’eau à pH 5,5–6.', 'Déposer 1 à 2 graines dans le trou, sans recouvrir.', 'Garder humide et couvert 3 à 5 jours.', 'Repiquer dans le panier quand les racines sortent du cube.'] },
  { nom: 'Mini-serre, tapis chauffant et lumière', e: '🔆', q: 'Plantes frileuses : poivron, aubergine, patate douce, basilic', etapes: ['Tapis chauffant à thermostat : 22 à 26 °C sous le terreau.', 'Mini-serre à couvercle transparent, aérée 10 minutes par jour contre les moisissures.', 'Lumière : plantes plus à 10 cm de la lampe, jamais en plein soleil derrière une vitre.', 'Dès que la tige se couche ou s’étire (étiolement) : plus de lumière et moins de chaleur.'] },
  { nom: 'Graines difficiles : trempage, scarification, froid', e: '❄️', q: 'Persil (lent), panais, haricots durs, fleurs vivaces', etapes: ['Trempage 12 à 24 h dans l’eau tiède : persil, haricots, pois, betterave.', 'Scarification : frotter doucement les graines à coque dure sur du papier de verre fin.', 'Stratification froide : mélanger au sable humide, 4 à 8 semaines au réfrigérateur (aromatiques vivaces, certaines fleurs).', 'Graines à lumière (laitue, aneth, céleri) : ne pas recouvrir ou à peine.'] }
];

/* Nombre de semaines entre le semis sous abri et la plantation (valeurs courantes ; défaut 6) */
const SEM_AVANT = { tomate: 7, poivron: 9, aubergine: 9, 'celeri-rave': 10, poireau: 9, 'chou-pomme': 5, brocoli: 5, 'chou-fleur': 5, 'chou-kale': 5, salade: 4, courgette: 3, courge: 3, concombre: 3, basilic: 6, fenouil: 4, 'patate-douce': 8, stevia: 8, verveine: 8, agastache: 8 };
const REPIQUE = /^(tomate|poivron|aubergine|celeri|poireau|chou|brocoli|basilic|stevia|verveine|agastache)/;

Schemas.germRetro2d = () => {
  const { open, T, R, L, E } = SV;
  let s = open(320, 200, 'Rétro-planning des semis avant la plantation');
  s += T(160, 14, 'De la graine au jardin (exemple tomate, 7 semaines)', { a: 'middle', s: 10, b: 1 });
  s += L(20, 70, 300, 70, '#8d6e63', 4);
  const pts = [[46, 'S-7', 'Semis sous abri', '20–25 °C', '#8d6e63'], [102, 'S-6', 'Levée', 'lumière !', '#7cb342'], [160, 'S-4', 'Repiquage', 'godet 8–10 cm', '#43a047'], [216, 'S-1', 'Endurcissement', '7 à 10 jours dehors', '#ef6c00'], [274, 'S0', 'Plantation', 'après les gelées', '#2e7d32']];
  pts.forEach(([x, w, t, d, c], i) => { s += E(x, 70, 9, 9, c, { st: '#333', sw: 1 }) + T(x, 52, w, { a: 'middle', s: 10, b: 1 }) + T(x, 100 + (i % 2) * 38, t, { a: 'middle', s: 9, b: 1 }) + T(x, 112 + (i % 2) * 38, d, { a: 'middle', s: 8, c: '#555' }) + L(x, 79, x, 94 + (i % 2) * 38, '#aaa', 1, 1); });
  s += T(160, 186, 'Plantes lentes : semer plus tôt · courges, concombres : 3 semaines', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Schemas.germCaissette2d = () => {
  const { open, T, R, L, E, dim } = SV;
  let s = open(320, 238, 'Coupe d’un semis en godet : terreau, profondeur, humidité et lumière');
  s += T(160, 14, 'Un semis réussi en coupe', { a: 'middle', s: 10, b: 1 });
  s += `<path d="M90 90 L230 90 L220 190 L100 190 Z" fill="#8d6e63" stroke="#4e342e" stroke-width="3"/>`;
  s += R(98, 100, 124, 90, '#5d4037', { op: 0.6 });
  s += E(130, 102, 4, 2.5, '#f9a825', {}) + E(160, 102, 4, 2.5, '#f9a825', {}) + E(190, 102, 4, 2.5, '#f9a825', {});
  s += L(130, 90, 130, 102, '#2e7d32', 2) + L(160, 90, 160, 100, '#2e7d32', 2);
  s += `<path d="M130 90 q-12 -14 -2 -22 q10 8 2 22" fill="#7cb342"/><path d="M160 90 q12 -14 2 -22 q-10 8 -2 22" fill="#7cb342"/>`;
  s += R(84, 56, 152, 6, '#bbdefb', { op: 0.55, st: '#64b5f6', sw: 1 });
  s += T(160, 50, 'couvercle ou film transparent (jusqu’à la levée)', { a: 'middle', s: 8, c: '#555' });
  s += L(136, 150, 136, 170, '#1976d2', 1.5) + L(184, 150, 184, 170, '#1976d2', 1.5);
  s += T(248, 108, 'profondeur', { s: 8, b: 1 }) + T(248, 119, '= 2 à 3 fois', { s: 8, c: '#555' }) + T(248, 130, 'la graine', { s: 8, c: '#555' });
  s += T(248, 162, 'trous de', { s: 8, b: 1 }) + T(248, 173, 'drainage', { s: 8, c: '#555' });
  s += T(20, 100, 'terreau fin', { s: 8, b: 1 }) + T(20, 111, 'humide, pas', { s: 8, c: '#555' }) + T(20, 122, 'détrempé', { s: 8, c: '#555' });
  s += T(20, 150, '18–22 °C', { s: 9, b: 1 }) + T(20, 162, '(25 °C poivron,', { s: 8, c: '#555' }) + T(20, 172, 'aubergine)', { s: 8, c: '#555' });
  s += T(160, 208, 'Brumiser plutôt qu’arroser en jet · lumière dès la levée', { a: 'middle', s: 9, c: '#555' });
  s += T(160, 224, 'Un semis trop chaud et sombre s’étire et se couche : plus de lumière', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Schemas.germRepiquage2d = () => {
  const { open, T, R, L, E } = SV;
  let s = open(320, 236, 'Repiquer un semis en quatre étapes');
  s += T(160, 14, 'Repiquage en godet', { a: 'middle', s: 10, b: 1 });
  const step = (x, n, t1, t2, draw) => R(x, 28, 72, 150, '#f5f5f5', { st: '#bbb', sw: 1, r: 6 }) + `<circle cx="${x + 12}" cy="42" r="9" fill="#2e7d32"/>` + T(x + 12, 46, String(n), { a: 'middle', s: 10, c: '#fff', b: 1 }) + draw(x) + T(x + 36, 192, t1, { a: 'middle', s: 8, b: 1 }) + T(x + 36, 203, t2, { a: 'middle', s: 8, c: '#555' });
  s += step(8, 1, 'Au stade', '2 vraies feuilles', x => R(x + 12, 120, 48, 40, '#5d4037') + L(x + 36, 120, x + 36, 80, '#2e7d32', 2) + `<path d="M${x + 36} 82 q-14 -4 -16 -14 q12 0 16 14M${x + 36} 82 q14 -4 16 -14 q-12 0 -16 14" fill="#9ccc65"/><path d="M${x + 36} 98 q-10 -2 -12 -10 q9 0 12 10M${x + 36} 98 q10 -2 12 -10 q-9 0 -12 10" fill="#558b2f"/>`);
  s += step(88, 2, 'Soulever avec', 'une cuillère', x => R(x + 12, 120, 48, 40, '#5d4037') + L(x + 36, 130, x + 36, 80, '#2e7d32', 2) + `<path d="M${x + 20} 150 q16 20 32 0" fill="none" stroke="#9e9e9e" stroke-width="5"/><path d="M${x + 36} 84 q-12 -4 -14 -12 q10 0 14 12M${x + 36} 84 q12 -4 14 -12 q-10 0 -14 12" fill="#9ccc65"/>`);
  s += step(168, 3, 'Tenir par une', 'feuille, pas la tige', x => L(x + 36, 140, x + 36, 80, '#2e7d32', 2) + `<path d="M${x + 36} 140 l-8 14 M${x + 36} 140 l8 14 M${x + 36} 140 l0 16" stroke="#bcaaa4" stroke-width="1.5"/><path d="M${x + 36} 84 q-12 -4 -14 -12 q10 0 14 12M${x + 36} 84 q12 -4 14 -12 q-10 0 -14 12" fill="#9ccc65"/><path d="M${x + 60} 70 q-8 -4 -10 8" stroke="#333" stroke-width="2" fill="none"/><circle cx="${x + 60}" cy="68" r="4" fill="#f4c7a1"/>`);
  s += step(248, 4, 'Godet 8–10 cm,', 'enterrer le plant', x => `<path d="M${x + 10} 120 L${x + 62} 120 L${x + 56} 166 L${x + 16} 166 Z" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><rect x="${x + 12}" y="122" width="48" height="12" fill="#5d4037" opacity=".7"/>` + L(x + 36, 124, x + 36, 86, '#2e7d32', 2) + `<path d="M${x + 36} 88 q-12 -4 -14 -12 q10 0 14 12M${x + 36} 88 q12 -4 14 -12 q-10 0 -14 12" fill="#9ccc65"/>`);
  s += T(160, 222, 'Arroser doucement, garder à l’ombre 2 jours, puis en pleine lumière', { a: 'middle', s: 9, c: '#555' });
  return s + '</svg>';
};

Schemas.germEndurcir2d = () => {
  const { open, T, R, L, E } = SV;
  let s = open(320, 216, 'Endurcissement : habituer les plants à l’extérieur pendant 7 à 10 jours');
  s += T(160, 14, 'Acclimater progressivement', { a: 'middle', s: 10, b: 1 });
  const jours = [[16, 'Jours 1–2', '2 h à l’ombre', '#bbdefb'], [112, 'Jours 3–5', 'demi-journée, soleil doux', '#ffe082'], [208, 'Jours 6–8', 'journée entière', '#ffcc80']];
  jours.forEach(([x, t, d, c]) => { s += R(x, 30, 92, 100, c, { st: '#999', sw: 1, r: 6 }) + `<circle cx="${x + 70}" cy="56" r="14" fill="${c === '#bbdefb' ? '#e0e0e0' : '#fdd835'}"/>` + R(x + 18, 96, 46, 28, '#a1887f', { st: '#5d4037', sw: 1.5 }) + `<path d="M${x + 41} 96 q-10 -14 -12 -26 q10 4 12 26 q2 -22 12 -26 q-2 12 -12 26" fill="#7cb342"/>` + T(x + 48, 148, t, { a: 'middle', s: 9, b: 1 }) + T(x + 48, 160, d, { a: 'middle', s: 8, c: '#555' }); });
  s += T(160, 186, 'Dernières nuits : laisser dehors si la température reste au-dessus de 8–10 °C', { a: 'middle', s: 9, c: '#555' });
  s += T(160, 202, 'Protéger du vent et des pluies battantes ; rentrer si gel annoncé', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Schemas.germPdt2d = () => {
  const { open, T, R, L, E } = SV;
  let s = open(320, 214, 'Pré-germination des pommes de terre : tubercules posés dans des caisses claires');
  s += T(160, 14, 'Faire germer les plants de pommes de terre', { a: 'middle', s: 10, b: 1 });
  s += R(30, 70, 150, 8, '#8d6e63') + R(30, 120, 150, 8, '#8d6e63') + L(34, 70, 34, 130, '#8d6e63', 3) + L(176, 70, 176, 130, '#8d6e63', 3);
  for (let i = 0; i < 5; i++) s += E(52 + i * 28, 62, 11, 8, '#d7b27a', { st: '#8d6e63' }) + L(52 + i * 28 - 3, 54, 52 + i * 28 - 4, 46, '#7b1fa2', 2.5) + L(52 + i * 28 + 3, 54, 52 + i * 28 + 5, 46, '#7b1fa2', 2.5);
  for (let i = 0; i < 5; i++) s += E(52 + i * 28, 112, 11, 8, '#d7b27a', { st: '#8d6e63' }) + L(52 + i * 28, 104, 52 + i * 28, 96, '#7b1fa2', 2.5);
  s += `<circle cx="250" cy="52" r="22" fill="#fdd835"/>` + T(250, 90, 'lumière claire', { a: 'middle', s: 9, b: 1 }) + T(250, 102, 'sans soleil direct', { a: 'middle', s: 8, c: '#555' });
  s += T(250, 130, '10–15 °C', { a: 'middle', s: 9, b: 1 }) + T(250, 142, 'hors gel', { a: 'middle', s: 8, c: '#555' });
  s += T(160, 160, '4 à 5 semaines avant la plantation', { a: 'middle', s: 9, b: 1 });
  s += T(160, 176, 'Germes courts, trapus et violets : bonne germination', { a: 'middle', s: 8, c: '#555' });
  s += T(160, 190, 'Germes longs et blancs : trop chaud, trop sombre', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Schemas.germTest2d = () => {
  const { open, T, R, L, E } = SV;
  let s = open(320, 200, 'Test de germination sur papier absorbant');
  s += T(160, 14, 'Tester ses graines avant de semer', { a: 'middle', s: 10, b: 1 });
  s += R(40, 40, 110, 80, '#f5f5f5', { st: '#9e9e9e', sw: 2 }) + R(40, 76, 110, 4, '#90caf9');
  for (let i = 0; i < 10; i++) s += E(54 + (i % 5) * 20, 52 + Math.floor(i / 5) * 26, 5, 3.5, '#d7b27a', { st: '#8d6e63' });
  s += T(95, 138, '10 graines, papier humide', { a: 'middle', s: 9, b: 1 });
  s += R(190, 40, 92, 80, '#fff', { st: '#78909c', sw: 2, r: 6 }) + R(190, 40, 92, 18, '#cfd8dc', { st: '#78909c', sw: 2, r: 6 });
  for (let i = 0; i < 6; i++) s += L(206 + i * 12, 110, 206 + i * 12, 98 - (i % 3) * 6, '#7cb342', 2);
  s += T(236, 138, 'Sachet à zip, 20 °C', { a: 'middle', s: 9, b: 1 });
  s += T(160, 164, '8 à 10 germées sur 10 : bon · 5 à 7 : semer plus dense · moins de 5 : renouveler', { a: 'middle', s: 8, c: '#555' });
  s += T(160, 180, 'Compter après 5 à 14 jours selon la plante', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Views.germSchemas = function () {
  const fig = (k, c) => `<figure class="schema">${Schemas[k]()}<figcaption>${c}</figcaption></figure>`;
  return `<h2>📅 À quelle date semer ?</h2>${fig('germRetro2d', 'Comptez à rebours depuis la date de plantation : le planning du jardin le fait pour vous.')}
    <h2>🧪 Tester ses graines</h2>${fig('germTest2d', 'Test de germination.')}
    <h2>🌱 Réussir un semis</h2>${fig('germCaissette2d', 'Profondeur, humidité, chaleur et lumière.')}
    <h2>🪴 Repiquer</h2>${fig('germRepiquage2d', 'Les 4 gestes du repiquage.')}
    <h2>🌤️ Endurcir</h2>${fig('germEndurcir2d', 'Acclimatation progressive avant plantation.')}
    <h2>🥔 Pré-germer les pommes de terre</h2>${fig('germPdt2d', 'Caisses claires, 10–15 °C.')}
    <h2>Les méthodes de germination</h2>${GERM_METHODES.map(m => `<details><summary>${m.e} ${esc(m.nom)}</summary><p class="small muted">Pour : ${esc(m.q)}</p><ol class="tip-list">${m.etapes.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}`;
};

(() => {
  const old = SAVOIR.BODY_G.germ;
  SAVOIR.BODY_G.germ = function (open) { return old(open) + Views.germSchemas(); };
})();
