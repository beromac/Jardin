/* Plantes personnalisées (ajout d'une plante ou d'une fleur avec fiche et associations automatiques)
   et « Composer mon jardin » (choix des plantes → planches, dispositions, rotation, associations et fleurs bénéfiques). */

const Custom = (() => {
  const pad = n => String(n).padStart(2, '0');
  const CATS = { legume: 'Légume', aromatique: 'Aromate', compagne: 'Fleur ou plante compagne' };
  const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);

  /** Construit une fiche complète (même format que les fiches intégrées) depuis les données saisies. */
  function toCrop(d) {
    const p = d.p || 25, r = d.r || 0;
    const cat = CATS[d.cat] ? d.cat : 'legume';
    const fam = d.famille || 'Famille non précisée';
    const delai = d.jP || (cat === 'legume' ? 80 : 60);
    return {
      id: d.id, nom: d.nom, emoji: d.emoji || (cat === 'compagne' ? '🌼' : cat === 'aromatique' ? '🌿' : '🌱'), cat,
      type: cat === 'compagne' ? 'fleur' : cat === 'aromatique' ? 'aromate' : (d.type || 'feuille'), famille: fam, rot: d.rot || 'D',
      sa: d.sa || [], st: d.st || [], pl: d.pl || [], re: d.re || [], jS: d.jS || delai + 20, jP: delai, fen: d.fen || 120,
      kg: d.kg || 0, rend: d.rend || 3, esp: `${p} cm sur le rang${r ? `, ${r} cm entre rangs` : ''}`, prof: d.prof || '2 à 3 fois la taille de la graine',
      sol: d.sol || 'Soleil. Sol meuble, riche en humus, bien drainé.', eau: d.eau || 5, assoc: [], eviter: [],
      suivi: [{ j: 20, a: 'Éclaircir si les plants sont trop serrés, désherber et pailler.' }, { j: 50, a: 'Surveiller les ravageurs et les maladies ; arroser au pied selon la météo.' }],
      parasites: [],
      conseil: d.conseil || 'Fiche créée par vos soins : complétez-la avec vos observations (variété, date de semis réussie, emplacement).',
      conserv: d.conserv || 'Selon l’usage : consommer frais, sécher ou congeler. Voir le guide « Conserver ».',
      custom: true, amisIds: d.amis || [], ennemisIds: d.ennemis || [], dispo: d.d || 'rang'
    };
  }

  function apply(d) {
    const c = toCrop(d), i = CROPS.findIndex(x => x.id === c.id);
    if (i >= 0) CROPS[i] = c; else CROPS.push(c);
    IMPL[c.id] = { d: DISPOS[c.dispo] ? c.dispo : 'rang', p: d.p || 25, r: d.r || 0 };
    Rel.forget(c.id);
    for (const a of c.amisIds) if (Rel.byId(a)) Rel.addRel(c.id, a, '+');
    for (const a of c.ennemisIds) if (Rel.byId(a)) Rel.addRel(c.id, a, '-');
    Rel.refresh();
    return c;
  }
  /* ---- arbres fruitiers et petits fruits personnalisés ---- */
  const MULTI_PORT = { arbre: ['greffe-fente', 'greffe-ecusson', 'semis-noyau'], buisson: ['marcotte-cepee', 'bouture-hiver', 'drageon'], liane: ['bouture-hiver', 'marcotte-simple'], rampant: ['stolon'] };
  function applyFruit(d) {
    const port = MULTI_PORT[d.port] ? d.port : 'arbre';
    const f = {
      id: d.id, nom: d.nom, emoji: d.emoji || '🌳', cat: 'fruit', famille: d.famille || 'Famille non précisée', pl: d.pl, ta: d.ta, re: d.re, gr: d.gr || [],
      nb: d.nb || 1, prod: d.nb || 1, kgPied: d.kgPied || 10, dist: `${String(d.d).replace('.', ',')} m entre pieds`, prod1: d.prod1 || 'Premiers fruits en 3 à 5 ans',
      sol: d.sol || 'Soleil. Sol profond, frais et bien drainé.', poll: d.poll || 'Se renseigner sur la pollinisation de la variété (planter 2 variétés si besoin).',
      taille: d.taille || 'Tailler hors gel : supprimer le bois mort et les branches qui se croisent, aérer le centre, garder une forme équilibrée.',
      variete: d.variete || 'Choisir des variétés rustiques, adaptées à votre région.', parasites: [], conseil: d.conseil || 'Fiche créée par vos soins : complétez-la avec vos observations.',
      conserv: d.conserv || 'Consommer frais, congeler, transformer en confiture ou en compote, ou sécher.', custom: true, pollinise: false
    };
    completeFruit(f, { port, h: d.h, l: d.lg, d: d.d, vie: d.vie || '', porteGreffe: d.porteGreffe || '' });
    const i = FRUITS.findIndex(x => x.id === f.id); if (i >= 0) FRUITS[i] = f; else FRUITS.push(f);
    for (const m of MULTI) { m.pour = m.pour.filter(x => x !== f.id); if ((MULTI_PORT[port] || []).includes(m.id)) m.pour.push(f.id); }
    return f;
  }
  function saveFruit(raw) {
    const st = Store.get();
    const nom = String(raw.nom || '').trim().slice(0, 40); if (!nom) return { error: 'Donnez un nom à l’arbre.' };
    const months = a => [...new Set((a || []).map(Number).filter(m => m >= 1 && m <= 12))].sort((x, y) => x - y);
    const num = (v, lo, hi, def) => { const x = Number(String(v).replace(',', '.')); return isFinite(x) && x >= lo && x <= hi ? x : def; };
    let id = raw.id;
    if (!id) { id = 'perso-' + (slug(nom) || Store.uid()); let k = 2; const base = id; while (Logic.byId(id)) id = base + '-' + k++; }
    const d = {
      id, fruit: true, nom, emoji: String(raw.emoji || '').trim().slice(0, 4), port: MULTI_PORT[raw.port] ? raw.port : 'arbre', famille: String(raw.famille || '').trim().slice(0, 30),
      h: num(raw.h, 0.1, 40, 4), lg: num(raw.l, 0.1, 40, 3), d: num(raw.d, 0.2, 40, 4), pl: months(raw.pl), ta: months(raw.ta), re: months(raw.re), gr: months(raw.gr),
      nb: Math.round(num(raw.nb, 1, 20, 1)), kgPied: num(raw.kgPied, 0.1, 500, 10), prod1: String(raw.prod1 || '').trim().slice(0, 120), poll: String(raw.poll || '').trim().slice(0, 200),
      sol: String(raw.sol || '').trim().slice(0, 200), taille: String(raw.taille || '').trim().slice(0, 600), variete: String(raw.variete || '').trim().slice(0, 300),
      conseil: String(raw.conseil || '').trim().slice(0, 600), vie: String(raw.vie || '').trim().slice(0, 40), porteGreffe: String(raw.porteGreffe || '').trim().slice(0, 200)
    };
    if (!d.pl.length && !d.re.length) return { error: 'Cochez au moins un mois de plantation ou de récolte.' };
    const i = st.custom.findIndex(x => x.id === id);
    if (i >= 0) st.custom[i] = d; else st.custom.push(d);
    Store.save(); return { crop: applyFruit(d) };
  }
  function loadAll() { for (const d of Store.get().custom) { try { if (d.fruit) applyFruit(d); else apply(d); } catch (e) { /* fiche invalide ignorée */ } } }

  function save(raw) {
    const st = Store.get();
    const nom = String(raw.nom || '').trim().slice(0, 40); if (!nom) return { error: 'Donnez un nom à la plante.' };
    let id = raw.id;
    if (!id) {
      id = 'perso-' + (slug(nom) || Store.uid()); let k = 2; const base = id;
      while (Logic.byId(id)) id = base + '-' + k++;
    }
    const months = a => [...new Set((a || []).map(Number).filter(m => m >= 1 && m <= 12))].sort((x, y) => x - y);
    const num = (v, lo, hi, def) => { const x = Number(String(v).replace(',', '.')); return isFinite(x) && x >= lo && x <= hi ? x : def; };
    const d = {
      id, nom, emoji: String(raw.emoji || '').trim().slice(0, 4), cat: CATS[raw.cat] ? raw.cat : 'legume', famille: String(raw.famille || '').trim().slice(0, 30),
      rot: ['A', 'B', 'C', 'D'].includes(raw.rot) ? raw.rot : 'D', sa: months(raw.sa), st: months(raw.st), pl: months(raw.pl), re: months(raw.re),
      p: num(raw.p, 2, 500, 25), r: num(raw.r, 0, 500, 30), d: DISPOS[raw.d] ? raw.d : 'rang', eau: Math.round(num(raw.eau, 1, 30, 5)),
      kg: num(raw.kg, 0, 2000, 0), rend: num(raw.rend, 0.2, 30, 3), conseil: String(raw.conseil || '').trim().slice(0, 600),
      amis: [].concat(raw.amis || []).filter(Boolean), ennemis: [].concat(raw.ennemis || []).filter(Boolean)
    };
    if (!d.sa.length && !d.st.length && !d.pl.length) return { error: 'Cochez au moins un mois de semis ou de plantation.' };
    const i = st.custom.findIndex(x => x.id === id);
    if (i >= 0) st.custom[i] = d; else st.custom.push(d);
    Store.save(); const c = apply(d);
    return { crop: c };
  }

  function remove(id) {
    const st = Store.get(); st.custom = st.custom.filter(x => x.id !== id);
    for (const g of st.jardins) for (const b of g.planches) b.cultures = b.cultures.filter(p => p.cropId !== id);
    const i = CROPS.findIndex(x => x.id === id); if (i >= 0) CROPS.splice(i, 1);
    const j = FRUITS.findIndex(x => x.id === id); if (j >= 0) FRUITS.splice(j, 1);
    for (const m of MULTI) m.pour = m.pour.filter(x => x !== id);
    delete IMPL[id]; Rel.forget(id); Rel.refresh(); Store.save();
  }

  return { toCrop, apply, loadAll, save, saveFruit, remove, CATS };
})();

