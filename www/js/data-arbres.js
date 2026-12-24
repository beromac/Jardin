/* Taille adulte, formes, entretien et soins des arbres fruitiers et petits fruits.
   Complète chaque fiche de FRUITS : port, h (hauteur adulte m), l (envergure m), d (distance de plantation m),
   porteGreffe, vie, formes [{n, t, h, l, e}], entretien par saison, soins. */
const SAISONS = ['Hiver', 'Printemps', 'Été', 'Automne'];
const SAISONS_MOIS = { Hiver: 'décembre à février', Printemps: 'mars à mai', 'Été': 'juin à août', Automne: 'septembre à novembre' };

/* Entretien de base selon le port ; chaque espèce y ajoute ses spécificités (x). */
const ENTRETIEN_BASE = {
  arbre: {
    Hiver: ['Tailler hors gel et hors pluie (formation les premières années, puis entretien léger).', 'Gratter doucement mousses et lichens, ramasser et détruire les fruits momifiés.', 'Badigeonner le tronc au lait de chaux pour éviter les gerçures du soleil d’hiver.'],
    Printemps: ['Apporter 4 à 5 kg de compost mûr en couronne sous les branches, puis pailler (10 cm, sans toucher le tronc).', 'Protéger les fleurs des gelées tardives avec un voile d’hivernage la nuit.', 'Surveiller pucerons et chenilles ; purin d’ortie dilué à 10 % en pulvérisation ; installer les pièges.'],
    'Été': ['Arroser les arbres de moins de 3 ans : 20 à 30 L par semaine en l’absence de pluie.', 'Éclaircir les fruits en juin et étayer les branches trop chargées.', 'Tailles en vert légères : supprimer gourmands et rejets du pied.'],
    Automne: ['Récolter à maturité, ramasser les fruits tombés (maladies et ravageurs).', 'Poser une bande de glu contre la cheimatobie en octobre.', 'Planter les nouveaux arbres de novembre à mars, hors gel ; pailler en feuilles mortes.']
  },
  buisson: {
    Hiver: ['Supprimer le bois mort et les plus vieilles tiges pour renouveler la touffe.', 'Pailler épais (copeaux, paille) pour protéger les racines superficielles.'],
    Printemps: ['Apporter du compost mûr au pied et pailler.', 'Surveiller pucerons et maladies ; purin de consoude à la floraison pour la production.'],
    'Été': ['Arroser régulièrement : les racines sont superficielles.', 'Protéger les fruits des oiseaux avec un filet ; récolter souvent.'],
    Automne: ['Après récolte, tailler les tiges ayant fructifié (selon l’espèce) et diviser ou bouturer les touffes.', 'Planter les nouveaux pieds en novembre.']
  },
  liane: {
    Hiver: ['Tailler les sarments ou rameaux ayant fructifié (voir la fiche).', 'Réviser et retendre les fils, vérifier les poteaux.'],
    Printemps: ['Palisser les nouvelles pousses sur les fils.', 'Compost au pied et paillage ; protéger les jeunes pousses du gel.'],
    'Été': ['Pincer les pousses au-delà des fruits (taille en vert) et effeuiller pour aérer les grappes.', 'Arroser abondamment en période sèche.'],
    Automne: ['Récolter, puis ramasser les feuilles malades.', 'Planter de novembre à mars.']
  },
  rampant: {
    Hiver: ['Pailler à la paille pour protéger du gel.', 'Retirer les feuilles abîmées et désherber la planche avant le redémarrage.'],
    Printemps: ['Nettoyer les vieilles feuilles, ajouter du compost, pailler à la paille.', 'Poser un filet contre les oiseaux.'],
    'Été': ['Arroser au pied sans mouiller les fruits ; couper les stolons non voulus ; récolter tous les 2 jours.'],
    Automne: ['Repiquer les stolons enracinés pour renouveler la plantation (tous les 3 ans).']
  }
};
const SOINS_BASE = {
  arbre: ['Tuteur et attache souple les 3 premières années ; manchon contre lièvres et chevreuils.', 'Désinfecter le sécateur et la scie à l’alcool entre deux arbres ; mastic cicatrisant seulement sur les grosses plaies.', 'Ne jamais tasser le sol sous les branches ; couvrir le cercle de feuilles ou de broyat.', 'Associer en pied : consoude, ciboulette, capucine, œillet d’Inde.'],
  buisson: ['Sol toujours couvert : les racines supportent mal le sec et le piétinement.', 'Renouveler un tiers des tiges chaque année pour garder des fruits gros.', 'Associer en pied : ail, ciboulette, capucine.'],
  liane: ['Support solide : la charge d’une vigne ou d’un kiwi adulte est importante.', 'Aérer pour limiter l’oïdium et le mildiou.', 'Désinfecter les outils entre les plants.'],
  rampant: ['Renouveler les plants tous les 3 ans pour éviter virus et épuisement.', 'Associer en pied : ail, ciboulette, bourrache, thym.']
};

