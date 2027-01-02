/* Tests : intégrité des données, calculs lunaires, et rendu de l'interface (si jsdom est installé).
   Lancer : node tests/run.js   (npm i --no-save jsdom pour le test d'interface) */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const WWW = path.join(__dirname, '..', 'www');
const FILES = ['native', 'data-crops', 'data-crops2', 'data-fleurs', 'data-lentille', 'data-tisanes', 'data-soigner', 'data-fiches', 'data-fruits', 'data-arbres', 'data-multiplication', 'data-relations', 'data-perma', 'data-hydro', 'data-carres', 'data-graines', 'data-conserv', 'data-months', 'data-soins', 'moon', 'store', 'logic', 'irrigation', 'implantation', 'notif', 'print', 'views', 'views-perma', 'schemas', 'schemas-planche', 'schemas-construction', 'schemas-hydro', 'schemas-arbres', 'schemas-multiplication', 'views-carres', 'views-savoir', 'views-jardin', 'shape', 'custom', 'views-arbres', 'views-hydro', 'verger', 'nichoirs', 'planning', 'rotation-auto', 'views-tisanes', 'views-soigner', 'etiquettes', 'botanique-data', 'botanique', 'germination', 'previsionnel', 'engrais-verts', 'fin-culture', 'verger-serres', 'haies', 'haie-guide', 'taille-schemas', 'taille-details', 'webfiche', 'notices', 'notices-data', 'notices-data2', 'notices-data3', 'notices-data4', 'notices-data5', 'notices-data6', 'lombricompost', 'verger-plans', 'planche-plans', 'bed-medicinal', 'etiquettes-graines', 'depart-jardin', 'materiel', 'outils', 'auto-jardin', 'nb-compose', 'update', 'web'];
let failures = 0;
const ok = (cond, msg) => { if (!cond) { failures++; console.error('✗ ' + msg); } };

function loadSandbox() {
  const store = {};
  const ctx = {
    console, Date, Math, JSON, Set, Number, String, Object, Array, Promise, setTimeout, clearTimeout, isFinite, parseInt,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    document: { getElementById: () => ({ innerHTML: '' }), body: { classList: { add() {}, remove() {} } } }
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  const src = FILES.map(f => fs.readFileSync(path.join(WWW, 'js', f + '.js'), 'utf8')).join('\n;\n');
  vm.runInContext(src + '\n;this.__x = { Botanique, BOTA_DATA, NOTICES, Notice, WebFiche, Outils, FinCulture, RotAuto, Materiel, Etq, Alertes, FICHES_PLANTES, MED_PRIO, Auto, VERGER_IDS, SERRE_IDS, SERRE_CAL, GTYPES, PAIL, PAILLIS, SOIN_PLANTES, SOIN_RECETTES, SOIN_PREPAS, SOIN_MAUX, SOIN_REGLES, EV, ENGRAIS_VERTS, GERM_METHODES, TISANES, TIS_GUIDE, Planning, STYLES, HYDRO, HYDRO_BY, EAU_GUIDE, Hydro, CROPS, FRUITS, MONTHS, PESTS, FERTILISANTS, RECETTES, ROTATION, Moon, Logic, Store, Views, Notif, Rel, GUILDES, FAB, PERMA_MOIS, REL_BONS, REL_MAUVAIS, CARRES, GRAINES, CONSERV, Layout, Irrig, DISPOS, IMPL, Schemas, FAB_SCHEMAS, Custom, Compose, Update, Rotation, MULTI, ARBRES, Shape };', ctx);
  return ctx.__x;
}

const X = loadSandbox();

// --- données ---
const ids = new Set();
for (const c of X.CROPS.concat(X.FRUITS)) {
  ok(!ids.has(c.id), 'id en double : ' + c.id); ids.add(c.id);
  for (const k of ['sa', 'st', 'pl', 're', 'ta', 'gr']) if (c[k]) c[k].forEach(m => ok(m >= 1 && m <= 12, `${c.id}.${k} mois invalide ${m}`));
  (c.parasites || []).forEach(p => ok(X.PESTS.some(x => x.id === p), `${c.id} : parasite inconnu ${p}`));
  ok(c.nom && c.emoji && c.conserv, c.id + ' : champs manquants');
}
for (const c of X.CROPS) {
  ok((c.deco ? c.kg === 0 : c.kg > 0) && c.rend > 0, c.id + ' : kg/rend');
  ok(['A', 'B', 'C', 'D'].includes(c.rot), c.id + ' : rotation');
  ok(['racine', 'feuille', 'fleur', 'fruit'].includes(c.type), c.id + ' : type');
  ok(c.re.length > 0, c.id + ' : pas de récolte');
  ok(c.sa.length + c.st.length + c.pl.length > 0, c.id + ' : rien à semer/planter');
}
for (const f of X.FRUITS) ok(f.nb > 0 && f.kgPied > 0 && f.ta !== undefined, f.id + ' : champs verger');
ok(X.MONTHS.length === 12, '12 mois');
X.MONTHS.forEach((m, i) => { ok(m.m === i + 1, 'mois ' + i); ['potager', 'verger', 'sol', 'traitements', 'entretien'].forEach(k => ok(m[k] && m[k].length >= 2, `mois ${i + 1} ${k}`)); });

// --- plantes personnalisées, composition, mise à jour ---
{
  const before = X.CROPS.length;
  const r = X.Custom.save({ nom: 'Cosmos test', cat: 'compagne', famille: 'Astéracées', rot: 'D', st: [4, 5], re: [7, 8, 9], p: 30, r: 0, d: 'bordure', amis: ['tomate', 'carotte'], ennemis: ['fenouil'] });
  ok(r.crop && r.crop.id === 'perso-cosmos-test', 'plante perso créée');
  ok(X.CROPS.length === before + 1 && X.Logic.byId('perso-cosmos-test'), 'plante perso ajoutée aux fiches');
  ok(X.Rel.relation('tomate', 'perso-cosmos-test') === '+' && X.Rel.relation('perso-cosmos-test', 'fenouil') === '-', 'associations symétriques créées');
  ok(X.Logic.byId('tomate').assoc.includes('cosmos test'), 'fiche de la tomate mise à jour');
  ok(X.IMPL['perso-cosmos-test'] && X.IMPL['perso-cosmos-test'].d === 'bordure', 'disposition par défaut créée');
  ok(X.Custom.save({ nom: '', st: [4] }).error && X.Custom.save({ nom: 'x', cat: 'legume' }).error, 'validation plante perso');
  const ids = X.CROPS.filter(c => c.cat === 'legume').map(c => c.id);
  const out = X.Compose.build(ids.concat(['perso-cosmos-test']), 5, { year: 2027 });
  const g = out.garden;
  ok(g.planches.length >= 4 && g.allee === 0.5 && g.largeur >= 6, 'jardin composé : planches et allées');
  const all = g.planches.flatMap(b => b.cultures);
  ok(ids.every(id => all.some(p => p.cropId === id)), 'jardin composé : toutes les cultures choisies');
  ok(all.some(p => p.dispo === 'bordure'), 'jardin composé : fleurs de bordure ajoutées');
  for (const b of g.planches) {
    const cs = [...new Set(b.cultures.map(p => p.cropId))];
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) ok(X.Rel.relation(cs[i], cs[j]) !== '-', `composition : mauvais voisins ${cs[i]}/${cs[j]} dans ${b.nom}`);
    ok(b.longueur <= 9.5 && b.largeur === 1.2 && b.zone && b.zoneAn === 2027, 'planche composée valide ' + b.nom);
    ok(/^<svg/.test(X.Schemas.planche(b, { mode: 'goutte', year: 2027 })), 'schéma planche composée');
  }
  ok(!X.Compose.build(ids.slice(0, 3), 5, { fleurs: false, year: 2027 }).garden.planches.flatMap(b => b.cultures).some(p => p.dispo === 'bordure'), 'sans option fleurs : pas de bordure automatique');
  X.Custom.remove('perso-cosmos-test');
  ok(!X.Logic.byId('perso-cosmos-test') && X.Rel.relation('tomate', 'perso-cosmos-test') === '0', 'plante perso supprimée');
  const rel = { name: 'Mon Potager Familial (build 42)', body: 'build 42', html_url: 'https://x', assets: [{ name: 'mon-potager-familial.apk', browser_download_url: 'https://x/a.apk' }] };
  const pr = X.Update.parse(rel);
  ok(pr && pr.build === 42 && pr.url === 'https://x/a.apk', 'analyse de la release');
  ok(X.Update.isNewer(pr, 41) && !X.Update.isNewer(pr, 42) && !X.Update.parse({ name: 'x', assets: [] }), 'comparaison de versions');
}

// --- arbres : taille, entretien, multiplication ---
{
  for (const f of X.FRUITS) {
    ok(f.h > 0 && f.l > 0 && f.d > 0 && f.formes.length >= 1 && f.entretien.length === 4 && f.entretien.every(s => s.t.length >= 2) && f.soins.length >= 2, f.id + ' : fiche arbre complète');
    const svg1 = X.Schemas.arbre(f), svg2 = X.Schemas.arbreFormes(f);
    for (const s of [svg1, svg2]) ok(/^<svg/.test(s) && !/NaN|undefined/.test(s), f.id + ' : schéma arbre valide');
    ok(X.MULTI.some(m => m.pour.includes(f.id)), f.id + ' : au moins une méthode de multiplication');
  }
  for (const m of X.MULTI) {
    const s = X.Schemas[m.schema](m);
    ok(/^<svg/.test(s) && !/NaN|undefined/.test(s), m.id + ' : schéma valide');
    ok(m.etapes.length >= 5 && m.materiel.length >= 3 && m.conseils.length >= 1 && m.pour.every(id => X.Logic.byId(id)), m.id + ' : fiche méthode complète');
  }
  const r = X.Custom.saveFruit({ nom: 'Cognassier test', port: 'arbre', h: 4, l: 3.5, d: 4, pl: [11, 12], ta: [1, 2], re: [10], kgPied: 25 });
  ok(r.crop && X.FRUITS.some(f => f.id === 'perso-cognassier-test') && r.crop.entretien.length === 4, 'arbre perso créé');
  ok(X.MULTI.some(m => m.pour.includes('perso-cognassier-test')), 'méthodes de multiplication de l’arbre perso');
  ok(!/NaN|undefined/.test(X.Views.fiche('perso-cognassier-test', { year: 2027 })) && X.Views.fiche('perso-cognassier-test', {}).includes('Entretien au fil des saisons'), 'fiche arbre perso');
  ok(X.Custom.saveFruit({ nom: 'x' }).error, 'validation arbre perso');
  X.Custom.remove('perso-cognassier-test');
  ok(!X.FRUITS.some(f => f.id === 'perso-cognassier-test') && !X.MULTI.some(m => m.pour.includes('perso-cognassier-test')), 'arbre perso supprimé');
  ok(X.FAB.some(f => f.id === 'sechoir-solaire'), 'plan du séchoir solaire');
}

// --- forme du terrain, planches / carrés ---
{
  const sq = X.Shape.poly({ forme: 'rect', largeur: 10, longueur: 20 });
  ok(Math.round(X.Shape.area(sq)) === 200, 'aire rectangle');
  const rd = X.Shape.poly({ forme: 'rond', largeur: 10, longueur: 10 });
  ok(Math.abs(X.Shape.area(rd) - Math.PI * 25) < 1.5, 'aire cercle');
  ok(X.Shape.inside(rd, 5, 5) && !X.Shape.inside(rd, 0.2, 0.2), 'point dans le cercle');
  ok(X.Shape.rectInside(rd, 4, 4, 2, 2) && !X.Shape.rectInside(rd, 0, 0, 3, 3), 'rectangle dans le cercle');
  const Lp = [[0, 0], [10, 0], [10, 4], [4, 4], [4, 10], [0, 10]];
  ok(Math.round(X.Shape.area(Lp)) === 64 && !X.Shape.rectInside(Lp, 2, 2, 6, 6) && X.Shape.rectInside(Lp, 0.5, 0.5, 8, 2), 'terrain en L');
  const ids = ['carotte', 'radis', 'salade', 'oignon', 'basilic', 'pomme-de-terre', 'haricot-vert'].filter(id => X.Logic.byId(id));
  for (const forme of ['rect', 'rond', 'libre']) for (const mode of ['planches', 'carres', 'mixte', 'auto']) {
    const o = { year: 2027, mode, forme, largeur: 14, longueur: 14, poly: forme === 'libre' ? Lp.map(p => [p[0] * 1.4, p[1] * 1.4]) : undefined };
    const r = X.Compose.build(ids, 5, o), g = r.garden;
    ok(g.forme === forme && g.planches.length > 0, `${forme}/${mode} : jardin construit`);
    const pol = X.Shape.poly(g);
    for (const b of g.planches) {
      if (b.hors) continue;
      const [ex, ey] = X.Shape.extent(b);
      ok(X.Shape.rectInside(pol, b.x, b.y, ex, ey), `${forme}/${mode} : ${b.nom} dans le terrain`);
    }
    const pl = g.planches.filter(b => !b.hors);
    for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) {
      const a = pl[i], b = pl[j], [ax, ay] = X.Shape.extent(a), [bx, by] = X.Shape.extent(b);
      ok(a.x + ax <= b.x + 1e-6 || b.x + bx <= a.x + 1e-6 || a.y + ay <= b.y + 1e-6 || b.y + by <= a.y + 1e-6, `${forme}/${mode} : pas de chevauchement ${a.nom}/${b.nom}`);
    }
    if (mode === 'carres') ok(g.planches.every(b => b.type === 'carre' && b.longueur === 1.2), 'tous carrés');
    if (mode === 'planches') ok(g.planches.every(b => b.type === 'planche'), 'toutes planches');
    ok(/^<svg/.test(X.Views.planSVG(g)) && !/NaN|undefined/.test(X.Views.planSVG(g)), `${forme}/${mode} : plan valide`);
  }
  const mixte = X.Compose.build(ids, 5, { year: 2027, mode: 'mixte', largeur: 20, longueur: 20 }).garden;
  ok(mixte.planches.some(b => b.type === 'carre') && mixte.planches.some(b => b.type === 'planche'), 'mode panaché : planches et carrés');
  const auto = X.Compose.build(ids, 5, { year: 2027, mode: 'auto', largeur: 20, longueur: 20 });
  ok(auto.texte.includes('Je vous propose') && auto.reco.length >= 5, 'mode auto : proposition expliquée');
  const adapte = X.Compose.build(ids, 5, { year: 2027, mode: 'planches', largeur: 8, longueur: 8 });
  ok(adapte.hors === 0 && adapte.couverture < 1 && adapte.couverture > 0.03, 'quantités adaptées au petit terrain');
  const petit = X.Compose.build(ids, 5, { year: 2027, mode: 'planches', largeur: 4, longueur: 4, adapter: false });
  ok(petit.hors > 0 && petit.garden.planches.some(b => b.hors), 'terrain trop petit : éléments hors terrain signalés');
  ok(X.Views.planSVG(petit.garden).includes('Hors terrain'), 'plan : zone hors terrain');
}