/* ================== Composer mon jardin ================== */
const Compose = (() => {
  let ALLEE = 0.5; const W = 1.2, SEUIL = 8;   // SEUIL : longueur de planche (m) à partir de laquelle une culture mérite une planche entière (≈ 10 m²)
  const r1 = x => Math.round(x * 10) / 10;
  const up05 = x => Math.max(1, Math.ceil(x * 2 - 1e-9) / 2);

  let START = 1, RECOLTE = null;   // RECOLTE : {year, month} = date à laquelle le jardin doit commencer à donner   // mois de départ du jardin : les semis et plantations commencent à partir de ce mois
  function dateFor(c, year) {
    const mode = c.pl.length ? 'plantation' : 'semis';
    const arr = mode === 'plantation' ? c.pl : (c.st.length ? c.st : c.sa);
    const sorted = arr.slice().sort((a, b) => a - b);
    /* Objectif « récolter dès tel mois » : on remonte dans le temps de la durée de culture jusqu'à une période de semis/plantation permise. */
    if (RECOLTE && sorted.length && c.kg > 0) {
      const j = Logic.joursRecolte(c, mode);
      if (j > 0) {
        const tgt = new Date(RECOLTE.year, RECOLTE.month - 1, 15, 12), ideal = Logic.addDays(tgt, -j), lim = new Date(year, START - 1, 1, 12);
        const cands = [];
        for (const y of [ideal.getFullYear() - 1, ideal.getFullYear(), ideal.getFullYear() + 1]) for (const mm of sorted) cands.push(ideal.getFullYear() === y && ideal.getMonth() + 1 === mm ? ideal : new Date(y, mm - 1, 15, 12));
        cands.sort((a, b) => a - b);
        const before = cands.filter(d => d <= ideal && d >= lim), M = MOIS_NOMS[RECOLTE.month - 1].toLowerCase();
        if (before.length) { const d = before[before.length - 1]; return { mode, date: Logic.ymd(d), note: `🎯 ${mode === 'semis' ? 'Semis' : 'Plantation'} calculé pour récolter dès ${M}` }; }
        const d = cands.find(x => x >= lim) || cands[0], first = Logic.addDays(d, j);
        return { mode, date: Logic.ymd(d), note: `⚠ Trop tard pour récolter en ${M} : premières récoltes vers ${MOIS_NOMS[first.getMonth()].toLowerCase()}` };
      }
    }
    const m = sorted.find(x => x >= START);
    if (m) return { mode, date: `${year}-${String(m).padStart(2, '0')}-15` };
    return { mode, date: `${year + (START > 1 ? 1 : 0)}-${String(sorted[0] || 4).padStart(2, '0')}-15` };
  }
  const mkCulture = (c, year, extra) => Object.assign({ id: Store.uid(), cropId: c.id, qte: '', note: '' }, dateFor(c, year), extra || {});

  /** Longueur de planche (m) nécessaire à une culture pour n personnes */
  function besoinLg(c, n, scale, part) { const area = c.kg > 0 ? Logic.besoinCulture(c, n).surface * (part || 1) : 1; return Math.max(0.4, r1((Math.max(0.5, area) * (scale || 1)) / W)); }

  /** Type d'aménagement d'une culture selon le mode : 'planche' ou 'carre' */
  function typeFor(c, need, mode) {
    if (mode === 'planches') return 'planche';
    if (mode === 'carres') return 'carre';
    const d = (typeof IMPL !== 'undefined' && IMPL[c.id] && IMPL[c.id].d) || 'rang';
    return (need >= SEUIL || d === 'poquet') ? 'planche' : 'carre';
  }
  const RAISON = {
    planche: (c, need) => `${need >= SEUIL ? 'grande surface (' + r1(need * W) + ' m²)' : 'plante volumineuse'} : un rang continu, des allées de chaque côté, passage et récolte faciles`,
    carre: (c, need) => `petite quantité (${r1(need * W)} m²) : carré compact de 1,2 m, soigné, récolte à portée de main sans marcher dessus`
  };

  /** Construit les planches et carrés (non placés) pour un mode donné */
  function beds(crops, n, mode, opts) {
    const year = opts.year, ordre = { A: 0, B: 1, C: 2, D: 3 }, nbs = opts.nbs || {};
    const list = []; const reco = [];
    const compat = (b, c) => [...b.ids].every(id => Rel.relation(c.id, id) !== '-');
    const bonus = (b, c) => [...b.ids].filter(id => Rel.relation(c.id, id) === '+').length;
    const maxL = { planche: 8, carre: 1.2 };
    const newBed = (type, grp) => { const b = { type, grp, items: [], len: 0, ids: new Set(), bord: [] }; list.push(b); return b; };
    const ignorees = [];
    for (const c of crops.filter(x => x.cat === 'legume').sort((a, b) => (ordre[a.rot] - ordre[b.rot]) || (b.kg - a.kg))) {
      const un = nbs[c.id] ? Math.max(1, Math.round(nbs[c.id] * Math.min(1, opts.scale || 1))) : 0;
      let need = un ? Layout.lenForCount(Layout.spec({ cropId: c.id }), un, W) : besoinLg(c, n, opts.scale, opts.part); const type = typeFor(c, need, mode);
      const needTot = need; let left = un;
      reco.push({ c, type, need, raison: RAISON[type](c, need) });
      while (need > 0.05) {
        const take = Math.min(need, maxL[type]);
        const bed = list.find(b => b.type === type && b.grp === c.rot && b.len + take <= maxL[type] + 0.001 && compat(b, c)) || newBed(type, c.rot);
        const share = un ? (need - take <= 0.05 ? left : Math.min(left, Math.max(1, Math.round(un * take / needTot)))) : 0; left -= share;
        bed.items.push({ c, lg: r1(take), nb: share || undefined }); bed.len += take; bed.ids.add(c.id); need = r1(need - take);
      }
    }
    const pickBed = c => {
      let best = null, bs = -1e9;
      for (const b of list) { if (!compat(b, c)) continue; const s = bonus(b, c) * 10 - b.len - (b.type === 'carre' ? 3 : 0); if (s > bs) { bs = s; best = b; } }
      return best;
    };
    const fa = Math.max(0.6, Math.min(2.5, opts.scale || 1));
    const aroma = crops.filter(x => x.cat === 'aromatique').sort((a, b) => (a.soin ? 1 : 0) - (b.soin ? 1 : 0));
    for (const c of aroma) {
      const un = nbs[c.id] ? Math.max(1, Math.round(nbs[c.id] * Math.min(1, opts.scale || 1))) : 0;
      const lgP = un ? Math.max(0.3, Layout.lenForCount(Layout.spec({ cropId: c.id }), un, W)) : r1(0.5 * fa);
      let b = list.find(x => x.type === 'planche' && compat(x, c) && x.len + lgP <= maxL.planche + 0.001) || (un ? null : list.find(x => x.type === 'carre' && x.len + 0.3 <= maxL.carre + 0.001 && compat(x, c))) || null;
      if (!b) { b = newBed('planche', 'D'); if (!compat(b, c)) { ignorees.push(c); continue; } }
      const lg = b.type === 'carre' ? 0.3 : lgP; b.items.push({ c, lg, nb: un || undefined }); b.len += lg; b.ids.add(c.id);
    }
    /* Jardin fleuri : massifs de fleurs d'ornement sur leurs propres planches */
    let massif = null;
    for (const c of crops.filter(x => x.deco)) {
      if (!massif || massif.len + 0.6 > maxL.planche + 0.001) massif = newBed('planche', 'D');
      massif.items.push({ c, lg: 0.6 }); massif.len += 0.6; massif.ids.add(c.id);
    }
    for (const c of crops.filter(x => x.cat === 'compagne' && !x.deco)) {
      const b = pickBed(c) || list[0]; if (!b) { ignorees.push(c); continue; }
      b.bord.push(c); b.ids.add(c.id);
    }
    if (opts.fleurs !== false) {
      for (const b of list) {
        const tmp = { cultures: b.items.map(it => ({ id: 'x', cropId: it.c.id, date: dateFor(it.c, year).date, mode: 'plantation' })).concat(b.bord.map(c => ({ id: 'y', cropId: c.id, date: dateFor(c, year).date, mode: 'plantation' }))), largeur: W, longueur: Math.max(1, b.len) };
        const vs = Layout.voisins(tmp, 40);
        const fl = vs.find(v => v.c.cat === 'compagne' && !v.c.deco); if (fl) { b.bord.push(fl.c); b.ids.add(fl.c.id); }
        if (b.type === 'planche') { const ar = vs.find(v => v.c.cat === 'aromatique' && !b.ids.has(v.c.id)); if (ar && b.len + 0.5 <= maxL.planche + 0.5) { b.items.push({ c: ar.c, lg: 0.5 }); b.len += 0.5; b.ids.add(ar.c.id); } }
      }
    }
    /* Départ tardif : une planche dont toutes les cultures tombent l'année suivante resterait vide (jachère) : on y ajoute des cultures d'arrière-saison réalisables dès le mois de départ */
    if (START > 1) {
      const pool = CROPS.filter(c => c.cat === 'legume' && !c.soin && c.kg > 0);
      for (const b of list) {
        const inYear = it => dateFor(it.c, year).date.slice(0, 4) === String(year);
        if (b.items.some(inYear)) continue;
        const cand = pool.filter(c => !b.ids.has(c.id) && dateFor(c, year).date.slice(0, 4) === String(year) && compat(b, c) && [...b.ids].every(id => Rel.relation(id, c.id) !== '-')).sort((a, c) => (bonus(b, c) - bonus(b, a)) || (a.jP || 0) - (c.jP || 0));
        const lgB = b.type === 'carre' ? 0.6 : r1(Math.min(maxL.planche, Math.max(1, b.len) / 2));
        let added = 0; for (const c of cand) { if (added >= 2) break; if (![...b.ids].every(id => Rel.relation(c.id, id) !== '-' && Rel.relation(id, c.id) !== '-')) continue; b.items.push({ c, lg: lgB }); b.ids.add(c.id); added++; }
      }
    }
    const cnt = {};
    const planches = list.map(b => {
      const key = b.type + b.grp; cnt[key] = (cnt[key] || 0) + 1;
      const cultures = b.items.map(it => mkCulture(it.c, year, it.nb ? { lg: it.lg, nb: it.nb } : { lg: it.lg })).concat(b.bord.map(c => mkCulture(c, year, { dispo: 'bordure' })));
      const nom = b.type === 'carre' ? `Carré ${b.grp}${cnt[key]} · ${GROUPES_NOMS[b.grp]}` : `Planche ${b.grp}${cnt[key]} · ${GROUPES_NOMS[b.grp]}`;
      return { id: Store.uid(), nom, type: b.type, largeur: W, longueur: b.type === 'carre' ? 1.2 : up05(b.len), zone: b.grp, zoneAn: year,
        note: b.type === 'carre' ? 'Carré potager composé automatiquement : petites cultures compatibles, fleurs bénéfiques en bordure.' : 'Planche composée automatiquement : cultures compatibles, disposition conseillée, fleurs et aromates bénéfiques en bordure.', cultures };
    });
    return { planches, reco, ignorees };
  }

  /** Construit un jardin pour n personnes avec les plantes ids, sur le terrain décrit par opts (forme, largeur, longueur, poly) */
  function build(ids, n, opts) {
    opts = opts || {}; const debut = opts.debut && opts.debut.month ? { year: Number(opts.debut.year) || new Date().getFullYear(), month: Math.min(12, Math.max(1, Math.round(Number(opts.debut.month)))) } : null;
    ALLEE = Math.min(2, Math.max(0.3, Number(opts.allee) || 0.5)); START = debut ? debut.month : 1; RECOLTE = opts.recolte && opts.recolte.month ? { year: Number(opts.recolte.year) || new Date().getFullYear(), month: Math.min(12, Math.max(1, Math.round(Number(opts.recolte.month)))) } : null; const year = debut ? debut.year : (opts.year || new Date().getFullYear()); n = Math.min(20, Math.max(1, Math.round(Number(n) || 5)));
    const prevYear = Layout.getYear(); Layout.setYear(year);
    const crops = [...new Set(ids)].map(Logic.byId).filter(c => c && c.cat !== 'fruit');
    const fruitIds = [...new Set(ids)].map(Logic.byId).filter(c => c && c.cat === 'fruit').map(c => c.id);
    /* Modules eau (aquaculture / hydroculture) : choisis ou proposés ; les plantes qu'ils portent quittent les planches */
    let modIds = Array.isArray(opts.modules) ? opts.modules.slice() : (opts.modules === 'auto' ? Hydro.suggest(crops.map(c => c.id)) : []);
    modIds = [...new Set(modIds)].filter(id => HYDRO_BY[id]);
    if (fruitIds.length && !modIds.some(id => HYDRO_BY[id].maxp)) modIds.push(fruitIds.length >= 3 ? 'verger' : 'haie');
    const modCrops = crops.map(c => c.id).concat(fruitIds);
    const cloneMods = () => (opts.premods || []).map(m => JSON.parse(JSON.stringify(m)));
    const prevMods = Hydro.make(modIds, modCrops).concat(cloneMods());
    const aMod = new Set(); prevMods.forEach(m => (m.plants || []).forEach(p => aMod.add(p.cropId)));
    const soilCrops = crops.filter(c => !aMod.has(c.id));
    const mkGarden = (pl, side) => {
      const forme = opts.forme || 'rect';
      const g = { id: Store.uid(), nom: opts.nom || `Jardin composé (${n} pers.)`, forme, largeur: opts.largeur || side, longueur: opts.longueur || side, allee: ALLEE, planches: pl, modules: Hydro.make(modIds, modCrops).concat(cloneMods()) };
      if (forme === 'libre' && opts.poly) g.poly = opts.poly;
      return g;
    };
    const run1 = (mode, scale) => {
      const r = soilCrops.length ? beds(soilCrops, n, mode, { year, fleurs: opts.fleurs, scale, nbs: opts.nbs, part: opts.part }) : { planches: [], reco: [], ignorees: [] };
      const total = r.planches.concat(prevMods).reduce((s, b) => s + (b.largeur + ALLEE) * (b.longueur + ALLEE), 0);
      const g = mkGarden(r.planches, Math.max(6, Math.ceil(Math.sqrt(total * 1.25))));
      const p = Shape.place(g); const need = r.planches.concat(g.modules).reduce((s, b) => s + b.largeur * b.longueur, 0);
      return { g, r, need, placed: need ? p.used / need : 1, hors: p.hors, scale };
    };
    /* Terrain imposé et trop petit : on réduit les quantités (recherche dichotomique) pour que tout tienne */
    const run = mode => {
      let best = run1(mode, 1);
      if (opts.grow && !(opts.part < 1) && opts.largeur && opts.longueur && soilCrops.length && best.hors === 0) {
        for (const sc of [4, 3, 2.5, 2, 1.6, 1.3]) { const t = run1(mode, sc); if (t.hors === 0) { best = t; break; } }
      }
      if (!(opts.largeur && opts.longueur) || opts.adapter === false || best.hors === 0) return best;
      let lo = 0.03, hi = 1, found = null;
      for (let i = 0; i < 7; i++) { const mid = (lo + hi) / 2, t = run1(mode, mid); if (t.hors === 0) { found = t; lo = mid; } else hi = mid; }
      return found || run1(mode, lo);
    };
    let mode = opts.mode || 'auto', texte = '', essais = null;
    let out;
    if (mode === 'auto') {
      essais = ['mixte', 'planches', 'carres'].map(m => Object.assign({ m }, run(m)));
      const score = e => e.scale * e.placed;   // quantités conservées × part placée
      const bestScore = Math.max(...essais.map(score));
      out = essais.find(e => score(e) >= bestScore - 0.02);   // ordre de préférence : panaché, planches, carrés
      const nom = { mixte: 'panaché (planches + carrés)', planches: 'planches', carres: 'carrés' };
      texte = `Je vous propose : ${nom[out.m]}. ` + essais.map(e => `${nom[e.m]} : ${Math.round(e.scale * e.placed * 100)} % des besoins sur votre terrain`).join(' · ') + '.';
      mode = out.m;
    } else out = run(mode);
    Layout.setYear(prevYear); START = 1; RECOLTE = null;
    const g = out.g;
    if (debut) { g.debut = debut; g.setup = Planning.setup(g, debut); }
    const alertes = Alertes.verifier({ garden: g, ignorees: out.r.ignorees, hors: out.hors, couverture: out.scale, surfaceTerrain: Shape.surface(g), nbCultures: g.planches.reduce((s, b) => s + b.cultures.length, 0) }, ids, opts.nbs, n, opts.part);
    return { alertes, garden: g, modules: g.modules, ignorees: out.r.ignorees, reco: out.r.reco, mode, texte, hors: out.hors, couverture: out.scale, surfaceTerrain: Shape.surface(g),
      nbCultures: g.planches.reduce((s, b) => s + b.cultures.length, 0) };
  }
  /** Date de semis ou plantation conseillée pour une culture dans l'année donnée (indépendante du mois de départ du jardin). */
  function dateForYear(c, year) { const s0 = START; START = 1; try { return dateFor(c, year); } finally { START = s0; } }
  return { build, besoinLg, SEUIL, dateForYear };
})();