const ARBRES = {
  citronnier: { port: 'arbre', h: 4, l: 3.5, d: 4, vie: '30 à 50 ans', porteGreffe: 'Bigaradier (vigoureux) · Citrange Carrizo · Poncirus trifoliata (le plus résistant au froid)',
    formes: [{ n: 'En bac (gobelet)', t: 'gobelet', h: 1.8, l: 1.5, e: 'Rentré l’hiver, 50 L minimum' }, { n: 'Pleine terre (climat doux)', t: 'tige', h: 4, l: 3.5, e: 'Contre un mur sud abrité' }, { n: 'Palissé sur mur', t: 'palmette', h: 2.5, l: 3, e: 'Protégé par la chaleur du mur' }],
    x: { Hiver: ['Hivernage : rentrer le bac avant les gelées (en dessous de 5 °C), en pièce très lumineuse et fraîche (5 à 12 °C), jamais près d’un radiateur.', 'Arroser très peu (quand la terre est sèche sur 3 cm) et ne pas fertiliser.'], Printemps: ['Sortir le bac progressivement fin avril à mai quand il ne gèle plus, à mi-ombre quelques jours pour éviter les brûlures.', 'Rempoter tous les 2 ou 3 ans dans un terreau agrumes drainant (billes d’argile au fond) ; fertiliser avec un engrais organique pour agrumes toutes les 3 semaines jusqu’en septembre.'], 'Été': ['Arroser à l’eau de pluie, ou laisser reposer l’eau du robinet 24 h (le calcaire fait jaunir les feuilles : chlorose, corriger par un apport de fer chélaté).', 'Surveiller cochenilles et pucerons : savon noir dilué, ou coccinelles.'], Automne: ['Réduire l’arrosage, cesser l’engrais en septembre, nettoyer les feuilles à l’eau savonneuse avant la rentrée.'] } },
  oranger: { port: 'arbre', h: 5, l: 4, d: 4, vie: '40 à 60 ans', porteGreffe: 'Bigaradier · Poncirus trifoliata · Citrange Troyer',
    formes: [{ n: 'En bac (gobelet)', t: 'gobelet', h: 1.8, l: 1.5, e: 'Rentré l’hiver, 50 L minimum' }, { n: 'Pleine terre (climat doux)', t: 'tige', h: 5, l: 4, e: 'Contre un mur sud abrité' }, { n: 'Palissé sur mur', t: 'palmette', h: 2.5, l: 3, e: 'Protégé par la chaleur du mur' }],
    x: { Hiver: ['Hivernage : rentrer le bac avant les gelées (en dessous de 5 °C), en pièce très lumineuse et fraîche (5 à 12 °C), jamais près d’un radiateur.', 'Arroser très peu (quand la terre est sèche sur 3 cm) et ne pas fertiliser.'], Printemps: ['Sortir le bac progressivement fin avril à mai quand il ne gèle plus, à mi-ombre quelques jours pour éviter les brûlures.', 'Rempoter tous les 2 ou 3 ans dans un terreau agrumes drainant (billes d’argile au fond) ; fertiliser avec un engrais organique pour agrumes toutes les 3 semaines jusqu’en septembre.'], 'Été': ['Arroser à l’eau de pluie, ou laisser reposer l’eau du robinet 24 h (le calcaire fait jaunir les feuilles : chlorose, corriger par un apport de fer chélaté).', 'Surveiller cochenilles et pucerons : savon noir dilué, ou coccinelles.'], Automne: ['Réduire l’arrosage, cesser l’engrais en septembre, nettoyer les feuilles à l’eau savonneuse avant la rentrée.'] } },
  mandarinier: { port: 'arbre', h: 3.5, l: 3.5, d: 4, vie: '30 à 50 ans', porteGreffe: 'Poncirus trifoliata (rustique) · Citrange Carrizo',
    formes: [{ n: 'En bac (gobelet)', t: 'gobelet', h: 1.8, l: 1.5, e: 'Rentré l’hiver, 50 L minimum' }, { n: 'Pleine terre (climat doux)', t: 'tige', h: 3.5, l: 3.5, e: 'Contre un mur sud abrité' }, { n: 'Palissé sur mur', t: 'palmette', h: 2.5, l: 3, e: 'Protégé par la chaleur du mur' }],
    x: { Hiver: ['Hivernage : rentrer le bac avant les gelées (en dessous de 5 °C), en pièce très lumineuse et fraîche (5 à 12 °C), jamais près d’un radiateur.', 'Arroser très peu (quand la terre est sèche sur 3 cm) et ne pas fertiliser.'], Printemps: ['Sortir le bac progressivement fin avril à mai quand il ne gèle plus, à mi-ombre quelques jours pour éviter les brûlures.', 'Rempoter tous les 2 ou 3 ans dans un terreau agrumes drainant (billes d’argile au fond) ; fertiliser avec un engrais organique pour agrumes toutes les 3 semaines jusqu’en septembre.'], 'Été': ['Arroser à l’eau de pluie, ou laisser reposer l’eau du robinet 24 h (le calcaire fait jaunir les feuilles : chlorose, corriger par un apport de fer chélaté).', 'Surveiller cochenilles et pucerons : savon noir dilué, ou coccinelles.'], Automne: ['Réduire l’arrosage, cesser l’engrais en septembre, nettoyer les feuilles à l’eau savonneuse avant la rentrée.'] } },
  kumquat: { port: 'arbre', h: 2.5, l: 2, d: 1.5, vie: '30 ans et plus', porteGreffe: 'Poncirus trifoliata ou franc de pied',
    formes: [{ n: 'En pot', t: 'gobelet', h: 1.5, l: 1.2, e: 'Pot de 30 à 40 L, très facile' }, { n: 'Pleine terre (climat doux)', t: 'tige', h: 2.5, l: 2, e: 'Plus rustique des agrumes' }],
    x: { Hiver: ['Hivernage : rentrer le bac avant les gelées (en dessous de 5 °C), en pièce très lumineuse et fraîche (5 à 12 °C), jamais près d’un radiateur.', 'Arroser très peu (quand la terre est sèche sur 3 cm) et ne pas fertiliser.'], Printemps: ['Sortir le bac progressivement fin avril à mai quand il ne gèle plus, à mi-ombre quelques jours pour éviter les brûlures.', 'Rempoter tous les 2 ou 3 ans dans un terreau agrumes drainant (billes d’argile au fond) ; fertiliser avec un engrais organique pour agrumes toutes les 3 semaines jusqu’en septembre.'], 'Été': ['Arroser à l’eau de pluie, ou laisser reposer l’eau du robinet 24 h (le calcaire fait jaunir les feuilles : chlorose, corriger par un apport de fer chélaté).', 'Surveiller cochenilles et pucerons : savon noir dilué, ou coccinelles.'], Automne: ['Réduire l’arrosage, cesser l’engrais en septembre, nettoyer les feuilles à l’eau savonneuse avant la rentrée.'] } },
  pommier: { port: 'arbre', h: 5, l: 5, d: 5, vie: '40 à 80 ans', porteGreffe: 'M9 (nain, 2,5 m, tuteur à vie) · MM106 (semi-vigoureux, 4 m) · franc (vigoureux, 7 m et plus)',
    formes: [{ n: 'Haute-tige', t: 'tige', h: 7, l: 6, e: 'Verger prairie, tonte dessous' }, { n: 'Demi-tige', t: 'tige', h: 4, l: 5, e: 'Le plus courant au jardin' }, { n: 'Fuseau', t: 'fuseau', h: 2.5, l: 1.6, e: 'Récolte à hauteur de main' }, { n: 'Cordon', t: 'cordon', h: 2, l: 1, e: 'Le long d’un fil, 1 m entre arbres' }],
    x: { Hiver: ['Taille de fructification : raccourcir les rameaux à 2 ou 3 yeux, garder les lambourdes (petits rameaux courts à fleurs).'], Printemps: ['Installer les pièges à phéromones contre le carpocapse fin avril.'], 'Été': ['Éclaircir : un fruit tous les 10 à 15 cm.'], Automne: ['Stocker les pommes tardives en cave fraîche, sur clayettes, sans contact.'] } },
  poirier: { port: 'arbre', h: 6, l: 4, d: 5, vie: '60 à 100 ans', porteGreffe: 'Cognassier (4 m, rentre vite en production) · franc (très grand, 8 m et plus)',
    formes: [{ n: 'Haute-tige', t: 'tige', h: 8, l: 5, e: 'Très long à produire' }, { n: 'Demi-tige', t: 'tige', h: 4.5, l: 4, e: 'Forme conseillée' }, { n: 'Fuseau', t: 'fuseau', h: 3, l: 1.8, e: 'Plus facile à suivre' }, { n: 'Palmette', t: 'palmette', h: 2.2, l: 3, e: 'Palissé sur mur ou fils' }],
    x: { Hiver: ['Tailler légèrement : le poirier supporte mal les grosses coupes.'], Printemps: ['Surveiller les rameaux noircis : feu bactérien (maladie réglementée, à signaler).'], Automne: ['Cueillir avant maturité complète et finir de mûrir en cave.'] } },
  prunier: { port: 'arbre', h: 5, l: 5, d: 4, vie: '25 à 40 ans', porteGreffe: 'Saint-Julien (5 m) · Myrobolan (vigoureux, 6 m) · Pixy (semi-nain, 3 m)',
    formes: [{ n: 'Demi-tige', t: 'tige', h: 4, l: 4.5, e: 'Forme libre' }, { n: 'Gobelet', t: 'gobelet', h: 3, l: 3.5, e: 'Centre ouvert, bonne aération' }, { n: 'Fuseau', t: 'fuseau', h: 2.8, l: 1.8, e: 'Petit jardin' }],
    x: { Hiver: ['Pas de taille en hiver : le prunier se taille après récolte (été), pour éviter les maladies du bois.'], 'Été': ['Tailler après la récolte (juillet-août) ; éclaircir si la charge est forte (la branche casse).'] } },
  cerisier: { port: 'arbre', h: 7, l: 6, d: 6, vie: '30 à 60 ans', porteGreffe: 'Gisela 5 (nain, 3 m) · Colt (semi-vigoureux, 5 m) · merisier (très vigoureux, 10 m)',
    formes: [{ n: 'Haute-tige', t: 'tige', h: 9, l: 7, e: 'Récolte à l’échelle' }, { n: 'Demi-tige', t: 'tige', h: 5, l: 5, e: 'Forme libre' }, { n: 'Gobelet', t: 'gobelet', h: 3.5, l: 4, e: 'Plus facile à cueillir et à protéger' }],
    x: { Hiver: ['Ne pas tailler en hiver : la gommose entre par les plaies.'], 'Été': ['Tailler seulement après la récolte, par temps sec, en coupant en bois vivant.', 'Poser les filets contre les oiseaux dès la véraison.'] } },
  pecher: { port: 'arbre', h: 4, l: 4, d: 4, vie: '15 à 25 ans', porteGreffe: 'GF 305 / pêcher franc (vigoureux) · Montclar · Saint-Julien (sol plus lourd)',
    formes: [{ n: 'Gobelet', t: 'gobelet', h: 3, l: 4, e: 'Forme classique' }, { n: 'Palmette', t: 'palmette', h: 2.5, l: 4, e: 'Contre un mur ensoleillé' }, { n: 'Fuseau', t: 'fuseau', h: 2.5, l: 1.8, e: 'Petit jardin' }],
    x: { Hiver: ['Protéger de la cloque : voile ou bouillie bordelaise juste avant le gonflement des bourgeons, ou prévoir un abri de pluie.'], Printemps: ['Pincer les gourmands et couper les rameaux ayant déjà fructifié : le pêcher fructifie sur le bois de l’année précédente.'], 'Été': ['Éclaircir sévèrement : un fruit tous les 10 à 15 cm.'] } },
  abricotier: { port: 'arbre', h: 5, l: 5, d: 5, vie: '25 à 40 ans', porteGreffe: 'Myrobolan (5 m) · franc (6 m et plus) · Torinel (plus compact)',
    formes: [{ n: 'Demi-tige', t: 'tige', h: 4.5, l: 5, e: 'Forme libre' }, { n: 'Gobelet', t: 'gobelet', h: 3, l: 4, e: 'Bien aérée' }, { n: 'Palmette', t: 'palmette', h: 2.5, l: 4, e: 'Contre un mur, protégé du gel' }],
    x: { Hiver: ['Ne pas tailler par temps humide ni en pleine saison froide : tailler fin été, après récolte, ou en février par temps sec.'], Printemps: ['Floraison très précoce : voile d’hivernage les nuits de gel.'] } },
  figuier: { port: 'arbre', h: 4, l: 5, d: 5, vie: '50 à 100 ans', porteGreffe: 'Franc de pied (se bouture et marcotte facilement)',
    formes: [{ n: 'Buisson libre', t: 'buisson', h: 3, l: 4, e: 'Plusieurs tiges, rustique' }, { n: 'Gobelet', t: 'gobelet', h: 3, l: 4, e: 'Plus facile à cueillir' }, { n: 'Palissé sur mur', t: 'palmette', h: 2.5, l: 4, e: 'Mur sud, protégé du froid' }],
    x: { Hiver: ['Protéger le pied et les jeunes arbres au paillis épais et un voile dans les régions froides.'], Printemps: ['Tailler légèrement en mars-avril : supprimer le bois mort et les branches qui se croisent (les figues se forment sur le bois de l’année).'], 'Été': ['Arroser régulièrement les 3 premiers étés ; le fruit se forme mieux avec de l’eau.'] } },
  noyer: { port: 'arbre', h: 15, l: 12, d: 10, vie: '100 à 200 ans', porteGreffe: 'Noyer commun ou hybride (arbre de grand développement, racines profondes)',
    formes: [{ n: 'Haute-tige', t: 'tige', h: 15, l: 12, e: 'Seule forme réaliste, prévoir 10 à 12 m' }, { n: 'Demi-tige', t: 'tige', h: 9, l: 8, e: 'Si l’on peut tailler régulièrement' }],
    x: { Hiver: ['Ne pas tailler en hiver : le noyer « pleure » la sève. Tailler seulement en été (juillet-août).'], 'Été': ['Tailler les branches mortes ou gênantes en été, petites coupes uniquement.'], Automne: ['Gauler ou ramasser les noix chaque jour, les sécher plusieurs semaines à l’abri.'] } },
  noisetier: { port: 'buisson', h: 4, l: 4, d: 4, vie: '40 à 60 ans', porteGreffe: 'Pas de porte-greffe : on le cultive en cépée (plusieurs tiges)',
    formes: [{ n: 'Cépée', t: 'buisson', h: 4, l: 4, e: '5 à 7 tiges, forme naturelle' }, { n: 'Petit arbre', t: 'tige', h: 3.5, l: 4, e: 'Une tige, tronc dégagé' }, { n: 'Haie fruitière', t: 'buisson', h: 3, l: 2, e: 'Plantés tous les 2 m, taillés en haie' }],
    x: { Hiver: ['Tailler en février, après la floraison des chatons mâles : supprimer vieux bois, drageons et branches serrées.'], Automne: ['Ramasser les noisettes tombées, les sécher plusieurs semaines.'] } },
  kiwi: { port: 'liane', h: 3, l: 6, d: 5, vie: '30 à 50 ans', porteGreffe: 'Franc ; 1 pied mâle pour 5 à 6 femelles pour la pollinisation',
    formes: [{ n: 'Pergola', t: 'liane', h: 2.2, l: 5, e: 'Treille haute, ombre et fruits' }, { n: 'Treille sur fils', t: 'liane', h: 1.8, l: 4, e: '3 fils horizontaux de 0,6 m en 0,6 m' }],
    x: { Hiver: ['Tailler en janvier-février : couper les rameaux ayant fructifié à 3 ou 4 yeux après le dernier fruit.'], Printemps: ['Protéger les jeunes pousses de la gelée tardive.'], 'Été': ['Pincer en juillet les pousses 5 feuilles après le dernier fruit.'], Automne: ['Récolter avant les gelées et laisser mûrir en cave.'] } },
  vigne: { port: 'liane', h: 2, l: 3, d: 2, vie: '50 ans et plus', porteGreffe: 'Porte-greffe résistant au phylloxéra (variétés greffées) ou franc de pied',
    formes: [{ n: 'Guyot', t: 'liane', h: 1.6, l: 1.2, e: 'Un long bois et un courson' }, { n: 'Cordon de Royat', t: 'liane', h: 1.5, l: 2, e: 'Bras permanent horizontal, très productif' }, { n: 'Treille', t: 'liane', h: 2.2, l: 3, e: 'Contre un mur sud' }],
    x: { Hiver: ['Tailler de décembre à mars, hors gel : couper les sarments ayant fructifié et ne garder que 6 à 8 yeux par bois.'], Printemps: ['Ébourgeonner : supprimer les rejets mal placés.'], 'Été': ['Relever et pincer les sarments à 2 feuilles au-dessus de la dernière grappe, effeuiller côté matin pour aérer.'], Automne: ['Récolter à maturité complète ; faire sécher ou transformer en jus.'] } },
  framboisier: { port: 'buisson', h: 1.6, l: 0.6, d: 0.5, vie: '10 à 15 ans', porteGreffe: 'Pas de porte-greffe : on le multiplie par drageons',
    formes: [{ n: 'Sur fils', t: 'buisson', h: 1.6, l: 0.6, e: '2 fils à 0,8 et 1,5 m, cannes attachées' }, { n: 'En touffe', t: 'buisson', h: 1.5, l: 1, e: 'Tuteurs en V ou en cône' }],
    x: { Hiver: ['Variétés remontantes : couper toutes les tiges au ras du sol en février.'], 'Été': ['Variétés non remontantes : couper après récolte les cannes ayant fructifié et garder 5 à 6 jeunes cannes par mètre.'], Automne: ['Récolter les remontantes jusqu’aux gelées ; pailler épais.'] } },
  cassissier: { port: 'buisson', h: 1.5, l: 1.5, d: 1.5, vie: '15 à 20 ans', porteGreffe: 'Pas de porte-greffe : bouturage facile en hiver',
    formes: [{ n: 'Buisson', t: 'buisson', h: 1.5, l: 1.5, e: 'Renouveler un tiers des tiges chaque année' }],
    x: { Hiver: ['Supprimer chaque année le tiers des plus vieilles branches au ras du sol ; le fruit vient sur le bois de 1 à 2 ans.'], 'Été': ['Cueillir en grappes entières quand les baies sont bien noires.'] } },
  groseillier: { port: 'buisson', h: 1.5, l: 1.2, d: 1.5, vie: '15 à 20 ans', porteGreffe: 'Pas de porte-greffe : boutures de rameaux en automne',
    formes: [{ n: 'Buisson', t: 'buisson', h: 1.5, l: 1.2, e: '6 à 8 branches charpentières' }, { n: 'Cordon', t: 'cordon', h: 1.2, l: 0.4, e: 'Sur fil, taille très simple' }],
    x: { Hiver: ['Raccourcir les rameaux de l’année à 2 ou 3 yeux, supprimer les branches de plus de 4 ans ; aérer le centre.'], 'Été': ['Protéger des oiseaux avec un filet ; surveiller les chenilles de la tenthrède.'] } },
  myrtillier: { port: 'buisson', h: 1.5, l: 1.2, d: 1.2, vie: '30 ans et plus', porteGreffe: 'Pas de porte-greffe ; sol acide (pH 4,5 à 5,5) obligatoire',
    formes: [{ n: 'Buisson', t: 'buisson', h: 1.5, l: 1.2, e: 'Port naturel dressé' }],
    x: { Hiver: ['Supprimer un peu de bois mort et les tiges de plus de 5 ans ; peu de taille nécessaire.'], Printemps: ['Pailler d’écorce de pin ou d’aiguilles, ne pas chauler ; arroser à l’eau de pluie (l’eau calcaire fait jaunir).'], 'Été': ['Arrosage régulier, les racines sont superficielles.'] } },
  fraisier: { port: 'rampant', h: 0.25, l: 0.3, d: 0.35, vie: '3 ans (renouveler)', porteGreffe: 'Pas de porte-greffe ; multiplication par stolons',
    formes: [{ n: 'Au sol', t: 'rampant', h: 0.25, l: 0.3, e: 'Sur paille, rangs espacés de 40 cm' }, { n: 'Pyramide / totem', t: 'rampant', h: 0.75, l: 1.2, e: 'Voir les plans de construction (Permaculture)' }],
    x: { Printemps: ['Pailler à la paille avant la floraison pour garder les fruits propres.'], 'Été': ['Récolter tous les 2 jours ; couper les stolons si l’on veut de plus gros fruits.'], Automne: ['Repiquer les stolons enracinés pour renouveler les plants.'] } }
};

/** Complète les fiches FRUITS avec les données de taille, entretien et soins. */
function completeFruit(f, extra) {
  const a = extra || {};
  f.port = a.port || f.port || 'arbre'; f.h = a.h || f.h || 4; f.l = a.l || f.l || 4; f.d = a.d || f.d_m || f.d || 4;
  f.vie = a.vie || f.vie || ''; f.porteGreffe = a.porteGreffe || f.porteGreffe || '';
  f.formes = a.formes || f.formes || [{ n: 'Forme libre', t: f.port === 'buisson' ? 'buisson' : 'tige', h: f.h, l: f.l, e: '' }];
  const base = ENTRETIEN_BASE[f.port] || ENTRETIEN_BASE.arbre, x = a.x || f.x || {};
  f.entretien = SAISONS.map(s => ({ s, mois: SAISONS_MOIS[s], t: (x[s] || []).concat(base[s] || []) }));
  f.soins = a.soins || f.soins || SOINS_BASE[f.port] || SOINS_BASE.arbre;
  return f;
}
for (const f of FRUITS) completeFruit(f, ARBRES[f.id]);