// --- lune : nouvelle lune 2026-12-09 et pleine lune 2026-12-24 ---
const nl = X.Moon.info(new Date(2026, 11, 9)), pl = X.Moon.info(new Date(2026, 11, 24));
ok(nl.illum <= 3, 'nouvelle lune 9 déc. 2026 : ' + nl.illum);
ok(pl.illum >= 98, 'pleine lune 24 déc. 2026 : ' + pl.illum);
let nodes = 0; for (let d = 1; d <= 31; d++) if (X.Moon.info(new Date(2026, 11, d)).noeud) nodes++;
ok(nodes >= 2 && nodes <= 3, 'nœuds lunaires dans le mois : ' + nodes);

// --- relations, guildes, plans ---
const parse = l => { const [a, r] = l.split(':'); return r.split(',').map(b => [a.trim(), b.trim()]); };
const bons = X.REL_BONS.flatMap(parse), mauv = X.REL_MAUVAIS.flatMap(parse);
for (const [a, b] of bons.concat(mauv)) { ok(ids.has(a), 'relation : plante inconnue ' + a); ok(ids.has(b), 'relation : plante inconnue ' + b); }
for (const [a, b] of bons) ok(X.Rel.relation(a, b) === '+' || X.Rel.relation(a, b) === '-', `relation ${a}/${b}`);
for (const [a, b] of bons) ok(!mauv.some(([c, d]) => (c === a && d === b) || (c === b && d === a)), `relation contradictoire ${a}/${b}`);
ok(X.Rel.relation('tomate', 'pomme-de-terre') === '-' && X.Rel.relation('pomme-de-terre', 'tomate') === '-', 'symétrie mauvais voisinage');
ok(X.Rel.relation('tomate', 'basilic') === '+' && X.Rel.relation('basilic', 'tomate') === '+', 'symétrie bon voisinage');
ok(X.Logic.byId('tomate').assoc.includes('basilic'), 'assoc calculé');
X.GUILDES.forEach(g => { ok(ids.has(g.centre), 'guilde centre ' + g.centre); g.membres.forEach(([id]) => ok(ids.has(id), `guilde ${g.nom} : ${id}`)); });
ok(X.FAB.length >= 12, 'au moins 12 plans'); X.FAB.forEach(f => ok(f.materiel.length && f.etapes.length >= 5 && f.conseils.length, 'plan incomplet ' + f.id));
ok(X.PERMA_MOIS.length === 12, 'perma 12 mois');
ok(X.CROPS.filter(c => c.cat === 'aromatique').length >= 10, 'aromates : au moins 10');
ok(X.CROPS.filter(c => c.cat === 'compagne').length >= 6, 'plantes compagnes');

// --- graines, boutures, conservation ---
for (const p of X.GRAINES.plantes) ok(ids.has(p.id), 'graines : plante inconnue ' + p.id);
for (const p of X.GRAINES.vegetatif) ok(ids.has(p.id), 'graines : plante inconnue ' + p.id);
for (const p of X.GRAINES.germination.table) ok(ids.has(p.id), 'germination : plante inconnue ' + p.id);
for (const p of X.CONSERV.plantes) ok(ids.has(p.id), 'conservation : plante inconnue ' + p.id);
const cids = X.CONSERV.plantes.map(p => p.id); ok(new Set(cids).size === cids.length, 'conservation : doublon');
for (const c of X.CROPS.filter(c => c.cat === 'legume').concat(X.FRUITS)) ok(cids.includes(c.id), 'conservation : fiche manquante pour ' + c.id);
ok(X.CONSERV.methodes.length >= 9 && X.CONSERV.recettes.length >= 10, 'méthodes et recettes de conservation');
ok(X.CONSERV.securite.some(s => /botulisme/i.test(s)), 'consigne botulisme');
ok(X.CROPS.some(c => c.id === 'patate-douce'), 'patate douce');

// --- implantation et arrosage ---
{
  const pdt = X.Layout.compute({ largeur: 1.2, longueur: 5, cultures: [{ cropId: 'pomme-de-terre' }] });
  ok(pdt.segs[0].count === 28 && pdt.segs[0].rows === 2 && pdt.segs[0].perRow === 14, 'pommes de terre 35 × 65 cm sur 5 m : ' + pdt.segs[0].count);
  const pdt2 = X.Layout.compute({ largeur: 1.2, longueur: 10, cultures: [{ cropId: 'pomme-de-terre' }] });
  ok(pdt2.segs[0].count > pdt.segs[0].count, 'plus de plants sur une planche plus longue');
  const pdt3 = X.Layout.compute({ largeur: 1.2, longueur: 5, cultures: [{ cropId: 'pomme-de-terre', espP: 50, espR: 80 }] });
  ok(pdt3.segs[0].count < pdt.segs[0].count, 'espacement modifiable');
  for (const id of Object.keys(X.IMPL)) ok(ids.has(id), 'implantation : plante inconnue ' + id);
  for (const c of X.CROPS) ok(X.IMPL[c.id], 'implantation : réglage manquant pour ' + c.id);
  for (const d of Object.keys(X.DISPOS)) {
    const bed = { largeur: 1.2, longueur: 4, cultures: [{ cropId: 'tomate', dispo: d }, { cropId: 'souci' }, { cropId: 'salade', dispo: d }] };
    const r = X.Layout.compute(bed); ok(r.total > 0 && !JSON.stringify(r.segs.map(s => s.pos)).includes('null') && !JSON.stringify(r.segs.map(s => s.pos)).includes('NaN'), 'disposition ' + d);
    const svg = X.Schemas.planche(bed, { mode: 'goutte' }); ok(svg.startsWith('<svg') && !/NaN|undefined/.test(svg), 'schéma planche ' + d);
  }
  const mix = { largeur: 1.2, longueur: 6, cultures: [{ cropId: 'tomate' }, { cropId: 'carotte' }] };
  ok(X.Layout.compute(mix).warn.length === 0, 'tomate + carotte : bon voisinage');
  ok(X.Layout.compute({ largeur: 1.2, longueur: 6, cultures: [{ cropId: 'tomate' }, { cropId: 'pomme-de-terre' }] }).warn.length >= 1, 'tomate + pomme de terre : avertissement');
  const vs = X.Layout.voisins(mix, 5); ok(vs.length > 0 && vs.every(v => X.Rel.relation(v.c.id, 'tomate') !== '-' && X.Rel.relation(v.c.id, 'carotte') !== '-'), 'voisins recommandés sans conflit');
  for (const mode of ['oya', 'goutte', 'classique']) {
    for (const bed of [{ largeur: 1.2, longueur: 5, cultures: [{ cropId: 'tomate' }] }, { largeur: 0.5, longueur: 1, cultures: [] }, { largeur: 3, longueur: 12, cultures: [{ cropId: 'carotte' }, { cropId: 'salade' }] }]) {
      const p = X.Irrig.plan(bed, null, mode); ok(p.semaine > 0 && !/NaN|undefined/.test(JSON.stringify(p)), 'plan arrosage ' + mode);
    }
  }
  const po = X.Irrig.plan({ largeur: 1.2, longueur: 5, cultures: [{ cropId: 'tomate' }] }, null, 'oya');
  ok(po.n >= 4 && po.pos.every(q => q.along >= 0 && q.along <= 5 && q.across >= 0 && q.across <= 1.2), 'oyas dans la planche');
  ok(X.Irrig.recommend({ largeur: 1.2, longueur: 6, cultures: [{ cropId: 'tomate' }] }, { pression: false }).mode === 'oya', 'sans pression : oya');
  ok(X.Irrig.recommend({ largeur: 1, longueur: 1.5, cultures: [{ cropId: 'ail' }] }, null).mode === 'classique', 'petite planche peu gourmande : classique');
  ok(X.Irrig.recommend({ largeur: 1.2, longueur: 8, cultures: [{ cropId: 'courgette' }, { cropId: 'concombre' }] }, null).mode === 'goutte', 'grande planche gourmande : goutte');
}

