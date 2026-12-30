/* Lentille (légumineuse sèche) : culture d'été facile, autonomie en protéines. */
CROPS.push({ id: 'lentille', nom: 'Lentille', emoji: '🫘', cat: 'legume', type: 'fruit', famille: 'Fabacées', rot: 'D',
  sa: [], st: [3, 4], pl: [], re: [7, 8], jS: 110, jP: 0, fen: 20,
  kg: 3, rend: 0.15, esp: '5 à 10 cm sur le rang, 25 cm entre rangs', prof: '2 à 3 cm',
  sol: 'Plein soleil. Sol léger, drainant, plutôt pauvre : trop d’azote donne beaucoup de feuilles et peu de graines.', eau: 3,
  assoc: ['carotte', 'betterave', 'salade', 'radis', 'fraisier', 'souci'], eviter: ['ail', 'oignon', 'poireau', 'fenouil'],
  suivi: [
    { j: 25, a: 'Biner et sarcler : la lentille craint la concurrence des herbes, surtout au début. Pas d’arrosage sauf grande sécheresse.' },
    { j: 60, a: 'Poser quelques branchages ou une orge d’accompagnement pour soutenir les tiges fines si elles se couchent.' },
    { j: 105, a: 'Récolter quand les gousses jaunissent et sèchent, en arrachant les plants entiers avant que les gousses n’éclatent.' }
  ],
  parasites: ['pucerons'],
  conseil: 'Semer en pleine terre dès que le sol se réchauffe (mars-avril), en rangs espacés de 25 cm. Peu d’arrosage : une culture de sol sec. Après la récolte, couper les tiges au ras du sol et laisser les racines : elles enrichissent la terre en azote. Les graines sèches sont sorties des gousses par battage au bâton sur une bâche, puis triées au vent. Se conserve plusieurs années au sec.',
  conserv: 'Séchage complet au soleil 1 à 2 semaines, puis bocaux hermétiques. Congeler 48 h avant stockage contre les bruches.' });
FLEURS_IMPL.lentille = { d: 'rang', p: 8, r: 25 };