/* ================== Vues ================== */
Object.assign(Views, {
  customForm(id) {
    const d = id ? Store.get().custom.find(x => x.id === id) : null;
    const v = d || { cat: 'legume', rot: 'D', p: 25, r: 30, d: 'rang', eau: 5, rend: 3, kg: 0, sa: [], st: [], pl: [], re: [], amis: [], ennemis: [] };
    const MOIS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const mois = (name, sel) => `<div class="pick-grid">${MOIS.map((l, i) => `<label class="pick mini"><input type="checkbox" name="${name}" value="${i + 1}" ${sel.includes(i + 1) ? 'checked' : ''}>${l}</label>`).join('')}</div>`;
    const list = (arr) => CROPS.filter(c => !c.custom || c.id !== (d && d.id)).map(c => `<option value="${esc(c.id)}" ${arr.includes(c.id) ? 'selected' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</option>`).join('');
    const full = CROPS.filter(c => c.id !== (d && d.id));
    const opt = (arr) => full.map(c => `<option value="${esc(c.id)}" ${arr.includes(c.id) ? 'selected' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</option>`).join('');
    return `<h1>${d ? 'Modifier' : '➕ Ajouter'} une plante ou une fleur</h1>
      <p class="muted small">La fiche, le calendrier, les associations et les calculs du jardin sont créés automatiquement, comme pour les plantes déjà enregistrées.</p>
      <form data-form="custom"><input type="hidden" name="id" value="${esc(d ? d.id : '')}">
      <div class="reco"><p class="small">🌐 <b>Fiche automatique :</b> tapez le nom ci-dessous, puis touchez le bouton. Sans connexion, remplissez simplement la fiche à la main.</p><button type="button" class="btn small" data-act="web-fiche">🌐 Remplir depuis internet</button><p class="small muted" id="web-status"></p></div>
      <label>Nom</label><input name="nom" required maxlength="40" value="${esc(d ? d.nom : '')}" placeholder="ex. Cosmos, Physalis, Chou rave…">
      <label>Emoji (facultatif)</label><input name="emoji" maxlength="4" value="${esc(d ? d.emoji : '')}" placeholder="🌸">
      <label>Type</label><select name="cat">${Object.entries(Custom.CATS).map(([k, l]) => `<option value="${k}" ${v.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label>Famille botanique (pour la rotation)</label><input name="famille" maxlength="30" value="${esc(d ? d.famille : '')}" placeholder="ex. Astéracées, Brassicacées…">
      <label>Groupe de rotation</label><select name="rot">${['A', 'B', 'C', 'D'].map(k => `<option value="${k}" ${v.rot === k ? 'selected' : ''}>${k} · ${esc(GROUPES_NOMS[k])}</option>`).join('')}</select>
      <label>Mois de semis sous abri</label>${mois('sa', v.sa)}
      <label>Mois de semis en pleine terre</label>${mois('st', v.st)}
      <label>Mois de plantation / repiquage</label>${mois('pl', v.pl)}
      <label>Mois de récolte (ou de floraison)</label>${mois('re', v.re)}
      <label>Disposition conseillée</label><select name="d">${Object.entries(DISPOS).map(([k, x]) => `<option value="${k}" ${v.d === k ? 'selected' : ''}>${x.emoji} ${esc(x.nom)}</option>`).join('')}</select>
      <div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label>Écart sur le rang (cm)</label><input name="p" type="number" min="2" max="500" value="${esc(v.p)}"></div><div style="flex:1"><label>Écart entre rangs (cm)</label><input name="r" type="number" min="0" max="500" value="${esc(v.r)}"></div></div>
      <div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label>Arrosage (tous les x jours)</label><input name="eau" type="number" min="1" max="30" value="${esc(v.eau)}"></div><div style="flex:1"><label>Rendement (kg/m²)</label><input name="rend" type="number" step="0.1" min="0.2" max="30" value="${esc(v.rend)}"></div></div>
      <label>Besoin annuel pour 5 personnes (kg, 0 si fleur)</label><input name="kg" type="number" step="1" min="0" max="2000" value="${esc(v.kg)}">
      <label>Bons voisins (maintenir appuyé pour en choisir plusieurs)</label><select name="amis" multiple size="6">${opt(v.amis)}</select>
      <label>Mauvais voisins</label><select name="ennemis" multiple size="6">${opt(v.ennemis)}</select>
      <label>Conseil de culture (facultatif)</label><textarea name="conseil" rows="3" maxlength="600">${esc(d ? d.conseil : '')}</textarea>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer la plante</button>${d ? `<button class="btn danger" type="button" data-act="custom-del" data-id="${esc(d.id)}">🗑️ Supprimer</button>` : ''}<button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },

  customList() {
    const l = Store.get().custom; if (!l.length) return '';
    return `<h2>Mes plantes ajoutées</h2><div class="card">${l.map(d => `<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0"><span>${esc(d.emoji || '🌱')} ${esc(d.nom)}</span><span><button class="btn" data-act="fiche" data-id="${esc(d.id)}">Fiche</button> <button class="btn" data-act="custom-edit" data-id="${esc(d.id)}">✏️</button></span></div>`).join('')}</div>`;
  },

  /** Estimation en direct de la surface nécessaire selon les plantes cochées et le nombre de personnes. */
  composeInfo(form) {
    const n = Math.min(20, Math.max(1, Math.round(Number(form.elements.n.value) || 5)));
    const ids = [...form.querySelectorAll('input[name="c"]:checked')].map(i => i.value);
    let s = 0, kg = 0, k = 0;
    for (const id of ids) { const c = Logic.byId(id); if (!c || c.cat !== 'legume') continue; k++; const b = Logic.besoinCulture(c, n); s += c.kg > 0 ? b.surface : 1; kg += b.kg; }
    s = Math.round(s);
    return `<strong>${ids.length}</strong> plante${ids.length > 1 ? 's' : ''} choisie${ids.length > 1 ? 's' : ''} · environ <strong>${s} m²</strong> de planches (≈ ${Math.round(s * 1.5)} m² avec les allées) pour ${n} personne${n > 1 ? 's' : ''}${kg ? `, soit ~${Math.round(kg)} kg/an` : ''}.${s > 300 ? ' <span class="muted">C’est une surface d’autosuffisance quasi totale : décochez des plantes pour un jardin plus petit.</span>' : ''}`;
  },

  composeForm() {
    const st = Store.get(), n = st.settings.foyer;
    const BASE = ['pomme-de-terre', 'carotte', 'poireau', 'oignon', 'ail', 'tomate', 'courgette', 'haricot-vert', 'petit-pois', 'salade', 'radis', 'betterave', 'epinard', 'endive', 'chou-kale', 'persil', 'basilic', 'ciboulette'];
    const groups = [['legume', '🥕 Légumes'], ['aromatique', '🌿 Aromates'], ['compagne', '🌼 Fleurs et plantes compagnes'], ['deco', '🌷 Jardin fleuri (tulipes, dahlias, roses…)']];
    const sel = groups.map(([k, l]) => `<h2>${l}</h2><div class="pick-grid">${CROPS.filter(c => k === 'deco' ? c.deco : (c.cat === k && !c.deco)).map(c =>
      `<label class="pick"><input type="checkbox" name="c" value="${esc(c.id)}" ${BASE.includes(c.id) ? 'checked' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</label>`).join('')}</div>`).join('');
    return `<h1>🧩 Composer mon jardin</h1><p class="muted small">Choisissez ce que vous voulez cultiver : l’application calcule les surfaces pour votre famille, regroupe les plantes par groupe de rotation, évite les mauvais voisinages, choisit la disposition (rangs, tipi, palissade…), ajoute les allées et place les fleurs et aromates bénéfiques.</p>
      <form data-form="compose"><label>Nombre de personnes</label><input name="n" type="number" min="1" max="20" value="${esc(n)}">
      <label class="pick" style="margin-top:8px !important"><input type="checkbox" name="fleurs" ${opts.medical ? '' : 'checked'}> 🌼 Ajouter automatiquement les fleurs et aromates bénéfiques</label>
      <div class="card" id="compose-info" style="position:sticky;top:0;z-index:2"></div>
      ${sel}
      <p class="small muted">Besoin d’une plante qui n’est pas dans la liste ? Ajoutez-la dans l’onglet Fiches (➕ Ajouter une plante), elle apparaîtra ici.</p>
      <div class="btn-row"><button class="btn primary" type="submit">Calculer mon jardin</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  }
});

/* Bouton « Ajouter une plante » en tête de la liste des fiches + liste de mes plantes */
(() => {
  const old = Views.plants;
  Views.plants = function (UI) {
    const h = old.call(this, UI);
    return h.replace('<div class="chips">', '<div class="btn-row"><button class="btn" data-act="custom-new">➕ Ajouter une plante ou une fleur</button></div><div class="chips">') + Views.customList();
  };
  const oldG = Views.garden;
  Views.garden = function (UI) {
    let h = oldG.call(this, UI);
    h = h.replace(/(<div class="btn-row"><button class="btn primary" data-act="garden-new">)/, '<div class="btn-row"><button class="btn primary" data-act="compose">🧩 Composer mon jardin</button></div>$1');
    h = h.replace(/(<div class="btn-row"><button class="btn primary" data-act="garden-new">)/, '<div class="btn-row"><button class="btn primary" data-act="garden-med">🩺 Créer mon jardin médicinal</button></div>$1');
    if (!/data-act="compose"/.test(h)) h = h.replace('<h2>🏡 Autosuffisance', '<div class="btn-row"><button class="btn" data-act="compose">🧩 Composer un jardin</button><button class="btn" data-act="garden-med">🩺 Jardin médicinal</button></div><h2>🏡 Autosuffisance');
    return h;
  };
})();

/* ================== Créer mon jardin : forme du terrain, dimensions, planches / carrés, plantes ================== */
Object.assign(Views, {
  /** Formulaire unique de création de jardin (opts.compose : plantes de base pré-cochées) */
  gardenForm(opts) {
    opts = opts || {};
    const st = Store.get(), n = st.settings.foyer;
    const BASE = ['pomme-de-terre', 'carotte', 'poireau', 'oignon', 'ail', 'tomate', 'courgette', 'haricot-vert', 'petit-pois', 'salade', 'radis', 'betterave', 'epinard', 'endive', 'chou-kale', 'persil', 'basilic', 'ciboulette'];
    const radio = (name, val, label, chk) => `<label class="pick"><input type="radio" name="${name}" value="${val}" ${chk ? 'checked' : ''}>${label}</label>`;
    const MEDIDS = new Set([...SOIN_PLANTES.map(p => p.id), ...TISANES.map(t => t.id), 'fenouil', 'origan', 'bourrache', 'capucine', 'consoude', 'ail', 'oignon']);
    const groups = [['legume', '🥕 Légumes'], ['aromatique', '🌿 Aromates'], ['compagne', '🌼 Fleurs et plantes compagnes'], ['deco', '🌷 Jardin fleuri'], ['med', '🩺 Plantes médicinales']];
    const MEDBASE = MED_PRIO.slice(0, 18);
    const sel = groups.map(([k, l]) => `<h2>${l}</h2><div class="pick-grid">${CROPS.filter(c => k === 'med' ? c.soin : k === 'deco' ? c.deco : (c.cat === k && !c.soin && !c.deco)).map(c =>
      `<label class="pick"><input type="checkbox" name="c" value="${esc(c.id)}" ${(opts.compose && BASE.includes(c.id)) || (opts.medical && MEDBASE.includes(c.id)) ? 'checked' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</label>`).join('')}</div>`).join('');
    return `<h1>${opts.medical ? '🩺 Créer mon jardin médicinal' : opts.compose ? '🧩 Composer mon jardin' : '🌱 Créer mon jardin'}</h1>
      ${opts.medical ? '<p class="small muted">Le jardin est composé de planches de plantes médicinales (déjà cochées : modifiez la sélection). Récolte, séchage et recettes : onglet Jardiner au naturel › 🩺 Me soigner. Usages traditionnels, pas un avis médical.</p>' : ''}
      <p class="muted small">Indiquez la forme et les dimensions du terrain, puis choisissez des plantes : l’application place automatiquement les planches ou les carrés dans votre terrain, avec les allées, la rotation, les bonnes associations et les fleurs bénéfiques. Sans plante choisie, vous obtenez un terrain vide à remplir.</p>
      <form data-form="garden"><label>Nom</label><input name="nom" value="${opts.medical ? 'Mon jardin médicinal' : 'Mon potager'}" required maxlength="40">
      <h2>1. Le terrain</h2>
      <div class="pick-grid">${radio('forme', 'rect', '▭ Carré / rectangle', true)}${radio('forme', 'rond', '⭕ Rond / ovale', false)}${radio('forme', 'libre', '✏️ Je le dessine', false)}</div>
      <div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label id="lbl-l">Largeur (m)</label><input name="largeur" type="number" step="0.5" min="1" max="500" value="10" required></div>
        <div style="flex:1"><label id="lbl-h">Longueur (m)</label><input name="longueur" type="number" step="0.5" min="1" max="500" value="20" required></div></div>
      <label>Largeur des allées entre planches (cm)</label><input name="allee" type="number" min="30" max="200" step="5" value="50">
      <p class="small muted" id="forme-help">Dimensions totales du terrain. Pour un terrain rond, indiquez le diamètre dans les deux cases (valeurs différentes : ovale).</p>
      <div class="shape-libre" hidden><input type="hidden" name="poly" value="[]"><div class="drawpad-box"></div>
        <div class="btn-row"><button type="button" class="btn small" data-act="draw-undo">↩ Annuler le dernier point</button><button type="button" class="btn small" data-act="draw-clear">🗑️ Effacer</button></div>
        <p class="small muted">La zone de dessin correspond aux dimensions ci-dessus (largeur × longueur maximales du terrain).</p></div>
      <label>Mois de départ du jardin</label><select name="debut">${(() => { const d = new Date(), o = []; for (let i = 0; i < 12; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1); o.push(`<option value="${x.getFullYear()}-${x.getMonth() + 1}">${MOIS_NOMS[x.getMonth()]} ${x.getFullYear()}${i === 0 ? ' (ce mois-ci)' : ''}</option>`); } return o.join(''); })()}</select>
      <label>🎯 Je veux déjà récolter à partir de</label><select name="recolte"><option value="">Pas de souhait particulier</option>${(() => { const d = new Date(), o = []; for (let i = 1; i < 18; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1); o.push(`<option value="${x.getFullYear()}-${x.getMonth() + 1}">${MOIS_NOMS[x.getMonth()]} ${x.getFullYear()}</option>`); } return o.join(''); })()}</select>
      <p class="small muted">Si vous choisissez un mois (juin, par exemple), l’application remonte dans le temps : elle calcule pour chaque culture la date de semis ou de plantation permettant de récolter à cette date (ou signale quand c’est trop tard). Sinon, les semis et plantations commencent à partir du mois de départ.</p>
      <p class="small muted">Les semis et plantations commencent à partir de ce mois. L’application génère un planning : création du jardin, préparation du sol, construction, puis semis, plantations, soins et récoltes mois par mois.</p>
      <h2>2. Planches, carrés et styles de culture</h2>
      <div class="pick-grid">${radio('amenag', 'auto', '✨ L’appli me propose', true)}${radio('amenag', 'planches', '🧱 Planches', false)}${radio('amenag', 'carres', '🔲 Carrés potagers', false)}${radio('amenag', 'mixte', '🔀 Panaché', false)}</div>
      <p class="small muted">Planches : longs rangs, pour les grandes cultures (pommes de terre, haricots…). Carrés de 1,2 m : petites cultures soignées (salades, radis, aromates…). Panaché : planches pour les grandes surfaces, carrés pour le reste. « L’appli me propose » compare les trois sur votre terrain et choisit celui qui place le mieux vos plantes.</p>
      <h3>Styles de culture (permaculture), en plus ou à la place</h3>
      <p class="small muted">Ajoutez des structures du chapitre Permaculture : le jardin est agencé autour d’elles et les plantes qui leur conviennent y sont placées : aromates dans la spirale, courges et tomates sur la butte, haricots au tipi…</p>
      <label class="pick"><input type="checkbox" name="styleauto"> ✨ L’appli me propose les styles qui conviennent</label>
      <div class="pick-grid">${STYLES.map(m => `<label class="pick"><input type="checkbox" name="mod" value="${m.id}">${m.emoji} ${esc(m.nom)}</label>`).join('')}</div>
      <h2>3. Les plantes</h2>
      <label class="pick"><input type="radio" name="objectif" value="autonome" checked> 🌾 Jardin autonome : nourrir ma famille toute l’année</label>
      <label class="pick"><input type="radio" name="objectif" value="frais"> 🥗 Jardin plaisir : légumes et fruits frais au quotidien, sans viser l’autonomie (environ 30 % des besoins, récoltes étalées)</label>
      <label>Nombre de personnes à nourrir</label><input name="n" type="number" min="1" max="20" value="${esc(n)}">
      <label class="pick" style="margin-top:8px !important"><input type="checkbox" name="fleurs" checked> 🌼 Ajouter automatiquement les fleurs et aromates bénéfiques</label>
      <label class="pick" style="margin-top:8px !important"><input type="checkbox" name="adapter" checked> 📏 Adapter les quantités à la taille de mon terrain</label>
      <div class="card" id="compose-info" style="position:sticky;top:0;z-index:2"></div>
      ${sel}
      <p class="small muted">Une plante manque ? Ajoutez-la dans l’onglet Fiches (➕ Ajouter une plante), elle apparaîtra ici.</p>
      <h2>4. Eau : aquaculture et hydroculture (facultatif)</h2>
      <p class="small muted">Panachez la terre et l’eau : bassin à poissons, aquaponie, gouttières NFT, bac à radeau, Kratky, tour verticale. Les salades et herbes choisies ci-dessous iront dans ces modules plutôt qu’en planche.</p>
      <label class="pick"><input type="checkbox" name="modauto"> ✨ L’appli me propose les modules qui conviennent</label>
      <div class="pick-grid">${HYDRO.map(m => `<label class="pick"><input type="checkbox" name="mod" value="${m.id}">${m.emoji} ${esc(m.nom)}</label>`).join('')}</div>
      <div class="btn-row"><button class="btn primary" type="submit">${opts.compose || opts.medical ? 'Calculer mon jardin' : 'Créer mon jardin'}</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  composeForm() { return Views.gardenForm({ compose: true }); },

  /** Affiche/masque le dessin et met à jour l'estimation selon les choix du formulaire */
  gardenFormSync(form) {
    const forme = (form.querySelector('input[name="forme"]:checked') || {}).value || 'rect';
    const box = form.querySelector('.shape-libre'); if (box) { box.hidden = forme !== 'libre'; if (forme === 'libre') Shape.Draw.render(form); }
    const lbl = { rect: ['Largeur (m)', 'Longueur (m)', 'Dimensions totales du terrain.'], rond: ['Diamètre est-ouest (m)', 'Diamètre nord-sud (m)', 'Mettez la même valeur pour un cercle parfait.'], libre: ['Largeur maximale (m)', 'Longueur maximale (m)', 'Encadrement de la zone de dessin.'] }[forme];
    const a = form.querySelector('#lbl-l'), b = form.querySelector('#lbl-h'), h = form.querySelector('#forme-help');
    if (a) a.textContent = lbl[0]; if (b) b.textContent = lbl[1]; if (h) h.textContent = lbl[2];
    const info = form.querySelector('#compose-info'); if (info) info.innerHTML = Views.composeInfo(form);
  },

  /** Estimation en direct : surface nécessaire pour les plantes cochées et surface du terrain */
  composeInfo(form) {
    const n = Math.min(20, Math.max(1, Math.round(Number(form.elements.n.value) || 5)));
    const ids = [...form.querySelectorAll('input[name="c"]:checked')].map(i => i.value);
    let s = 0, kg = 0;
    for (const id of ids) { const c = Logic.byId(id); if (!c || c.cat !== 'legume') continue; const b = Logic.besoinCulture(c, n); s += c.kg > 0 ? b.surface : 1; kg += b.kg; }
    s = Math.round(s);
    const forme = (form.querySelector('input[name="forme"]:checked') || {}).value || 'rect';
    const W = Number(form.elements.largeur.value) || 0, H = Number(form.elements.longueur.value) || 0;
    let terrain = forme === 'rond' ? Math.PI * W * H / 4 : W * H;
    if (forme === 'libre') { const a = Shape.Draw.pts(form); terrain = a.length >= 3 ? Shape.area(a) : 0; }
    terrain = Math.round(terrain);
    const need = Math.round(s * 1.5);
    let txt = ids.length ? `<strong>${ids.length}</strong> plante${ids.length > 1 ? 's' : ''} · environ <strong>${s} m²</strong> de culture (≈ ${need} m² avec les allées) pour ${n} personne${n > 1 ? 's' : ''}${kg ? `, soit ~${Math.round(kg)} kg/an` : ''}.` : 'Aucune plante cochée : un terrain vide sera créé.';
    txt += ` Terrain : <strong>${terrain} m²</strong>.`;
    if (ids.length && terrain) txt += need <= terrain ? ' <span style="color:#2e7d32">✔ Ça tient.</span>' : ` <span style="color:#c62828">⚠ Trop petit de ~${need - terrain} m² : agrandissez le terrain ou décochez des plantes.</span>`;
    return txt;
  },

  horsAlerte(g) {
    const hors = (g.planches || []).filter(b => b.hors); if (!hors.length) return '';
    return `<div class="card" style="border-color:#c62828"><strong>⚠ ${hors.length} planche${hors.length > 1 ? 's' : ''} ou carré${hors.length > 1 ? 's' : ''} sans place dans le terrain</strong> (dessinés en rouge sous le plan) : ${hors.slice(0, 6).map(b => esc(String(b.nom).split(' · ')[0])).join(', ')}${hors.length > 6 ? '…' : ''}.<br><span class="small muted">Agrandissez le terrain (✏️ Modifier), réduisez les allées, ou supprimez quelques planches.</span></div>`;
  }
});