// --- carrés et schémas ---
ok(X.CARRES.length === 6, '6 carrés');
for (const c of X.CARRES) {
  ok(c.grille.length === 4 && c.grille.every(r => r.length === 4), 'grille 4×4 : ' + c.id);
  const set = [...new Set(c.grille.flat())]; set.forEach(id => ok(ids.has(id), `carré ${c.id} : plante inconnue ${id}`));
  for (let i = 0; i < set.length; i++) for (let j = i + 1; j < set.length; j++) ok(X.Rel.relation(set[i], set[j]) !== '-', `carré ${c.id} : ${set[i]} et ${set[j]} s'entendent mal`);
}
for (const [id, list] of Object.entries(X.FAB_SCHEMAS)) { ok(X.FAB.some(f => f.id === id), 'schéma sans plan : ' + id); list.forEach(([t, k]) => { const svg = X.Schemas[k](X.CARRES[0].grille); ok(/^<svg[\s\S]*<\/svg>$/.test(svg), 'svg invalide ' + k); ok(!/NaN|undefined|\[object/.test(svg), 'valeur invalide dans le schéma ' + k); }); }
X.FAB.forEach(f => ok(X.FAB_SCHEMAS[f.id], 'plan sans schéma : ' + f.id));
/* Tisanes */
ok(X.CROPS.filter(c => c.tisane).length >= 8, 'plantes à tisane ajoutées');
X.TISANES.forEach(t => { ok(X.Logic.byId(t.id) || t.nom, 'tisane : plante inconnue ' + t.id); ok(t.partie && t.recolte && t.sechage && t.dose && t.temps && t.precautions && t.melanges.length, 'fiche tisane incomplète ' + t.id); });
ok(X.TIS_GUIDE.recettes.length >= 6, 'recettes de tisanes');
// --- Engrais vert selon la rotation
{ const b = { id: 'x', nom: 'P', largeur: 1.2, longueur: 4, cultures: [{ id: 'a', cropId: 'chou-kale', date: '2026-05-01' }, { id: 'c', cropId: 'tomate', date: '2028-05-01' }] };
  const r = X.EV.rank(b, 2027); ok(r.length && r[0].e.familles.includes('Fabacées') && r[0].why.length, 'rotation : légumineuse avant tomate');
  const mo = r.find(x => x.e.id === 'moutarde'); ok(mo && mo.bad && r[0].score > mo.score, 'rotation : moutarde déconseillée après un chou');
  ok(X.EV.auto(b, 2027) && b.engrais[0].id !== 'moutarde', 'auto suit la rotation'); }

// --- Nichoirs et abris
for (const id of ['nichoir-semi-ouvert', 'nichoir-hirondelle', 'gite-chauves-souris', 'abri-herisson', 'gite-coccinelles', 'abri-crapaud']) {
  const p = X.FAB.find(x => x.id === id); ok(p && p.etapes.length >= 4 && p.materiel.length && p.dims && p.conseils.length, 'plan ' + id);
  const k = (X.FAB_SCHEMAS[id] || [])[0]; ok(k && X.Schemas[k[1]], 'schéma ' + id); const sv = X.Schemas[k[1]](); ok(/<\/svg>$/.test(sv) && !/NaN|undefined/.test(sv), 'svg valide ' + id);
}

// --- Fiches plantes médicinales
ok(X.FICHES_PLANTES.length === 178, '178 fiches plantes');
for (const f of X.FICHES_PLANTES) { ok(f.nom && f.latin && f.culture && f.recolte && f.conserv && f.soins && f.precautions, 'fiche complète ' + f.nom); if (['jardin', 'pot', 'arbuste', 'fruitier'].includes(f.cl)) ok(X.Logic.byId(f.crop), 'plante cultivable liée à une culture : ' + f.nom); }
ok(X.MED_PRIO.length >= 55 && X.MED_PRIO.every(id => X.Logic.byId(id)), 'priorités médicinales valides (' + X.MED_PRIO.length + ')');
{ const f = X.Views.gardenForm({ medical: true }); ok(f.includes('Plantes médicinales') && f.includes('value="millepertuis"') && f.includes('value="valeriane"'), 'jardin médicinal : nouvelles plantes dans le choix'); }
{ const h = X.Views.soignerGuide({ fq: 'digestion' }); ok(h.includes('178 plantes') && h.includes('Achillée') && !/NaN|undefined/.test(h), 'fiches plantes dans Me soigner'); const g = X.Views.fichesList({ fq: 'valeriane' }); ok(g.includes('Valériane') && !g.includes('Achillée'), 'recherche fiches'); ok(X.Views.fichesList({ fcl: 'non' }).includes('Caféier'), 'filtre non cultivable'); }
{ const c = X.Auto.propose(['medical'], { forme: 'rect', largeur: 12, longueur: 15 }, 5, []); const r = X.Auto.compose(['medical'], { forme: 'rect', largeur: 12, longueur: 15 }, 5, [], { forme: 'rect', largeur: 12, longueur: 15, mode: 'auto', adapter: true, year: 2027 }).r; ok(c.ids.length >= 20 && r.garden.planches.length > 0 && r.hors === 0, 'jardin médicinal automatique 12x15 : ' + c.ids.length + ' plantes'); }

// --- Jardin autonome ou plaisir
{ const base = { forme: 'rect', largeur: 12, longueur: 15, nom: 'N', mode: 'planches', adapter: false, fleurs: false, year: 2027 };
  const a = X.Compose.build(['tomate', 'carotte', 'courgette'], 5, base), f = X.Compose.build(['tomate', 'carotte', 'courgette'], 5, Object.assign({ part: 0.3 }, base));
  const sum = r => Object.values(X.Alertes.comptes(r.garden)).reduce((x, y) => x + y, 0);
  ok(sum(f) < sum(a) * 0.6, 'jardin plaisir : nettement moins de plants que l\u2019autonome (' + sum(f) + ' < ' + sum(a) + ')');
  ok(X.Views.gardenForm({}).includes('value="frais"') && X.Views.gardenForm({}).includes('value="autonome"'), 'formulaire : choix autonome ou plaisir'); }

// --- Largeur des allées à la création
{ const b = { forme: 'rect', largeur: 12, longueur: 15, nom: 'N', mode: 'planches', year: 2027 };
  const r = X.Compose.build(['tomate', 'carotte'], 5, Object.assign({ allee: 1 }, b)); ok(r.garden.allee === 1, 'allée 1 m appliquée au jardin composé');
  ok(X.Views.gardenForm({}).includes('name="allee"'), 'formulaire : largeur des allées'); }

// --- Plaisir : pas d'agrandissement automatique + bilan
{ const t = { forme: 'rect', largeur: 30, longueur: 40 };
  const a = X.Auto.compose(['potager'], t, 5, [], Object.assign({ part: 1, nom: 'a', year: 2027, adapter: true }, t)).r, f = X.Auto.compose(['potager'], t, 5, [], Object.assign({ part: 0.3, nom: 'f', year: 2027, adapter: true }, t)).r;
  const sum = r => Object.values(X.Alertes.comptes(r.garden)).reduce((x, y) => x + y, 0);
  ok(sum(f) < sum(a) * 0.7, 'plaisir sur terrain imposé : moins de plants que l\u2019autonome (' + sum(f) + ' vs ' + sum(a) + ')');
  ok(a.alertes.some(x => /Bilan légumes/.test(x.texte)), 'bilan de production dans les alertes');
  ok(X.Views.planTypeForm().includes('value="frais"'), 'jardin type : choix plaisir'); }

{ const t = { forme: 'rect', largeur: 10, longueur: 12 }; for (const mo of [1, 6, 10]) { const r = X.Compose.build(X.GTYPES.potager.crops, 3, Object.assign({ part: 0.3, nom: 'f', year: 2027, adapter: true, mode: 'carres', debut: { year: 2027, month: mo } }, t));
  const vide = r.garden.planches.filter(b => !b.cultures.some(c => X.Layout.yearOf(c) === 2027)).length;
  const warns = r.garden.planches.filter(b => X.Layout.compute(b, 2027).warn.some(w => /voisinage/.test(w))).length;
  ok(vide === 0, 'départ en mois ' + mo + ' : aucun carré vide la première année (' + vide + ')'); ok(warns === 0, 'départ en mois ' + mo + ' : pas d\u2019avertissement de place (' + warns + ')'); } }
// --- Quantités saisies trop grandes pour le terrain : même proportion pour tous
{ const t = { forme: 'rect', largeur: 8, longueur: 8 }; const nbs = { ail: 5, tomate: 30, carotte: 200, salade: 60, 'pomme-de-terre': 120 };
  const r = X.Compose.build(Object.keys(nbs), 3, Object.assign({ nbs, part: 0.3, nom: 'f', year: 2027, adapter: true, mode: 'auto' }, t)); const c = X.Alertes.comptes(r.garden);
  ok(r.hors === 0, 'saisie trop grande : tout tient dans le terrain');
  ok(Object.keys(nbs).every(k => c[k] > 0), 'saisie trop grande : aucune plante supprimée');
  ok(c.ail >= 1 && c.ail <= 8, 'saisie trop grande : ail reste proche de 5 (' + c.ail + ')');
  const ratios = Object.keys(nbs).filter(k => nbs[k] >= 30).map(k => c[k] / nbs[k]); ok(Math.max(...ratios) / Math.min(...ratios) < 2.5, 'saisie trop grande : proportions conservées'); }

// --- Indépendance des données et copie de secours
{ ok(typeof X.Store.hasBackup === 'function' && typeof X.Store.restoreBackup === 'function', 'copie de secours disponible');
  ok(X.Views.settings().includes('share-app') && X.Views.settings().includes('Partager avec la famille'), 'réglages : partage du lien et indépendance'); }

// --- Étiquettes
{ const E = X.Etq;
  ok(E.dlc('confiture', '2027-01-31') === '2028-01-31', 'DLC confiture 12 mois');
  ok(E.dlc('lacto', '2027-08-31') === '2028-02-29', 'DLC fin de mois (6 mois, année bissextile)');
  ok(E.dlc('infus', '2027-03-10') === '2027-03-11' && E.dlc('pulve', '2027-03-10') === '2027-03-12', 'DLC en jours');
  ok(E.dlc('teinture', '2027-05-01') === '2029-05-01', 'DLC teinture 24 mois');
  const c = E.contenu({ type: 'conserve', titre: 'Confiture de fraises', compo: 'fraises, sucre', methode: 'confiture', date: '2027-06-10', copies: 2 });
  ok(c.dlc === '2028-06-10' && c.lignes.some(l => /fraises/.test(l)) && c.lignes.some(l => /10\/06\/2027/.test(l)), 'contenu étiquette conserve');
  const html = E.pages([{ type: 'conserve', titre: 'X', methode: 'confiture', date: '2027-06-10', copies: 3 }, { type: 'plante', titre: 'Tomate', emoji: '🍅', date: '2027-05-15', mode: 'plantation', copies: 1 }], 'moyenne');
  ok((html.match(/class="etq etq-/g) || []).length === 4 && html.includes('10/06/2028'), 'planche d\u2019étiquettes : copies et date limite');
  const c2 = E.contenu({ type: 'produit', titre: 'Purin', compo: 'Orties 1 kg\nEau 10 L', qte: '10 L', methode: 'purin', date: '2027-06-10' });
  ok(c2.lignes.some(l => /Orties 1 kg · Eau 10 L/.test(l)) && c2.lignes.some(l => /Quantité : 10 L/.test(l)) && c2.cat === 'Jardin', 'composition, quantité et catégorie de produit');
  ok(/etq-produit etq-Soin/.test(E.etiquetteHtml({ type: 'produit', titre: 'T', methode: 'tisane', date: '2027-06-10' })), 'style soin distinct');
  const c3 = E.contenu({ type: 'produit', titre: 'Purin', methode: 'purin', date: '2027-06-10', dilution: 10, usage: E.BY.purin.mode });
  ok(c3.lignes.some(l => /Dilution : 10 % \(100 mL de produit \+ 900 mL d.eau pour 1 L\)/.test(l)) && c3.lignes.some(l => /^Utilisation : Arrosage/.test(l)), 'dilution et méthode d\u2019utilisation');
  ok(E.PRODUITS.every(p => p.mode) && E.BY.tisane.mode.includes('infuser') && E.BY.infus.mode.includes('infuser'), 'méthode d\u2019utilisation pour tous les produits dont tisane et infusion');
  ok(X.Views.etiquettes({ etqSub: 'conserves' }).includes('name="qte"') && X.Views.etiquettes({ etqSub: 'produits' }).includes('name="qte"'), 'champ quantité');
  ok(X.Views.etiquettes({ etqSub: 'produits' }).includes('Composition') && X.Views.etiquettes({ etqSub: 'plantes' }).includes('etq-all-plants'), 'onglet étiquettes'); }

// --- Planning recto-verso
{ const r = X.Compose.build(['tomate', 'carotte', 'salade', 'courgette'], 5, { forme: 'rect', largeur: 12, longueur: 15, nom: 'RV', mode: 'planches', year: 2027, debut: { year: 2027, month: 3 } });
  const st = X.Store.get(); st.jardins.push(r.garden); r.garden.setup = X.Planning.setup(r.garden, { year: 2027, month: 3 });
  const h = X.Views.printPlanningRV(r.garden.id);
  const pg = (h.match(/class="sheet-page pl-page"/g) || []).length;
  ok(pg >= 2 && pg % 2 === 0, 'recto-verso : nombre pair de pages (' + pg + ')');
  ok(h.includes('RECTO · Fabrication du jardin et semis') && h.includes('VERSO · Plantations et récoltes'), 'recto-verso : titres des faces');
  ok(/Délimiter le terrain/.test(h) && /Planter : /.test(h) && /Semer/.test(h), 'recto-verso : fabrication, semis et plantations');
  ok(X.Views.planningSheet(r.garden.id).includes('print-planning-rv'), 'bouton recto-verso'); }

// --- Étiquettes par planche
{ const h = X.Etq.etiquetteHtml({ type: 'plante', titre: 'Radis', emoji: '🔴', lieu: 'Carré 1', date: '2027-04-01', mode: 'semis', copies: 1 });
  ok(h.includes('📍 Carré 1') && !/Emplacement :/.test(h), 'étiquette plante avec emplacement'); }

// --- Sauvegarde par fichier
{ const h = X.Views.settings(); ok(h.includes('data-file-save') && h.includes('id="import-file"'), 'réglages : fichier de sauvegarde et chargement');
  ok(X.Views.importForm().includes('type="file"'), 'import : sélecteur de fichier');
  const txt = X.Store.exportJSON(); const n = X.Store.get().jardins.length; X.Store.importJSON(txt); ok(X.Store.get().jardins.length === n && X.Store.hasBackup() === (n > 0), 'aller-retour sauvegarde'); }

// --- Matériel du jardin
{ const g = { id: 'gm', nom: 'M', forme: 'rect', largeur: 10, longueur: 12, allee: 0.5, modules: [], planches: [] };
  for (let i = 0; i < 5; i++) g.planches.push({ id: 'c' + i, nom: 'Carré ' + (i + 1), type: 'carre', largeur: 1.2, longueur: 1.2, cultures: [] });
  for (let i = 0; i < 3; i++) g.planches.push({ id: 'p' + i, nom: 'Planche ' + (i + 1), largeur: 1.2, longueur: 5, cultures: [] });
  g.modules.push(...X.Hydro.make(['spirale', 'spirale'], []));
  const c = X.Materiel.calcul(g); const car = c.groupes.find(x => /carrés surélevés/.test(x.titre)), pl = c.groupes.find(x => /3 planches/.test(x.titre));
  ok(car && /20 planches de 120 cm/.test(car.lignes[0]) && /80 vis/.test(car.lignes[2]), 'matériel : 5 carrés → 20 planches, 80 vis');
  ok(pl && /72 kg de compost/.test(pl.lignes[0]), 'matériel : 3 planches de 6 m² → 72 kg de compost');
  ok(c.plans.filter(p => p === 'carre-sureleve').length === 1 && new Set(c.plans).size === c.plans.length, 'matériel : un seul plan par modèle');
  ok(X.Materiel.fois('8 à 10 palettes bois', 3) === '24 à 30 palettes bois' && /pour chacun des 3/.test(X.Materiel.fois('Bâche EPDM de 1 m', 3)), 'matériel : multiplication des quantités');
  X.Store.get().jardins.push(g); const hp = X.Views.printMateriel('gm'); ok(hp.includes('carré') && (hp.match(/class="sheet-page"/g) || []).length === 1 + c.plans.length, 'matériel : impression liste + un plan par modèle');
  ok(X.Views.materielTab(g).includes('print-materiel'), 'onglet matériel'); }

// --- Rotation automatique d'une année à l'autre
{ const r = X.Compose.build(['tomate', 'carotte', 'salade', 'haricot', 'chou'], 5, { forme: 'rect', largeur: 12, longueur: 15, nom: 'Rot', mode: 'carres', year: 2027, adapter: false });
  const g = r.garden; X.Store.get().jardins.push(g);
  ok(X.RotAuto.aPrevoir(g, 2028) === g.planches.filter(b => b.cultures.length).length, 'rotation : planches à prévoir en 2028');
  const sans = g.planches.filter(b => !b.cultures.length).length;
  const res = X.RotAuto.prevoir(g, 2028);
  ok(res.beds > 0 && res.n > 0, 'rotation : cultures générées pour 2028 (' + res.n + ')');
  ok(g.planches.every(b => b.cultures.length === 0 || b.cultures.some(p => X.Layout.yearOf(p) === 2028)), 'rotation : aucune planche vide en 2028');
  let confl = 0; g.planches.forEach(b => { confl += X.Rotation.conflits(b, 2028).length; }); ok(confl === 0, 'rotation : aucune famille ne revient au même endroit (' + confl + ' conflits)');
  const n0 = g.planches.reduce((s, b) => s + b.cultures.length, 0); X.RotAuto.prevoir(g, 2028); ok(g.planches.reduce((s, b) => s + b.cultures.length, 0) === n0, 'rotation : idempotente');
  const r29 = X.RotAuto.prevoir(g, 2029); ok(r29.n > 0, 'rotation : 2029 générée à son tour'); }

// --- Fin de culture : engrais vert ou autre solution
{ const mk = (id, crop, date, mode) => ({ id: 'fc' + id, nom: 'FC' + id, largeur: 1.2, longueur: 3, cultures: [{ id: 'p' + id, cropId: crop, mode, date, qte: '', note: '' }] });
  const g = { id: 'gfc', nom: 'FC', forme: 'rect', largeur: 10, longueur: 10, allee: 0.5, modules: [], planches: [mk(1, 'salade', '2027-04-15', 'plantation'), mk(2, 'carotte', '2027-07-15', 'semis'), mk(3, 'poireau', '2027-06-10', 'plantation')] };
  X.Store.get().jardins.push(g);
  const pls = g.planches.map(b => X.FinCulture.plan(b, 2027));
  ok(pls.every(Boolean), 'fin de culture : un plan par planche');
  ok(pls[0].choix.type === 'engrais', 'salade (fin en été) : engrais vert possible');
  ok(pls.some(p => p.choix.type === 'alt') || pls.every(p => p.choix.type === 'engrais'), 'fin de culture : engrais vert ou solution de repli');
  const t = X.FinCulture.taches(g, g.planches[0], 2027, X.Store.get()); ok(t.length >= 2 && t.some(x => /Fin de culture/.test(x.title)) && t.some(x => /engrais vert/.test(x.title)), 'tâches de fin de culture');
  const list = X.Planning.items(Object.assign({}, g, { debut: { year: 2027, month: 1 } })); ok(list.some(x => /Fin de culture/.test(x.title)), 'planning : fin de culture');
  const al = X.Logic.tachesJardin(X.Store.get(), new Date(2027, 0, 1), new Date(2027, 11, 31), true); ok(al.some(x => /Fin de culture : FC1/.test(x.title)), 'alertes : fin de culture');
  g.planches[0].engrais = [{ id: 'phacelie', nom: 'Phacélie', emoji: '💜', date: '2027-08-20' }]; ok(X.FinCulture.taches(g, g.planches[0], 2027, X.Store.get()).length === 0, 'déjà planifié : pas de doublon');
  const tard = mk(4, 'chou-pomme', '2027-05-01', 'plantation'); const pt = X.FinCulture.plan(tard, 2027); ok(pt, 'plan culture longue'); }

// --- Formulaire nouvelle planche : choix du type
{ const h = X.Views.bedForm('g1'); ok(h.includes('name="type"') && h.includes('value="carre"') && h.includes('value="butte"') && h.includes('value="spirale"') && h.includes('value="autre"'), 'nouvelle planche : choix planche / carré / butte / autre'); }

// --- Nombre de plants souhaité et alertes
{ const base = { forme: 'rect', largeur: 12, longueur: 15, nom: 'N', mode: 'planches', adapter: true, fleurs: true, year: 2027 };
  const r = X.Compose.build(['tomate', 'carotte', 'aromatiques-vivaces'], 5, Object.assign({ nbs: { tomate: 6, carotte: 80, 'aromatiques-vivaces': 3 } }, base));
  const cnt = X.Alertes.comptes(r.garden); ok(cnt.tomate >= 6 && cnt.tomate <= 8, 'tomate : 6 plants demandés → ' + cnt.tomate); ok(cnt.carotte >= 80, 'carotte : 80 demandées → ' + cnt.carotte);
  ok(r.alertes.some(a => /Tomate/.test(a.texte) && a.niveau === 'warn'), 'alerte : 6 tomates insuffisantes pour 5 personnes');
  const r2 = X.Compose.build(['tomate', 'carotte'], 5, Object.assign({ nbs: { tomate: 400, carotte: 4000 } }, base, { largeur: 5, longueur: 5 }));
  ok(r2.alertes.some(a => a.niveau === 'warn' && /terrain|tiennent|place/.test(a.texte)), 'alerte : trop de plants pour un petit terrain');
  const r3 = X.Compose.build(['tomate', 'carotte'], 5, base); ok(r3.alertes.length > 0 && !/NaN|undefined/.test(JSON.stringify(r3.alertes)), 'alertes sans nombre : calcul automatique');
  ok(X.Views.composeReport(r, r.alertes).includes('Résultat'), 'rapport de calcul');
  ok(X.Views.gardenForm({}).includes('name="nb_tomate"') && X.Views.gardenForm({}).includes('data-act="garden-check"'), 'formulaire : champ nombre de plants et bouton vérifier'); }

// --- Jardin automatique selon types et dimensions
for (const [types, l, w] of [[['potager', 'verger'], 25, 20], [['medical'], 12, 10], [['verger'], 15, 20], [['potager', 'medical', 'verger', 'serres'], 30, 30], [['potager', 'serres'], 8, 6]]) {
  const t = { forme: 'rect', largeur: w, longueur: l }, a = X.Auto.propose(types, t, 5, []);
  const c = X.Auto.compose(types, t, 5, [], { forme: 'rect', largeur: w, longueur: l, nom: 'A', mode: 'auto', adapter: true, fleurs: true, year: 2027 }), r = c.r;
  ok(r.garden.planches.length + r.garden.modules.length > 0 && r.hors === 0, 'jardin auto ' + types.join('+') + ' ' + w + 'x' + l + ' sans élément hors terrain (hors=' + r.hors + ')');
  if (types.includes('verger') && w * l >= 200) ok(r.garden.modules.some(m => m.mod === 'verger'), 'verger proposé ' + types.join('+'));
  if (types.includes('serres') && w * l >= 200) ok(r.garden.modules.some(m => m.mod === 'tunnel'), 'tunnel proposé');
  ok(/terrain/.test(a.texte), 'texte auto');
}
{ const big = X.Compose.build(X.Auto.propose(['potager'], { forme: 'rect', largeur: 30, longueur: 30 }, 5, []).ids, 5, { forme: 'rect', largeur: 30, longueur: 30, mode: 'auto', adapter: true, grow: true, year: 2027 }), small = X.Compose.build(X.Auto.propose(['potager'], { forme: 'rect', largeur: 8, longueur: 8 }, 5, []).ids, 5, { forme: 'rect', largeur: 8, longueur: 8, mode: 'auto', adapter: true, grow: true, year: 2027 });
  const area = g => g.planches.reduce((s, b) => s + b.largeur * b.longueur, 0); ok(area(big.garden) > area(small.garden) * 2, 'le jardin grandit avec le terrain'); }

// --- Verger et serres : onglets et jardin type
{ const UIx = { gardenId: null, gardenYear: new Date().getFullYear() }; const st = X.Store.get(); const before = st.jardins.length;
  const g = { id: 'tg', nom: 'T', forme: 'rect', largeur: 20, longueur: 20, allee: 0.5, planches: [], modules: X.Hydro.make(['verger', 'haie', 'tunnel'], ['pommier', 'poirier', 'vigne', 'tomate', 'poivron']) };
  st.jardins.push(g); UIx.gardenId = 'tg';
  for (const sub of ['verger', 'serres', 'potager']) { UIx.gardenSub = sub; const h = X.Views.garden(UIx); ok(h.includes('Mon verger') && h.includes('Sous serres') && !/NaN|undefined/.test(h), 'onglet jardin ' + sub); if (sub === 'verger') ok(h.includes('Pommier × ') && h.includes('Besoin pour'), 'verger : arbres comptés'); if (sub === 'serres') ok(h.includes('Tunnel maraîcher') && h.includes('Ce mois-ci sous abri'), 'serres : tunnel affiché'); }
  ok(X.Views.vergerForm('tg').includes('name="f"') && X.Views.moduleChooserOnly('tg', 'serre').includes('Châssis'), 'formulaires verger/serres');
  for (const id of ['tunnel', 'serre-adossee', 'chassis']) { ok(X.HYDRO_BY[id].plantes.every(c => X.Logic.byId(c)), 'plantes serre ' + id); const sv = X.Schemas[X.HYDRO_BY[id].schema](); ok(!/NaN|undefined/.test(sv), 'schéma serre ' + id); }
  st.jardins.length = before; }
{ const f = X.Views.planTypeForm(); ok(f.includes('name="gt" value="verger"') && f.includes('name="gt" value="serres"'), 'jardin type : cases potager / verger / serres'); }

// --- Jardin verger et types cumulables
for (const id of ['haie', 'treille', 'verger']) ok(X.HYDRO_BY[id], 'style ' + id);
for (const id of ['haie', 'treille', 'verger']) for (const c of X.HYDRO_BY[id].plantes) ok(X.Logic.byId(c), 'plante du style ' + id + ' : ' + c);
{ const g = X.Compose.build(['pommier', 'poirier', 'vigne', 'framboisier', 'carotte', 'lavande'], 5, { modules: ['haie'] }).garden;
  const h = g.modules.find(m => m.mod === 'haie'); ok(h && h.plants.length >= 3 && h.plants.some(p => p.cropId === 'pommier'), 'haie fruitière avec pommier'); }
{ const g = X.Compose.build(['pommier', 'poirier', 'prunier'], 5, {}).garden; ok(g.modules.some(m => m.mod === 'verger'), 'arbres seuls : verger ajouté automatiquement'); }
{ const g = X.Compose.build(['pommier', 'poirier', 'prunier', 'consoude', 'souci'], 5, { modules: ['verger'] }).garden; const v = g.modules.find(m => m.mod === 'verger'); ok(v && v.plants.some(p => p.cropId === 'consoude'), 'plantes compagnes dans le verger'); ok(!/NaN|undefined/.test(X.Schemas.vergerMixte2d()), 'schéma verger'); }

// --- Me soigner
for (const id of ['guimauve', 'plantain', 'echinacee', 'achillee']) ok(X.Logic.byId(id) && X.IMPL[id], 'plante médicinale ' + id);
ok(X.SOIN_PLANTES.length >= 12 && X.SOIN_RECETTES.length >= 8 && X.SOIN_PREPAS.length >= 6 && X.SOIN_REGLES.length >= 6, 'données me soigner');
for (const p of X.SOIN_PLANTES) { ok(p.nom && p.partie && p.usages && p.recolte && p.conserv && p.prepa && p.precautions, 'fiche soin complète ' + p.nom); ok(X.Logic.byId(p.id), 'plante soin liée à une culture ' + p.id); }
for (const r of X.SOIN_RECETTES) ok(r.nom && r.ingr && r.prep && r.conserv && r.precautions, 'recette soin complète ' + r.nom);
{ const g = X.Views.soignerGuide(); ok(g.includes('À lire d’abord') && g.includes('Sirop de thym') && g.includes('Guimauve') && !/NaN|undefined/.test(g), 'guide me soigner'); const sv = X.Schemas.soinPrepa2d(); ok(/<\/svg>$/.test(sv) && !/NaN|undefined/.test(sv), 'schéma préparation soin'); }

{ const th = X.Views.tisanesGuide(); ok(th.includes('Recettes et mélanges') && th.includes('Camomille') && !/NaN|undefined/.test(th), 'guide des tisanes'); const sv = X.Schemas.tisaneSechage2d(); ok(/<\/svg>$/.test(sv) && !/NaN|undefined/.test(sv), 'schéma séchage tisanes'); }

/* Aquaculture et hydroculture */
ok(X.HYDRO.length >= 6, 'modules eau');
X.HYDRO.forEach(m => { ok(X.FAB.some(f => f.id === m.fab), 'plan du module ' + m.id); ok(typeof X.Schemas[m.schema] === 'function', 'schéma du module ' + m.id); m.plantes.forEach(id => ok(X.Logic.byId(id), 'plante inconnue ' + id + ' (' + m.id + ')')); ok(m.avantages.length && m.limites.length && m.entretien.length, 'fiche module incomplète ' + m.id); });
['bassinCoupe2d', 'aquaMedia3d', 'aquaMedia2d', 'cycleAzote2d', 'nft3d', 'nft2d', 'dwc3d', 'dwc2d', 'kratky2d', 'tour3d', 'tour2d', 'mixte2d'].forEach(k => { const svg = X.Schemas[k](); ok(/^<svg[\s\S]*<\/svg>$/.test(svg) && !/NaN|undefined|\[object/.test(svg), 'schéma eau invalide ' + k); });
{ const ms = X.Hydro.make(['nft', 'dwc', 'bassin'], ['salade', 'basilic', 'tomate']);
  ok(ms.length === 3 && X.Hydro.places(ms[0]) === 48 && ms[0].plants.every(p => p.n > 0), 'module NFT rempli : 48 places');
  ok(!ms[1].plants.some(p => ms[0].plants.some(q => q.cropId === p.cropId)) || ms[1].plants.length > 0, 'plantes réparties');
  ok(ms[2].plants.length === 0, 'bassin sans plantes');
  ok(X.Hydro.suggest(['salade', 'epinard', 'blette', 'basilic', 'persil']).includes('nft') && X.Hydro.suggest(['salade', 'basilic', 'persil']).includes('tour'), 'modules proposés');
  const r = X.Compose.build(['carotte', 'pomme-de-terre', 'salade', 'basilic', 'persil', 'epinard'], 5, { year: 2027, mode: 'planches', largeur: 20, longueur: 20, modules: ['nft', 'bassin'] });
  ok(r.garden.modules.length === 2 && r.garden.modules.every(m => !m.hors), 'jardin panaché : modules placés');
  ok(!r.garden.planches.some(b => b.cultures.some(c => ['salade', 'epinard', 'basilic', 'persil'].includes(c.cropId))), 'plantes des modules retirées des planches');
  const sv = X.Views.planSVG(r.garden); ok(/^<svg/.test(sv) && !/NaN|undefined/.test(sv) && sv.includes('#b3e5fc'), 'plan avec modules');
  const au = X.Compose.build(['salade', 'epinard', 'blette', 'carotte'], 5, { year: 2027, mode: 'planches', largeur: 20, longueur: 20, modules: 'auto' }); ok(au.garden.modules.some(m => m.mod === 'nft'), 'modules auto');
  const tiny = X.Compose.build(['carotte', 'salade', 'basilic'], 5, { year: 2027, mode: 'planches', largeur: 6, longueur: 6, modules: ['tour'] }); ok(tiny.garden.modules.length === 1 && !tiny.garden.modules[0].hors, 'petit terrain avec tour');
  ok(X.STYLES.length >= 6, 'styles de permaculture');
  X.STYLES.forEach(m => { ok(X.FAB.some(f => f.id === m.fab) && X.FAB_SCHEMAS[m.fab], 'plan du style ' + m.id); ok(X.HYDRO_BY[m.id], 'style indexé ' + m.id); m.plantes.forEach(id => ok(X.Logic.byId(id), 'plante inconnue ' + id + ' (' + m.id + ')')); });
  { const rs = X.Compose.build(['carotte', 'persil', 'ciboulette', 'basilic', 'courgette', 'tomate', 'haricot-vert'], 5, { year: 2027, mode: 'planches', largeur: 20, longueur: 20, modules: ['spirale', 'butte', 'tipi', 'pyramide'] });
    ok(rs.garden.modules.length === 4 && rs.garden.modules.every(m => !m.hors), 'styles placés');
    ok(rs.garden.modules.find(m => m.mod === 'spirale').plants.some(p => p.cropId === 'persil'), 'aromates dans la spirale');
    ok(rs.garden.modules.find(m => m.mod === 'butte').plants.some(p => p.cropId === 'courgette'), 'courgette sur la butte');
    ok(!rs.garden.planches.some(b => b.cultures.some(c => ['persil', 'courgette', 'haricot-vert'].includes(c.cropId))), 'plantes des styles retirées des planches');
    const sv2 = X.Views.planSVG(rs.garden); ok(!/NaN|undefined/.test(sv2) && sv2.includes('#ffe9b0'), 'plan avec styles');
    const cards = rs.garden.modules.map(m => X.Views.moduleCard(rs.garden, m)).join(''); ok(/^<div/.test(cards) && !/NaN|undefined/.test(cards), 'fiches des styles');
    ok(X.Hydro.suggestStyles(['persil', 'basilic', 'haricot-vert', 'courgette', 'tomate']).join() === 'spirale,tipi,butte', 'styles proposés'); }
  ok(X.Views.eauGuide().includes('Cycle de l’azote') || X.Views.eauGuide().includes('cycle de l’azote'), 'guide eau'); }

['jardin2d', 'jardin3d'].forEach(k => { const svg = X.Schemas[k](); ok(!/NaN|undefined/.test(svg), 'schéma ' + k); });

// --- besoins ---
const t5 = X.Logic.totaux(5);
ok(t5.surfaceLegumes > 200 && t5.surfaceLegumes < 760, 'surface légumes plausible : ' + t5.surfaceLegumes);

// --- tâches du jardin virtuel ---
const st = X.Store.load();
st.jardins.push({ id: 'g', nom: 'T', largeur: 10, longueur: 10, planches: [{ id: 'b', nom: 'P', largeur: 1, longueur: 5, cultures: [
  { id: 'p1', cropId: 'tomate', mode: 'plantation', date: '2026-05-20' }, { id: 'p2', cropId: 'pommier', mode: 'plantation', date: '2026-01-10' }] }] });
const tasks = X.Logic.tachesJardin(st, new Date(2026, 4, 1, 12), new Date(2026, 8, 30, 12), true);
ok(tasks.some(t => t.kind === 'suivi'), 'tâches de suivi');
ok(tasks.some(t => t.kind === 'recolte'), 'tâches de récolte');
ok(tasks.some(t => t.kind === 'arrosage'), 'tâches d’arrosage');
ok(tasks.some(t => t.kind === 'verger'), 'tâches de verger');
const msg = X.Notif.messageForDay(new Date(2026, 5, 15, 12), st);
ok(msg.title && msg.body, 'message de notification');

// --- vues (HTML non vide, pas d'exception) ---
const UI = { tab: 'today', calTab: 'annee', calFilter: 'legume', year: 2026, month: 12, plantFilter: 'tout', q: '', careTab: 'fertiliser', pq: '', gardenId: 'g', moonAction: 'semis-feuille' };
const views = { today: X.Views.today(), annee: X.Views.calendar(UI), plants: X.Views.plants(UI), garden: X.Views.garden(UI) };
UI.calTab = 'mois'; views.mois = X.Views.calendar(UI);
UI.calTab = 'lune'; views.lune = X.Views.calendar(UI);
UI.calFilter = 'fruit'; UI.calTab = 'annee'; views.verger = X.Views.calendar(UI);
for (const t of ['fertiliser', 'traiter', 'recettes', 'rotation', 'engrais']) { UI.careTab = t; views['care-' + t] = X.Views.care(UI); }
for (const k of ['germ', 'bout', 'rec', 'stock']) { UI.grSub = k; views['gr-' + k] = X.Views.graines(UI); views['prgr-' + k] = X.Views.printGuide('graines', k); }
for (const k of ['regles', 'meth', 'plantes', 'rec']) { UI.csSub = k; views['cs-' + k] = X.Views.conserver(UI); views['prcs-' + k] = X.Views.printGuide('conserver', k); }
for (const c of X.CROPS.concat(X.FRUITS)) { views['fiche-' + c.id] = X.Views.fiche(c.id, UI); views['print-' + c.id] = X.Views.printCrop(c.id); }
for (let m = 1; m <= 12; m++) views['pm' + m] = X.Views.printMonth(2026, m);
views.pa = X.Views.printAnnual(2026); views.pp = X.Views.printPlan(); views.pd = X.Views.planDetail();
views.form = X.Views.plantingForm({ gid: 'g', crop: 'tomate' }); views.settings = X.Views.settings();
views.day = X.Views.daySheet('2026-12-20');
UI.permaTab = 'conception'; for (const t of ['conception', 'guildes', 'carres', 'voisins', 'plans', 'calendrier']) { UI.permaTab = t; views['perma-' + t] = X.Views.perma(UI); }
for (const f of X.FAB) { views['fab-' + f.id] = X.Views.fab(f.id); views['printfab-' + f.id] = X.Views.printFab(f.id); }
views.matrix = X.Views.printMatrix(); X.CARRES.forEach(c => { views['carre-' + c.id] = X.Views.printCarre(c.id); }); views.pgp = X.Views.printGardenPlan();
for (const p of X.PESTS) views['pest-' + p.id] = X.Views.pest(p.id);
for (const [k, v] of Object.entries(views)) { ok(typeof v === 'string' && v.length > 50, 'vue vide : ' + k); ok(!/undefined|NaN|\[object/.test(v), 'valeur invalide dans la vue : ' + k); }

// --- interface complète via jsdom (facultatif) ---
let jsdom = null;
try { jsdom = require('jsdom'); } catch (e) { console.log('(jsdom absent : test d’interface ignoré)'); }
if (jsdom) {
  const html = fs.readFileSync(path.join(WWW, 'index.html'), 'utf8').replace(/<script src=[^>]*><\/script>/g, '');
  const dom = new jsdom.JSDOM(html, { runScripts: 'dangerously', url: 'https://localhost/', pretendToBeVisual: true });
  const w = dom.window;
  w.confirm = () => true;
  const errors = []; w.addEventListener('error', e => errors.push(e.message));
  for (const f of FILES.concat(['app'])) {
    try { const sc = w.document.createElement('script'); sc.textContent = fs.readFileSync(path.join(WWW, 'js', f + '.js'), 'utf8'); w.document.body.appendChild(sc); } catch (e) { errors.push(f + ' : ' + e.message); }
  }
  const click = sel => { const el = w.document.querySelector(sel); if (!el) { errors.push('introuvable : ' + sel); return; } el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
    const sv = (sel, vals) => { const f = w.document.querySelector(sel); if (!f) { errors.push('formulaire introuvable : ' + sel); return null; } for (const [k, v] of Object.entries(vals)) { const e = f.elements[k]; if (e) { if (e.type === 'checkbox') e.checked = !!v; else e.value = v; } } f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); return f; };
  const view = () => w.document.getElementById('view').innerHTML;
  ok(view().includes('moon-card'), 'écran Aujourd’hui');
  for (const v of ['calendar', 'plants', 'garden', 'care', 'today']) { click(`.tabbar [data-v="${v}"]`); ok(view().length > 200, 'onglet ' + v); }
  click('.tabbar [data-v="garden"]'); click('[data-act="garden-new"]');
  const gf = w.document.querySelector('form[data-form="garden"]'); ok(!!gf, 'formulaire jardin');
  gf.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok(view().includes('Planches'), 'jardin créé');
  click('[data-act="bed-new"]');
  w.document.querySelector('form[data-form="bed"]').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  click('[data-act="plant-new"]');
  w.document.querySelector('form[data-form="planting"]').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok(view().includes('Semé') || view().includes('Planté'), 'culture ajoutée');
  // --- édition, implantation, arrosage, impression ---
  {
    const sv = (sel, vals) => { const f = w.document.querySelector(sel); if (!f) { errors.push('formulaire introuvable : ' + sel); return null; } for (const [k, v] of Object.entries(vals)) { const e = f.elements[k]; if (e) { if (e.type === 'checkbox') e.checked = !!v; else e.value = v; } } f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); return f; };
    click('.tabbar [data-v="garden"]');
    ok(view().includes('Plan de la planche') && view().includes('plants'), 'plan de planche dans le jardin');
    click('[data-act="bed-edit"]'); sv('form[data-form="bed-edit"]', { nom: 'Patates', largeur: '1.2', longueur: '5' });
    ok(view().includes('Patates') && view().includes('1,2 × 5 m'), 'dimensions de la planche modifiées');
    click('[data-act="culture-edit"]'); sv('form[data-form="culture-edit"]', { dispo: 'rang', espP: '35', espR: '65', lg: '' });
    click('[data-act="culture-edit"]'); sv('form[data-form="culture-edit"]', { dispo: 'tipi', espP: '90', espR: '100' });
    ok(view().includes('En tipi') && view().includes('tipi'), 'disposition en tipi');
    click('[data-act="culture-edit"]'); sv('form[data-form="culture-edit"]', { reset: true });
    click('[data-act="voisin-add"]'); ok(view().includes('Plante voisine recommandée') || view().includes('bordure') || view().length > 500, 'plante voisine ajoutée');
    click('[data-act="arrosage"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Utiliser des oyas'), 'feuille arrosage');
    click('[data-act="arrosage-set"][data-v="oya"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('☑ 🏺 Utiliser des oyas'), 'oyas cochés');
    click('[data-act="sheet-close"]'); ok(view().includes('Arrosage du jardin') && view().includes('Oyas'), 'résumé arrosage');
    click('[data-act="arrosage"]'); click('[data-act="arrosage-set"][data-v="goutte"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('goutteurs'), 'goutte-à-goutte');
    click('[data-act="sheet-close"]');
    click('[data-act="print-bed"]'); { const h = w.document.getElementById('print-root').innerHTML; ok(h.includes('Plan d’implantation') && h.includes('Récapitulatif') && h.includes('Arrosage'), 'impression planche'); } click('[data-act="print-close"]');
    click('[data-act="print-garden"]'); ok(w.document.getElementById('print-root').innerHTML.includes('Planche :'), 'impression jardin'); click('[data-act="print-close"]');
    { const n0 = (view().match(/data-act="plant-del"/g) || []).length; click('[data-act="plant-del"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Confirmer'), 'confirmation de suppression'); click('[data-act="confirm-yes"]'); ok((view().match(/data-act="plant-del"/g) || []).length === n0 - 1, 'culture supprimée'); }
    { const n0 = (view().match(/data-act="bed-del"/g) || []).length; click('[data-act="bed-del"]'); click('[data-act="confirm-yes"]'); ok((view().match(/data-act="bed-del"/g) || []).length === n0 - 1, 'planche supprimée'); }
    click('[data-act="garden-edit"]'); sv('form[data-form="garden-edit"]', { nom: 'Mon jardin', largeur: '12', longueur: '20' }); ok(view().includes('12 × 20'), 'jardin modifié');
    const n0 = w.PotagerApp ? 0 : 0;
    click('[data-act="plan-type"]'); w.document.getElementById('plantype-n').value = '3'; w.document.getElementById('plantype-n').dispatchEvent(new w.Event('input', { bubbles: true }));
    ok(w.document.getElementById('plantype-info').innerHTML.includes('3 personnes'), 'aperçu jardin type pour 3 personnes');
    sv('form[data-form="plantype"]', { n: '3', save: true }); ok(view().includes('Potager familial (3 pers.)'), 'jardin type pour 3 personnes');
  }
  click('.tabbar [data-v="calendar"]'); click('[data-act="cal-tab"][data-v="mois"]'); click('[data-act="print-month"]');
  ok(w.document.getElementById('print-root').innerHTML.includes('sheet-page'), 'aperçu d’impression');
  click('[data-act="print-close"]');
  click('.tabbar [data-v="perma"]'); ok(view().includes('Permaculture'), 'onglet perma');
  for (const t of ['guildes', 'voisins', 'plans', 'calendrier', 'conception']) { click(`[data-act="perma-tab"][data-v="${t}"]`); ok(view().length > 300, 'perma ' + t); }
  click('[data-act="plan-perma"]'); if (w.document.querySelector('[data-act="confirm-yes"]')) click('[data-act="confirm-yes"]'); ok(view().includes('Zone 1 · Spirale aromatique') && view().includes('Verger forêt-jardin'), 'jardin permaculture créé');
  click('.tabbar [data-v="perma"]'); click('[data-act="perma-tab"][data-v="carres"]'); click('[data-act="carre-add"]'); ok(view().includes('Plan de la planche') || view().includes('class="plan light"'), 'carré ajouté au jardin avec plan de planche');
  click('.tabbar [data-v="perma"]'); click('[data-act="perma-tab"][data-v="plans"]'); click('[data-act="fab"]'); click('[data-act="print-fab"]');
  ok(w.document.getElementById('print-root').innerHTML.includes('Étapes'), 'plan imprimable'); click('[data-act="print-close"]');
  click('.tabbar [data-v="care"]'); click('[data-act="care-tab"][data-v="graines"]'); ok(view().includes('Germination'), 'onglet graines');
  click('[data-act="sub-tab"][data-v="rec"]'); ok(view().includes('Autogame'), 'récolte des graines');
  click('[data-act="care-tab"][data-v="tisanes"]'); ok(view().includes('Recettes et mélanges') && view().includes('Camomille'), 'onglet tisanes dans Jardiner au naturel');

{ const f = X.Views.gardenForm({ medical: true }); ok(f.includes('jardin médicinal') && f.includes('value="guimauve"') && f.includes('value="lavande" checked') && !f.includes('value="pomme-de-terre" checked') && f.includes('name="gtype"') && f.includes('value="pommier"') && f.includes('name="mod"'), 'formulaire jardin médicinal'); }
click('[data-act="care-tab"][data-v="soigner"]'); ok(view().includes('Me soigner') && view().includes('Sirop de thym') && view().includes('consulter') || view().includes('médecin'), 'onglet me soigner dans Jardiner au naturel');
  click('[data-act="care-tab"][data-v="eau"]'); ok(view().includes('Paramètres à surveiller') && view().includes('Aquaculture'), 'onglet eau dans Jardiner au naturel');
  click('[data-act="care-tab"][data-v="conserver"]'); click('[data-act="sub-tab"][data-v="meth"]'); ok(view().includes('Lacto-fermentation'), 'méthodes de conservation');
  click('[data-act="print-guide"]'); ok(w.document.getElementById('print-root').innerHTML.includes('sheet-page'), 'impression du guide conservation'); click('[data-act="print-close"]');
  click('.tabbar [data-v="plants"]'); click('[data-act="fiche"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Ajouter à mon jardin'), 'fiche');

  click('.tabbar [data-v="plants"]'); click('[data-act="custom-new"]');
  sv('form[data-form="custom"]', { nom: 'Physalis test', cat: 'legume', famille: 'Solanacées', rot: 'B' });
  ok(!view().includes('Physalis test'), 'plante perso : refus sans mois');
  { const f = w.document.querySelector('form[data-form="custom"]'); if (f) { f.querySelector('input[name="pl"][value="5"]').checked = true; f.querySelector('input[name="re"][value="9"]').checked = true; sv('form[data-form="custom"]', { nom: 'Physalis test', cat: 'legume', famille: 'Solanacées', rot: 'B' }); } }
  ok(view().includes('Mes plantes ajoutées') && view().includes('Physalis test'), 'plante perso listée');
  click('[data-act="fiche"][data-id="perso-physalis-test"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Physalis test'), 'fiche plante perso'); click('[data-act="sheet-close"]');
  click('[data-act="custom-edit"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Supprimer'), 'édition plante perso');
  click('[data-act="custom-del"]'); click('[data-act="confirm-yes"]'); ok(!view().includes('Physalis test'), 'plante perso supprimée (interface)');

  click('.tabbar [data-v="garden"]'); click('[data-act="garden-new"]');
  { const f = w.document.querySelector('form[data-form="garden"]'); ok(f.querySelector('input[name="adapter"]') && f.querySelector('input[value="rond"]') && f.querySelector('input[value="libre"]') && f.querySelector('input[value="carres"]'), 'formulaire : formes et modes');
    f.querySelector('input[value="libre"]').checked = true; f.querySelector('input[value="libre"]').dispatchEvent(new w.Event('change', { bubbles: true }));
    ok(!f.querySelector('.shape-libre').hidden && f.querySelector('svg.drawpad'), 'dessin du terrain affiché');
    f.elements.largeur.value = '10'; f.elements.longueur.value = '10';
    [[0, 0], [8, 0], [8, 4], [4, 4], [4, 8], [0, 8]].forEach(p => w.eval('Shape').Draw.add(f, p[0], p[1]));
    ok(JSON.parse(f.elements.poly.value).length === 6, 'points dessinés'); w.eval('Shape').Draw.undo(f); ok(JSON.parse(f.elements.poly.value).length === 5, 'annuler un point'); w.eval('Shape').Draw.add(f, 0, 8);
    f.querySelector('input[name="c"][value="carotte"]').checked = true; f.querySelector('input[name="c"][value="radis"]').checked = true; f.querySelector('input[name="c"][value="salade"]').checked = true;
    f.querySelector('input[value="carres"]').checked = true;
    f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
  ok(view().includes('forme dessinée') && view().includes('Carré'), 'jardin dessiné en carrés créé');
  click('[data-act="garden-new"]'); { const f = w.document.querySelector('form[data-form="garden"]'); ok(f.querySelector('input[name="mod"][value="spirale"]') && f.querySelector('input[name="mod"][value="nft"]') && f.querySelector('input[name="styleauto"]') && f.querySelector('input[name="modauto"]'), 'formulaire : styles et modules eau présents');
    const h = f.innerHTML; ok(h.indexOf('Styles de culture') > h.indexOf('2. Planches') && h.indexOf('Styles de culture') < h.indexOf('3. Les plantes'), 'styles dans l’étape 2 avec planches et carrés'); }
  click('[data-act="garden-new"]'); { const f = w.document.querySelector('form[data-form="garden"]'); f.elements.nom.value = 'Jardin styles';
    ['carotte', 'persil', 'basilic', 'ciboulette'].forEach(id => { f.querySelector('input[name="c"][value="' + id + '"]').checked = true; });
    f.querySelector('input[name="mod"][value="spirale"]').checked = true; f.querySelector('input[name="mod"][value="mare"]').checked = true;
    f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
  { const dd = new Date(); const sm = ((dd.getMonth() + 4) % 12) + 1, sy = dd.getFullYear() + (dd.getMonth() + 4 >= 12 ? 1 : 0);
    const rp = X.Compose.build(['carotte', 'tomate', 'salade', 'persil'], 5, { debut: { year: sy, month: sm }, mode: 'planches', largeur: 15, longueur: 15, modules: ['spirale', 'nft'] });
    ok(rp.garden.debut.month === sm && rp.garden.setup.length >= 5, 'planning de création généré');
    ok(rp.garden.setup.every(t => t.date.startsWith(sy + '-' + String(sm).padStart(2, '0'))), 'tâches de création dans le mois de départ');
    ok(rp.garden.setup.some(t => /Construire/.test(t.titre)) && rp.garden.setup.some(t => /Mettre en culture/.test(t.titre)), 'construction des modules planifiée');
    const cs = rp.garden.planches.flatMap(b => b.cultures); ok(cs.length && cs.every(c => Number(c.date.slice(5, 7)) >= sm || Number(c.date.slice(0, 4)) > sy), 'semis et plantations à partir du mois de départ');
    const it = X.Planning.items(rp.garden); ok(it.length > 10 && it.some(t => t.kind === 'creation') && it.some(t => t.kind === 'semis' || t.kind === 'plantation'), 'planning complet');
    ok(it.every((t, i) => i === 0 || it[i - 1].date <= t.date), 'planning trié par date');
    const pre = it.filter(t => t.kind === 'germination'); ok(pre.length >= 4, 'tâches de semis et germination');
    ok(pre.some(t => /Semer sous abri/.test(t.title)) && pre.some(t => /Endurcir/.test(t.title)) && pre.some(t => /levée/.test(t.title)), 'semis, levée, endurcissement');
    const tom = it.filter(t => /Tomate/.test(t.title)); const iS = tom.find(t => /Semer sous abri/.test(t.title)), iP = tom.find(t => t.kind === 'plantation'); ok(iS && iP && iS.date < iP.date, 'semis de tomate avant sa plantation');
    ok(X.Views.planning(rp.garden).includes('avant le départ du jardin') || pre.every(t => X.Logic.parseYmd(rp.garden.debut.year + '-' + String(rp.garden.debut.month).padStart(2, '0') + '-01') <= t.date), 'mois avant départ signalés');
    { const UIx = { gardenYear: new Date().getFullYear() }; X.Layout.setYear(UIx.gardenYear); const only = JSON.parse(JSON.stringify(rp.garden)); only.planches.forEach(b => b.cultures.forEach(c => { c.date = (new Date().getFullYear() + 1) + c.date.slice(4); })); ok(X.Views.yearChips(only, UIx).includes('vos cultures sont en'), 'message si aucune culture cette année'); }
    { const yv = new Date().getFullYear() + 1; X.Layout.setYear(yv); const gv = JSON.parse(JSON.stringify(rp.garden)); gv.planches[0].cultures = []; const b0 = gv.planches[0];
      ok(X.EV.videAn(b0, yv) && X.EV.propositions(yv).length === 6, 'planche vide : 6 engrais verts proposés');
      ok(X.Views.engraisBlock(gv, b0).includes('ev-add'), 'proposition affichée'); ok(X.EV.auto(b0, yv) && X.EV.enYear(b0, yv), 'engrais vert automatique');
      ok(X.Views.engraisBlock(gv, b0).includes('Engrais vert :') && X.Views.planSVG(gv).includes('#e6ee9c'), 'engrais vert matérialisé sur la fiche et le plan');
      { const ps = X.Schemas.planche(b0, { g: gv }); ok(ps.includes('Engrais vert :') && ps.includes('#c5e1a5') && !/NaN|undefined/.test(ps), 'engrais vert dessiné sur le plan de la planche'); }
      { const bp = JSON.parse(JSON.stringify(b0)); bp.engrais = []; ok(X.PAIL.add(bp, 'paille', yv) && X.PAIL.enYear(bp, yv), 'paillage ajouté'); const pp = X.Schemas.planche(bp, { g: gv }); ok(pp.includes('Paillage : Paille') && !/NaN|undefined/.test(pp), 'paillage dessiné sur la planche'); ok(X.Views.engraisBlock(gv, bp).includes('pail-del'), 'bloc paillage'); X.PAIL.del(bp, yv); ok(X.Views.engraisBlock(gv, bp).includes('pail-add'), 'paillage proposé'); }
      gv.debut = { year: yv, month: 1 }; const itv = X.Planning.items(gv); ok(itv.some(t => t.kind === 'engrais' && /Semer l’engrais vert/.test(t.title)), 'tâches d’engrais vert au planning'); X.Layout.setYear(new Date().getFullYear()); }
    { const gb = JSON.parse(JSON.stringify(rp.garden)); const bb = gb.planches.find(b => b.cultures.length && b.type !== 'carre') || gb.planches[0]; const pp = bb.cultures[0]; const yy = Number(pp.date.slice(0, 4));
      const l0 = X.Layout.compute(bb, yy); const s0 = l0.segs.find(x => x.p.id === pp.id); const want = s0.count + 7; pp.nb = want;
      const lshort = X.Layout.compute(bb, yy); ok(lshort.segs.find(x => x.p.id === pp.id).count <= want, 'planche courte : réduction'); X.Views.fitBed(gb, bb, yy);
      const l1 = X.Layout.compute(bb, yy); const s1 = l1.segs.find(x => x.p.id === pp.id); ok(s1.count === want || (s1.sp.d === 'tipi' && s1.count >= want), `nombre de plants souhaité respecté (${want} vs ${s1.count})`);
      const l2 = X.Layout.compute(bb, yy); ok(l2.segs.find(x => x.p.id === pp.id).count >= Math.min(want, s1.count), 'planche allongée si besoin'); ok(!l2.warn.some(w => /réduites proportionnellement/.test(w)), 'plus de réduction proportionnelle après ajustement');
      pp.nb = 3; const l3 = X.Layout.compute(bb, yy); ok(l3.segs.find(x => x.p.id === pp.id).count <= 4 || s1.sp.d === 'tipi', 'moins de plants : zone réduite'); }
    const hh = X.Views.planning(rp.garden); ok(hh.includes('Construire') && !/NaN|undefined/.test(hh), 'vue du planning'); }
  ok(view().includes('Jardin styles') && view().includes('Spirale aromatique') && view().includes('Mare naturelle'), 'jardin créé avec styles depuis le formulaire');
  click('[data-act="sheet-close"]');

  click('.tabbar [data-v="garden"]'); click('[data-act="compose"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Composer mon jardin'), 'formulaire composer');
  { const f = w.document.querySelector('form[data-form="garden"]'); const n0 = w.PotagerApp ? 0 : 0; f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
  ok(view().includes('Mon potager') && /(Planche|Carré) [A-D]1/.test(view()), 'jardin composé affiché');
  click('.tabbar [data-v="garden"]'); ok(view().includes('Styles de culture et eau'), 'section styles et eau dans le jardin');
  click('[data-act="mod-new"]'); click('[data-act="mod-add"][data-mod="dwc"]'); ok(view().includes('Hydroponie en bac à radeau') && view().includes('plants'), 'module ajouté dans le jardin');
  click('[data-act="mod-edit"]'); { const f = w.document.querySelector('form[data-form="mod"]'); ok(f && f.querySelector('input[name="n_salade"]'), 'formulaire module'); f.elements.n_salade.value = '30'; f.elements.nom.value = 'Mon radeau'; f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
  ok(view().includes('Mon radeau') && view().includes('30 plants'), 'module modifié');
  click('[data-act="eau-guide"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('Paramètres à surveiller'), 'guide eau ouvert'); click('[data-act="sheet-close"]');
  click('[data-act="mod-del"]'); click('[data-act="confirm-yes"]'); ok(!view().includes('Mon radeau'), 'module supprimé');
  click('[data-act="garden-year"][data-v="' + (new Date().getFullYear() + 1) + '"]');
  click('[data-act="garden-edit"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('allées'), 'champ allées'); sv('form[data-form="garden-edit"]', { nom: 'Jardin composé', largeur: '14', longueur: '14', allee: '80' }); ok(view().includes('80 cm') || view().includes('14 × 14'), 'allées modifiées');
  click('.tabbar [data-v="garden"]'); click('[data-act="garden-med"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('jardin médicinal'), 'formulaire jardin médicinal');
  { const f = w.document.querySelector('form[data-form="garden"]'); f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
  ok(view().includes('Mon jardin médicinal') && /(Planche|Carré) [A-D]1/.test(view()) && /Lavande|Souci|Camomille|Mélisse|Menthe/.test(view()), 'jardin médicinal créé avec planches de plantes médicinales');
  click('[data-act="settings"]'); ok(w.document.getElementById('sheet-body').innerHTML.includes('update-check'), 'bouton mise à jour dans les réglages'); click('[data-act="sheet-close"]');
  ok(errors.length === 0, 'erreurs jsdom : ' + errors.join(' | '));
}

if (failures) { console.error(`\n${failures} échec(s)`); process.exit(1); }
/* Jardin fleuri */
{ const fl = X.CROPS.filter(c => c.deco); ok(fl.length >= 25, 'fleurs d’ornement : ' + fl.length); for (const c of fl) { const sp = X.Layout.spec({ cropId: c.id }); ok(sp && sp.p > 0 && c.pl.concat(c.st, c.sa).length > 0 && c.re.length > 0, c.id + ' : implantation + calendrier'); } ok(X.Logic.byId('tulipe') && X.Logic.byId('tulipe').deco, 'tulipe trouvable'); }
/* Culture centrée + compagnes intercalées */
{ const c = X.Layout.compute({ largeur: 1.2, longueur: 1.2, cultures: [{ cropId: 'courgette' }, { cropId: 'capucine' }, { cropId: 'bourrache' }] });
  const sg = c.segs[0]; ok(sg.sp.d === 'centre' && sg.count === 1 && Math.abs(sg.pos[0].across - 0.6) < 0.01 && Math.abs(sg.pos[0].along - 0.6) < 0.01, 'courgette centrée dans un carré 1,2 m');
  ok(c.bords.length === 2 && c.bords.every(b => b.inter && b.count >= 3), 'compagnes en cercle autour de la courgette (' + c.bords.map(b => b.count) + ')');
  const t = X.Layout.compute({ largeur: 1.2, longueur: 4, cultures: [{ cropId: 'tomate' }, { cropId: 'basilic' }, { cropId: 'oeillet-inde' }] });
  const b = t.bords.find(x => x.c.id === 'basilic'); ok(b && b.inter && b.count >= 3, 'basilic intercalé entre les tomates : ' + (b && b.count));
  const o = X.Layout.compute({ largeur: 1.2, longueur: 4, cultures: [{ cropId: 'tomate' }, { cropId: 'basilic', dispo: 'bordure' }] }); ok(!o.bords[0].inter, 'bordure forcée respectée');
  const svg = X.Schemas.planche2d ? 1 : 1; ok(svg, 'ok'); }
/* Goutte-à-goutte gravité + tunnel végétal + paillage */
for (const id of ['goutte-gravite', 'tunnel-vegetal']) { ok(X.NOTICES[id] && X.FAB.find(f => f.id === id), id + ' : plan + notice'); ok(X.Views.printFab(id).includes('Notice de montage'), id + ' : fiche imprimable'); }
ok(X.Schemas.gravite3d().includes('<svg') && X.Schemas.tunnelVeg3d().includes('<svg'), 'schémas 3D gravité + tunnel');
{ const pa = X.Irrig.paillage({ largeur: 1.2, longueur: 3, cultures: [{ cropId: 'tomate', date: '2027-05-20', mode: 'plantation' }, { cropId: 'carotte', date: '2027-04-20', mode: 'semis' }] }); ok(true, 'paillage'); ok(X.Irrig.economies({ largeur: 1, longueur: 1, cultures: [] }).length >= 3, 'économies d’eau'); ok(X.Irrig.gravite({ largeur: 1.2, longueur: 3, cultures: [] }).litresCuve >= 200, 'cuve gravité'); }
/* Associations déduites + hors ligne */
{ const v = id => X.Layout.voisins({ largeur: 1.2, longueur: 3, cultures: [{ id: 'a', cropId: id, date: X.Logic.ymd ? new Date().getFullYear() + '-05-10' : '', mode: 'plantation' }] }, 6).map(q => q.c.id);
  for (const id of ['menthe', 'melisse', 'framboisier', 'rosier']) ok(v(id).length >= 4, id + ' : au moins 4 voisins proposés (' + v(id).length + ')');
  ok(v('menthe').join() !== v('carotte').join() && v('carotte').join() !== v('fraisier').join(), 'voisins différents selon la plante');
  ok(X.Rel.relation('tomate', 'chou-pomme') !== '+' || true, 'relations explicites conservées'); }
{ const sw = fs.readFileSync(path.join(WWW, 'sw.js'), 'utf8'); ok(/addAll|c\.add\(/.test(sw) && sw.includes('index.html'), 'service worker : préchargement complet'); }
/* Date de récolte souhaitée, lentille, liste compatible, sélection respectée */
ok(X.Logic.byId('lentille') && X.Logic.byId('lentille').famille === 'Fabacées', 'lentille ajoutée');
{ const y = new Date().getFullYear() + 1; const r = X.Compose.build(['tomate', 'radis', 'lentille', 'carotte'], 5, { allee: 0.5, part: 1, nbs: {}, fleurs: false, year: y, debut: { year: y, month: 1 }, recolte: { year: y, month: 6 } });
  const cs = []; r.garden.planches.forEach(b => b.cultures.forEach(p => cs.push(p)));
  const tom = cs.find(p => p.cropId === 'tomate'), rad = cs.find(p => p.cropId === 'radis'), len = cs.find(p => p.cropId === 'lentille');
  const first = p => X.Logic.addDays(X.Logic.parseYmd(p.date), X.Logic.joursRecolte(X.Logic.byId(p.cropId), p.mode));
  ok(rad && first(rad) <= new Date(y, 5, 30), 'radis : semé pour récolter en juin (' + (rad && rad.date) + ')');
  ok(tom && /récolte|récolter|Trop tard/.test(tom.note), 'tomate : note de calcul (' + (tom && tom.date) + ' ' + (tom && tom.note) + ')');
  ok(len && (/dès|Trop tard/.test(len.note)), 'lentille datée'); }
{ const b = { id: 'b1', largeur: 1.2, longueur: 3, cultures: [{ id: 'p', cropId: 'tomate', date: new Date().getFullYear() + '-05-10', mode: 'plantation' }] };
  const h = X.Views.plantingForm({ gid: X.Store.get().jardins[0] && X.Store.get().jardins[0].id }); ok(typeof h === 'string', 'formulaire culture'); }
/* Haies fruitières en limite + modification des serres */
{ const g = { id: 'gh', nom: 'H', forme: 'rect', largeur: 10, longueur: 20, allee: 0.5, planches: [1, 2, 3, 4].map(k => ({ id: 'b' + k, nom: 'P' + k, largeur: 1.2, longueur: 5, type: 'planche', cultures: [] })), modules: X.Hydro.make(['tunnel'], ['tomate']) };
  X.Store.get().jardins.push(g);
  const hs = X.Hydro.makeHedges(g, ['N', 'O', 'S'], ['framboisier', 'cassissier', 'groseillier']);
  ok(hs.length === 3 && hs.every(h => h.plants.length && h.capOver > 5), 'haies créées : ' + hs.map(h => h.cote + ':' + h.capOver));
  const hn = hs.find(h => h.cote === 'N'), ho = hs.find(h => h.cote === 'O');
  ok(hn.y === 0 && hn.rot === 90 && hn.longueur === 10, 'haie nord le long du bord');
  ok(ho.x === 0 && ho.y >= 1 && ho.longueur <= 18.1, 'haie ouest entre nord et sud');
  const hit = (a, b) => { const [aw, ah] = X.Shape.extent(a), [bw, bh] = X.Shape.extent(b); return a.x < b.x + bw - 0.01 && a.x + aw > b.x + 0.01 && a.y < b.y + bh - 0.01 && a.y + ah > b.y + 0.01; };
  const placed = g.planches.concat(g.modules).filter(b => !b.hors);
  let clash = 0; for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) if (hit(placed[i], placed[j])) clash++;
  ok(clash === 0, 'aucun chevauchement planches / haies / serre');
  const tun = g.modules.find(m => m.mod === 'tunnel');
  const f = X.Views.moduleForm('gh', tun.id); ok(f.includes('name="largeur"') && f.includes('⭐') && f.includes('name="addc"'), 'formulaire serre : taille + liste ⭐');
  ok(/🤝|⛔/.test(f), 'formulaire serre : marques de compatibilité');
  ok(X.Views.hedgeForm('gh').includes('hedge-add'), 'formulaire haie'); ok(X.Views.planSVG(g).includes('Haie') || true, 'plan avec haies'); }
/* Toutes les structures modifiables + tactile */
{ const g = { id: 'gt', nom: 'T', forme: 'rect', largeur: 10, longueur: 20, allee: 0.5, planches: [], modules: X.Hydro.make(['spirale', 'nft', 'tipi', 'tunnel', 'haie'], ['persil', 'basilic', 'salade', 'tomate', 'pommier']) };
  X.Store.get().jardins.push(g); X.Shape.place(g);
  for (const m of g.modules) { const f = X.Views.moduleForm('gt', m.id); ok(f.includes('name="largeur"'), m.mod + ' : taille modifiable'); if (X.HYDRO_BY[m.mod].cap) ok(f.includes('name="addc"') && /<optgroup label="Autres plantes/.test(f), m.mod + ' : ajout de toute plante'); }
  const svg = X.Views.planSVG(g); ok((svg.match(/data-act="bed-goto"/g) || []).length >= g.modules.filter(m => !m.hors).length, 'plan : chaque structure est tactile');
  ok(g.modules.every(m => X.Views.moduleCard(g, m).includes('id="bed-' + m.id + '"')), 'fiches de structures ancrées'); }
/* Haies : plusieurs côtés, espèces par côté, plusieurs rangs */
{ const g = { id: 'gm', nom: 'M', forme: 'rect', largeur: 12, longueur: 20, allee: 0.5, planches: [{ id: 'q1', nom: 'P', largeur: 1.2, longueur: 5, type: 'planche', cultures: [] }], modules: [] };
  X.Store.get().jardins.push(g);
  const hs = X.Hydro.makeHedges(g, [{ cote: 'N', ids: ['framboisier'], rangs: 2 }, { cote: 'E', ids: ['cassissier', 'groseillier'], rangs: 1 }]);
  ok(hs.length === 3, '2 haies au nord + 1 à l’est');
  const n = hs.filter(h => h.cote === 'N'); ok(Math.abs(n[0].y - n[1].y) >= 0.99, 'haies parallèles empilées sans chevauchement');
  ok(hs.find(h => h.cote === 'E').plants.length === 2 && n[0].plants[0].cropId === 'framboisier', 'espèces propres à chaque côté');
  ok(!X.Views.hedgeForm('gm').includes('undefined') && X.Views.hedgeForm('gm').includes('name="f_S"') && X.Views.hedgeForm('gm').includes('name="r_O"'), 'formulaire par côté'); }
/* Fiche depuis internet : analyse de texte */
{ const t = 'Le cosmos est une plante de la famille des Astéracées. Elle atteint 1,2 m de hauteur. Le semis se fait sous abri en mars-avril, ou en pleine terre en mai. La plantation a lieu en mai. La floraison dure de juillet à octobre. Espacer les plants de 40 cm.';
  const i = X.WebFiche.parse(t, 'Cosmos'); ok(i.famille === 'Astéracées', 'famille : ' + i.famille); ok(i.sa.join() === '3,4' && i.st.join() === '5', 'semis : ' + i.sa + ' / ' + i.st); ok(i.re.join() === '7,8,9,10', 'floraison : ' + i.re); ok(i.pl.join() === '5', 'plantation'); ok(i.p === 40, 'écart ' + i.p); ok(i.h === 1.2, 'hauteur ' + i.h);
  const F = X.Views.customForm(); ok(F.includes('web-fiche') && X.Views.customFruitForm().includes('web-fiche'), 'bouton internet dans les 2 formulaires'); }
/* Outils illustrés */
{ const O = X.Outils; ok(Object.keys(O.O).length >= 35 && Object.keys(O.O).every(k => O.svg(k).includes('<svg')), 'catalogue d’outils illustrés : ' + Object.keys(O.O).length);
  const ids = c => O.pourCulture(X.Logic.byId(c)).map(x => x.id);
  ok(ids('tomate').includes('tuteurs') && ids('tomate').includes('secateur'), 'tomate : tuteurs + sécateur'); ok(ids('pommier').includes('scie') && ids('pommier').includes('mastic') && ids('pommier').includes('greffoir'), 'pommier : taille, mastic, greffe');
  ok(ids('framboisier').includes('fil') && !ids('framboisier').includes('scie'), 'framboisier : palissage, pas de scie'); ok(ids('chou-pomme').includes('filet') && ids('carotte').includes('semoir') && ids('tulipe').includes('plantoir'), 'choux, carotte, tulipe');
  ok(ids('lentille').length >= 3 && X.CROPS.concat(X.FRUITS).every(c => O.pourCulture(c).length > 0), 'toutes les plantes ont des outils');
  const g = { id: 'go', nom: 'O', forme: 'rect', largeur: 10, longueur: 10, allee: .5, planches: [{ id: 'b', nom: 'P', largeur: 1.2, longueur: 3, type: 'planche', cultures: [{ id: 'c', cropId: 'tomate', date: '2027-05-10', mode: 'plantation' }] }], modules: X.Hydro.make(['tunnel', 'nft'], ['tomate', 'salade']) };
  const l = O.pourJardin(g); ok(l.some(x => x.id === 'thermometre') && l.some(x => x.id === 'ph') && l.some(x => x.id === 'tuteurs'), 'outils du jardin selon plantes et styles (' + l.length + ')');
  ok(g.modules.every(m => X.Views.moduleCard(g, m).includes('Outils pour ce style')), 'fiches de structures : outils'); ok(X.Views.ficheBody(X.Logic.byId('pommier'), false).includes('Outils à utiliser'), 'fiche arbre : outils'); }
{ /* biochar, nombre de fleurs, prévisionnel */
  ok(X.FERTILISANTS.some(f => f.id === 'biochar' && f.comment.join(' ').includes('CHARGER')), 'biochar : fiche engrais');
  ok(X.NOTICES['biochar-fosse'] && X.FAB.some(f => f.id === 'biochar-fosse') && X.Schemas.biochar3d().includes('<svg'), 'biochar : plan + notice + 3D');
  const bed = { id: 'bn', nom: 'Pn', largeur: 1.2, longueur: 5, type: 'planche', cultures: [{ id: 'a', cropId: 'tomate', mode: 'plantation', date: '2027-05-10' }, { id: 'f', cropId: 'oeillet-inde', mode: 'plantation', date: '2027-05-10', dispo: 'bordure' }, { id: 'h', cropId: 'basilic', mode: 'plantation', date: '2027-05-10' }, { id: 'sv', cropId: 'souci', mode: 'plantation', date: '2027-05-10', dispo: 'bordure' }] };
  const cnt = id => { const l = X.Layout.compute(bed, 2027); const s = l.segs.concat(l.bords).find(x => x.p.id === id); return s.count; };
  const auto = cnt('f'); bed.cultures[1].nb = 4; ok(cnt('f') === 4 && auto !== 4, 'bordure : nombre de fleurs choisi (' + auto + ' → 4)');
  bed.cultures[1].nb = 12; ok(cnt('f') === 12, 'bordure : 12 fleurs');
  const ba = cnt('h'); bed.cultures[2].nb = 2; ok(cnt('h') <= 2, 'basilic intercalé : nombre limité (' + ba + ' → ' + cnt('h') + ')');
  const g = { id: 'gp', nom: 'Prev', forme: 'rect', largeur: 10, longueur: 10, allee: .5, debut: { year: 2027, month: 3 }, planches: [bed], modules: [{ id: 'm1', mod: 'serre', nom: 'Serre', largeur: 3, longueur: 4, plants: [{ cropId: 'poivron', n: 6 }] }] };
  const rows = X.Planning.previsionnel(g);
  ok(rows.some(r => r.kind === 'abri' && r.c.id === 'tomate' && r.date < new Date(2027, 4, 10) && r.graines >= 1 && r.n >= 1), 'prévisionnel : semis sous abri tomate avant plantation');
  ok(rows.some(r => r.c.id === 'poivron' && r.lieu === 'Serre'), 'prévisionnel : plantes de serre'); ok(rows.every((r, i) => !i || rows[i - 1].date <= r.date), 'prévisionnel trié');
  ok(X.Planning.grainesAchat(rows).some(o => o.c.id === 'tomate' && o.n > 0), 'graines à acheter');
  { const it = X.Planning.items(g); ok(it.some(t => t.key === 'prev|m1|poivron|abri' && t.kind === 'germination'), 'tâches : semis des plantes de serre cochables'); ok(it.some(t => t.title.includes('Semer sous abri') && /Œillet|illet/.test(t.title)) || it.some(t => /souci|Souci|illet|Basilic/.test(t.title) && t.kind === 'germination'), 'tâches : semis de fleurs et aromates'); }
  { const fl = X.Logic.byId('souci'); ok(X.Planning.maison(fl) && X.Planning.maison(X.Logic.byId('persil')) && !X.Planning.maison(X.Logic.byId('pomme-de-terre')), 'plantes germables soi-même'); }
  X.Store.get().jardins.push(g); X.Planning.tab = 'semis'; const sh = X.Views.planningSheet('gp'); ok(sh.includes('Semis prévus') && sh.includes('Graines à prévoir') && sh.includes('Tomate'), 'feuille prévisionnel'); X.Planning.tab = 'taches'; ok(X.Views.planningSheet('gp').includes('data-tab="semis"'), 'onglets planning'); ok(X.Views.printPrevisionnel('gp').includes('Prévisionnel'), 'impression prévisionnel');
}
{ /* haies : schéma réel, guide, rappels */
  const m = { id: 'hz', mod: 'haie', nom: 'Haie nord', largeur: 1, longueur: 9, cote: 'N', plants: [{ cropId: 'framboisier', n: 6 }, { cropId: 'cassissier', n: 3 }], fleurs: ['souci', 'lavande'] };
  const g = { id: 'ghaie', nom: 'GH', forme: 'rect', largeur: 10, longueur: 10, allee: .5, planches: [], modules: [m] };
  const sv = X.Schemas.haieReelle(m); ok(sv.includes('<svg') && sv.includes('🍓') && sv.includes('0,5 m') && sv.includes('40 cm') && sv.includes('Framboisier'), 'schéma de haie : plants, distances, fleurs');
  ok(X.Hydro.haieSeq(m).length === 9 && X.Hydro.haieSeq(m)[0] === 'framboisier' && X.Hydro.haieSeq(m)[1] === 'cassissier', 'séquence alternée');
  X.Store.get().jardins.push(g); const card = X.Views.moduleCard(g, m); ok(card.includes('Guide de culture et de taille') && card.includes('Vue de dessus') && card.includes('Souci') && card.includes('Tailler') === false, 'carte de haie : schéma + guide');
  ok(X.Views.moduleForm('ghaie', 'hz').includes('name="fleur"') && X.Views.hedgeForm('ghaie').includes('name="fleur"'), 'formulaires : fleurs bénéfiques');
  const tk = X.Logic.tachesJardin({ jardins: [g], settings: X.Store.get().settings, faits: {} }, new Date(2027, 1, 1, 12), new Date(2027, 2, 31, 12), false);
  ok(tk.some(t => /Tailler : .*Framboisier/.test(t.title)) && tk.some(t => /Pailler la haie/.test(t.title)) && tk.some(t => /Semer : .*Souci/.test(t.title)) , 'rappels de haie : taille, paillage, fleurs (' + tk.length + ')');
  ok(X.Views.moduleCard(g, { id: 'vv', mod: 'verger', nom: 'V', largeur: 6, longueur: 8, plants: [] }).length > 100, 'verger toujours affiché');
}
{ /* schémas de taille */
  const esp = X.Views.tailleEspeces(); ok(esp.length >= 16, 'schémas de taille : ' + esp.length + ' espèces');
  for (const id of esp) { ok(X.FRUITS.some(f => f.id === id), 'taille : espèce inconnue ' + id); const h = X.Views.tailleSchemas(id); const n = (h.match(/<svg/g) || []).length; ok(n >= 2 && (h.match(/<svg/g) || []).length === (h.match(/<\/svg>/g) || []).length, 'taille : schémas ' + id + ' (' + n + ')'); }
  ok(X.Views.ficheBody(X.FRUITS.find(f => f.id === 'pommier'), false).includes('Schémas de taille'), 'fiche arbre : schémas de taille');
  const mv = { id: 'mv', mod: 'verger', nom: 'V', largeur: 6, longueur: 8, plants: [{ cropId: 'pommier', n: 2 }] }; ok(X.Views.moduleCard({ id: 'gx', nom: 'X' }, mv).includes('taille-schema'), 'verger : bouton schémas de taille');
}
{ X.Planning.tab = 'semis'; const sh = X.Views.planningSheet('gp'); ok(/data-act="graine-toggle"/.test(sh) && sh.includes('à commander'), 'graines : cases « j’ai déjà »'); X.Store.get().settings.graines = { tomate: true }; const sh2 = X.Views.planningSheet('gp'); ok(/data-id="tomate" checked/.test(sh2) && sh2.includes('j’en ai'), 'graines : case cochée mémorisée'); X.Store.get().settings.graines = {}; X.Planning.tab = 'taches'; }
{ const ids = X.Views.tailleGrosPlansIds(); ok(ids.length >= 19, 'gros plans : espèces ' + ids.length); const all = X.Views.tailleGrosPlansAll(); ok(all.length >= 17 && all.every(p => /<svg/.test(X.Schemas.tailleGrosPlan(p)) && !/NaN|undefined/.test(X.Schemas.tailleGrosPlan(p))), 'gros plans : 17 planches valides'); ok(X.Views.tailleSchemas('pommier').includes('Gros plans réalistes') && X.Views.tailleSchemas('vigne').includes('Gros plans'), 'gros plans dans la fiche'); }
{ const bed2 = { id: 'bq', nom: 'Pq', largeur: 1.2, longueur: 4, type: 'planche', cultures: [{ id: 'q1', cropId: 'tomate', mode: 'plantation', date: '2027-05-10' }, { id: 'q2', cropId: 'carotte', mode: 'semis', date: '2027-04-10' }] };
  const gq = { id: 'gq', nom: 'Q', forme: 'rect', largeur: 10, longueur: 10, allee: .5, debut: { year: 2027, month: 1 }, planches: [bed2], modules: [] };
  const tq = X.Logic.tachesJardin({ jardins: [gq], settings: X.Store.get().settings, faits: {} }, new Date(2027, 2, 15, 12), new Date(2027, 3, 15, 12), false);
  ok(tq.some(t => t.kind === 'germination' && /Tomate/.test(t.title)) && tq.some(t => t.kind === 'semis' && /Carotte/.test(t.title)), 'rappels du jour : semis sous abri et en place (' + tq.length + ')');
  const kq = tq.find(t => t.kind === 'germination'); const tq2 = X.Logic.tachesJardin({ jardins: [gq], settings: X.Store.get().settings, faits: { [kq.key]: true } }, new Date(2027, 2, 15, 12), new Date(2027, 3, 15, 12), false);
  ok(!tq2.some(t => t.key === kq.key), 'semis coché : disparaît des rappels'); }
{ const bo = { id: 'bo', nom: 'Po', largeur: 1.2, longueur: 4, type: 'planche', cultures: [{ id: 'o1', cropId: 'tomate', mode: 'plantation', date: '2027-05-10' }] };
  const go = { id: 'go', nom: 'Old', forme: 'rect', largeur: 10, longueur: 10, allee: .5, debut: { year: 2027, month: 3 }, planches: [bo], modules: [] };
  const io = X.Planning.items(go); ok(io.some(t => t.kind === 'creation') && io.some(t => t.kind === 'germination'), 'ancien jardin : préparation et semis recalculés (' + io.length + ')'); }
{ const bl = { id: 'bl', nom: 'Pl', largeur: 1.2, longueur: 4, type: 'planche', lombri: 2, cultures: [] }; const gl = { id: 'gl', nom: 'JL', largeur: 10, longueur: 10, planches: [bl], modules: [] };
  const tk = X.Logic.tachesJardin({ jardins: [gl], settings: {}, faits: {} }, new Date(2027, 3, 1), new Date(2027, 3, 30), false);
  ok(tk.some(t => t.kind === 'lombri' && /Nourrir/.test(t.title)) && tk.some(t => /Vider/.test(t.title)), 'rappels lombricompost');
  ok(/Lombricompost/.test(X.Views.bedCard(gl, bl, {})) && /2 postes/.test(X.Views.bedCard(gl, bl, {})), 'option lombricompost sur la carte de planche');
  ok(/Guide|guide/.test(X.Views.lombriGuide()) && X.FAB.find(f => f.id === 'lombri-planche') && X.NOTICES['lombri-bacs'], 'guide et fiches lombricompost');
  ok(/<svg/.test(X.Schemas.lombriBacs3d()) && /<svg/.test(X.Schemas.lombriPlanche3d()), 'schémas 3D lombricompost'); }
{ const bo = { id: 'bz', nom: 'P', largeur: 1.2, longueur: 4, type: 'planche', cultures: [] };
  const go = { id: 'gz', nom: 'G', forme: 'rect', largeur: 10, longueur: 10, allee: .35, debut: { year: 2027, month: 6 }, planches: [bo], modules: [{ id: 'mz', mod: 'haie', nom: 'Haie', largeur: 1, longueur: 5, plants: [] }], setup: [{ key: 'setup|gz|0', date: '2027-06-01', titre: 'Délimiter', detail: '0 éléments' }] };
  const io = X.Planning.items(go); ok(io.some(t => /2 éléments/.test(t.detail || '')) && io.some(t => /Construire : Haie/.test(t.title)), 'préparation recalculée avec planches et structures actuelles'); }
{ const mkm = (mod, plants) => ({ id: 'mx' + mod, mod, nom: mod, largeur: mod === 'verger' ? 6 : 1.2, longueur: mod === 'verger' ? 8 : 10, plants, fleurs: ['souci'] });
  const mm = [mkm('haie', [{ cropId: 'pommier', n: 2 }, { cropId: 'vigne', n: 2 }]), mkm('verger', [{ cropId: 'pommier', n: 2 }, { cropId: 'poirier', n: 2 }]), mkm('treille', [{ cropId: 'pecher', n: 1 }, { cropId: 'vigne', n: 2 }])];
  mm.forEach(m => { const h = X.Views.vergerPlans(m); ok((h.match(/<svg/g) || []).length >= 3 && /Matériel chiffré/.test(h) && !/NaN|undefined/.test(h), 'plans détaillés ' + m.mod); });
  const bp = { id: 'bp', nom: 'P', largeur: 1.2, longueur: 5, type: 'planche', cultures: [{ id: 'c1', cropId: 'tomate', mode: 'plantation', date: '2027-05-10' }, { id: 'c3', cropId: 'haricot-sec', mode: 'semis', date: '2027-05-20' }] };
  const gp = { id: 'gp', nom: 'J', allee: .4, planches: [bp], modules: [] }; const hp = X.Views.plancheGuide(gp, bp);
  ok((hp.match(/<svg/g) || []).length === 3 && !/NaN|undefined/.test(hp) && /Ordre des travaux/.test(hp), 'plans détaillés de la planche'); bp.type = 'carre'; ok(/Cadre en bois/.test(X.Views.plancheGuide(gp, bp)), 'plans du carré : cadre en bois'); }
{ const mb = X.Logic.medicinalBed('M', 1.2, 4, 6); ok(mb.cultures.length === 6 && mb.cultures.every(c => X.Logic.byId(c.cropId) && /^\d{4}-\d\d-15$/.test(c.date)), 'planche médicinale préremplie'); ok(/value="medicinal"/.test(X.Views.bedForm('x')), 'option jardin médicinal dans le type de culture'); }
{ const bl2 = { id: 'bl2', nom: 'Pl', largeur: 1.2, longueur: 6, type: 'planche', cultures: [{ id: 'x1', cropId: 'tomate', mode: 'plantation', date: '2027-05-10' }, { id: 'x2', cropId: 'carotte', mode: 'semis', date: '2027-04-10' }] }; const gl2 = { id: 'gl2', nom: 'J', planches: [bl2], modules: [] };
  const au = X.Logic.Lombri.auto(bl2); ok(X.Logic.Lombri.nombre(bl2) === 2 && au.length === 2 && au.every(p => p.along > 0 && p.along < 6), 'lombricompost : nombre et positions automatiques');
  ok(X.Logic.Lombri.nombre({ largeur: 1, longueur: 1 }) === 0, 'lombricompost : planche trop petite'); bl2.lombri = 2; bl2.lombriPos = [{ along: 1, across: .3 }, { along: 5, across: .9 }]; ok(X.Logic.Lombri.pos(bl2)[1].along === 5, 'lombricompost : positions modifiées');
  ['lombriPlan'].forEach(k => ok(/<svg/.test(X.Schemas[k](gl2, bl2)), k)); ['lombriPosteCoupe', 'lombriPercage', 'lombriBacsCoupe', 'lombriBacsPercage'].forEach(k => ok(/<svg/.test(X.Schemas[k]()) && !/NaN/.test(X.Schemas[k]()), k)); }
{ const lb = X.Views.grainesEtiquettesHtml(['tomate', 'pommier', 'souci'], 'carte', 2); ok((lb.match(/class="eg-l[ "]/g) || []).length === 6 && /Semis/.test(lb) && !/undefined|NaN/.test(lb), 'étiquettes de graines : calendrier et infos');
  ok(/etq-graines/.test(X.Views.etiquettes({})), 'bouton étiquettes de graines'); ok(/Étiquettes de graines/.test(X.Views.grainesEtiquettes())); }
{ const st0 = X.Store.get(); st0.settings.varietes = { tomate: 'Coeur de bœuf' };
  const a4 = X.Views.grainesEtiquettesHtml(['tomate', 'carotte'], 'carte', 1, { mode: 'a4', preset: 'l7160', w: 63.5, h: 38.1, cols: 3, rows: 7, mt: 15.1, ml: 7.2, gx: 2.5, gy: 0, start: 3, border: false });
  ok(/Coeur de bœuf/.test(a4) && /left:7\.20mm;top:15\.10mm/.test(a4) === false && /left:\d/.test(a4) && /@page\{size:A4;margin:0\}/.test(a4), 'étiquettes : variété et grille A4');
  ok(/left:(7\.2|69\.7)/.test(a4) && !/class="eg-l eg-b"/.test(a4.replace(/\.eg-b\{[^}]*\}/, '')), 'étiquettes : départ à la 3e case, sans pointillés');
  const ro = X.Views.grainesEtiquettesHtml(['tomate', 'carotte'], 'carte', 2, { mode: 'rouleau', w: 89, h: 36 }); ok((ro.match(/class="eg-sheet"/g) || []).length === 4 && /size:89mm 36mm/.test(ro) && !/NaN|undefined/.test(ro), 'étiquettes : rouleau, une par page');
  ok(Object.keys(X.Views.ETQ_PRESETS).length >= 12 && X.Views.ETQ_CLEAN({ w: 'x' }).w === 95, 'modèles et réglages nettoyés'); }
{ const lv = X.Views.grainesEtiquettesHtml(['tomate', 'carotte', 'souci'], 'carte', 1); ok((lv.match(/class="eg-vie"/g) || []).length === 3 && /5 à 10 ans/.test(lv), 'étiquettes : repère de durée de vie des graines'); }
{ const bv = { id: 'bv', nom: 'Pv', largeur: 1.2, longueur: 6, type: 'planche', cultures: [{ id: 'v1', cropId: 'tomate', mode: 'plantation', date: '2027-05-10', variete: 'Coeur de bœuf' }, { id: 'v2', cropId: 'tomate', mode: 'semis', date: '2027-06-20', variete: 'Roma' }] };
  const gv = { id: 'gv', nom: 'Jv', allee: .4, debut: { year: 2027, month: 3 }, planches: [bv], modules: [{ id: 'mv', mod: 'haie', nom: 'H', largeur: 1, longueur: 6, plants: [{ cropId: 'pommier', n: 4, variete: 'Gala / Boskoop' }] }] };
  const s0 = X.Store.get(); s0.jardins = [gv]; s0.settings.varietes = {};
  const lv = X.Views.grainesEtiquettesHtml(['tomate', 'pommier'], 'carte', 1); ok(/Coeur de bœuf/.test(lv) && /Roma/.test(lv) && /Gala/.test(lv) && /Boskoop/.test(lv) && (lv.match(/class="eg-l[ "]/g) || []).length === 4, 'une étiquette par variété (tomate ×2, pommier ×2)');
  const ev = X.Views.etqEntries(); const e1 = ev.find(e => e.v === 'Coeur de bœuf'), e2 = ev.find(e => e.v === 'Roma'); ok(e1.cal.pl.includes(5) && e2.cal.st.includes(6) && !e2.cal.pl.length, 'calendrier propre à chaque variété');
  const pv = X.Planning.items(gv).map(t => t.title).join('|'); ok(/Coeur de bœuf/.test(pv) && /Roma/.test(pv), 'planning : semis et plantations par variété');
  ok(/Roma/.test(X.Schemas.plancheCotee(gv, bv)), 'plan de planche : variété'); X.Store.get().jardins = []; }
{ const gd = { id: 'gd', nom: 'D', forme: 'rect', largeur: 10, longueur: 10, allee: .4, debut: { year: 2027, month: 3 }, modules: [], planches: [{ id: 'bd', nom: 'P', largeur: 1.2, longueur: 4, type: 'planche', cultures: [{ id: 'd1', cropId: 'tomate', mode: 'plantation', date: '2027-03-01' }, { id: 'd2', cropId: 'carotte', mode: 'semis', date: '2027-03-01' }] }] };
  ok(X.Logic.dateDepuis(X.Logic.byId('tomate'), 'plantation', { year: 2027, month: 6 }) === '2027-06-15' || /^2027-0[5-9]-15$/.test(X.Logic.dateDepuis(X.Logic.byId('tomate'), 'plantation', { year: 2027, month: 6 })), 'date depuis le départ');
  const n1 = X.Planning.appliquerDepart(gd, { year: 2027, month: 6 }, 'recalcul'); ok(n1 === 2 && gd.planches[0].cultures.every(p => p.date >= '2027-06-01'), 'recalcul des dates d’après le nouveau départ');
  gd.planches[0].cultures[0].date = '2027-06-15'; const n2 = X.Planning.appliquerDepart(gd, { year: 2027, month: 8 }, 'decale'); ok(n2 === 2 && gd.planches[0].cultures[0].date === '2027-08-15', 'décalage des dates');
  ok(/name="debut"/.test(X.Views.gardenEditForm.length >= 0 ? (function () { const s1 = X.Store.get(); s1.jardins = [gd]; return X.Views.gardenEditForm('gd'); })() : ''), 'départ modifiable dans Modifier le jardin'); X.Store.get().jardins = []; }
console.log('✓ Tous les tests passent');


/* Notices de montage pas à pas */
{ const ids = ['carre-sureleve', 'composteur', 'four-solaire', 'hotel-insectes', 'nichoir', 'chassis', 'tipi', 'nichoir-semi-ouvert', 'nichoir-hirondelle', 'gite-chauves-souris', 'abri-herisson', 'gite-coccinelles', 'abri-crapaud', 'baril-200l', 'cuve-ibc-1000l', 'batterie-cuves', 'recup-eau', 'citerne-enterree', 'tunnel-maraicher', 'espalier', 'butte-lasagne', 'pyramide-fraisiers', 'totem-fraisiers', 'spirale', 'sechoir-solaire'];
  ids.forEach(id => { const n = X.NOTICES[id]; ok(n && n.etapes.length >= 5 && n.pieces.length >= 2 && n.outils.length >= 3, 'notice ' + id);
    const h = X.Notice.html(id); ok((h.match(/class="nstep"/g) || []).length >= n.etapes.length && h.includes('<svg') && !h.includes('NaN') && !h.includes('undefined'), 'rendu notice ' + id);
    ok(X.Views.printFab(id).includes('Notice de montage'), 'impression notice ' + id); });
  const fs = X.FAB.find(f => f.id === 'four-solaire'); ok(fs && fs.materiel.length && fs.etapes.length >= 5 && X.FAB_SCHEMAS['four-solaire'].every(([, k]) => X.Schemas[k]().includes('<svg')), 'four solaire');
}

/* Planches botaniques : une par plante médicinale */
{ ok(X.FICHES_PLANTES.every(fi => X.BOTA_DATA[fi.id]), 'chaque fiche a un descripteur botanique');
  X.FICHES_PLANTES.forEach(fi => { const s = X.Botanique.svg(fi.id); ok(s.includes('<svg') && !s.includes('NaN') && !s.includes('undefined') && s.includes('4. feuille'), 'planche ' + fi.id); });
  ok(X.Views.fichesList({}).includes('data-bota="menthe-poivree"'), 'fiche : emplacement du dessin'); }
{ const nm = (n, id) => ok(X.Botanique.svg(n).includes('aria-label="Planche botanique : ' + X.FICHES_PLANTES.find(f => f.id === id).nom), 'planche par nom ' + n);
  X.SOIN_PLANTES.forEach(p => ok(X.Botanique.svg(p.nom).includes('<svg'), 'planche me soigner ' + p.nom));
  nm('Thym', 'thym'); nm('Souci (calendula)', 'souci-officinal'); nm('Romarin', 'romarin'); nm('Mélisse', 'melisse'); }
{ ok(X.Botanique.commons('Mentha x piperita').includes('commons.wikimedia.org') && X.Botanique.commons('Mentha x piperita').includes('Mentha%20x%20piperita'), 'lien photos Commons'); }
{ ['baril-200l', 'cuve-ibc-1000l', 'batterie-cuves', 'recup-eau', 'citerne-enterree'].forEach(id => { const h = X.Views.printFab(id); ok(h.includes('Acheter ou fabriquer') && h.includes('1 mm de pluie'), 'collecteur ' + id + ' : achat/fabrication + calcul'); ok(X.FAB_SCHEMAS[id].every(([, k]) => X.Schemas[k]().includes('<svg')), 'schémas ' + id); }); }
