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
  const W = 1.2, MAXL = 8, ALLEE = 0.5;
  const r1 = x => Math.round(x * 10) / 10;
  const up05 = x => Math.max(1, Math.ceil(x * 2 - 1e-9) / 2);

  function dateFor(c, year) {
    const mode = c.pl.length ? 'plantation' : 'semis';
    const arr = mode === 'plantation' ? c.pl : (c.st.length ? c.st : c.sa);
    return { mode, date: `${year}-${String(arr[0] || 4).padStart(2, '0')}-15` };
  }
  const mkCulture = (c, year, extra) => Object.assign({ id: Store.uid(), cropId: c.id, qte: '', note: '' }, dateFor(c, year), extra || {});

  /** Construit un jardin (objet, non enregistré) pour n personnes avec les plantes ids. */
  function build(ids, n, opts) {
    opts = opts || {}; const year = opts.year || new Date().getFullYear(); n = Math.min(20, Math.max(1, Math.round(Number(n) || 5)));
    const prevYear = Layout.getYear(); Layout.setYear(year);
    const crops = [...new Set(ids)].map(Logic.byId).filter(c => c && c.cat !== 'fruit');
    const ordre = { A: 0, B: 1, C: 2, D: 3 };
    const beds = []; const compat = (b, c) => [...b.ids].every(id => Rel.relation(c.id, id) !== '-');
    const bonus = (b, c) => [...b.ids].filter(id => Rel.relation(c.id, id) === '+').length;
    const newBed = grp => { const b = { grp, items: [], len: 0, ids: new Set(), bord: [] }; beds.push(b); return b; };
    const ignorees = [];

    for (const c of crops.filter(x => x.cat === 'legume').sort((a, b) => (ordre[a.rot] - ordre[b.rot]) || (b.kg - a.kg))) {
      const area = c.kg > 0 ? Logic.besoinCulture(c, n).surface : 1;
      let need = Math.max(0.4, r1(Math.max(0.5, area) / W));
      while (need > 0.05) {
        const take = Math.min(need, MAXL);
        let bed = beds.find(b => b.grp === c.rot && b.len + take <= MAXL + 0.001 && compat(b, c)) || newBed(c.rot);
        bed.items.push({ c, lg: r1(take) }); bed.len += take; bed.ids.add(c.id); need = r1(need - take);
      }
    }
    if (!beds.length && crops.length) newBed('A');
    const pickBed = c => {
      let best = null, bs = -1;
      for (const b of beds) { if (!compat(b, c)) continue; const s = bonus(b, c) * 10 - b.len; if (s > bs) { bs = s; best = b; } }
      return best;
    };
    for (const c of crops.filter(x => x.cat === 'aromatique')) {
      const b = pickBed(c); if (!b) { ignorees.push(c); continue; }
      b.items.push({ c, lg: 0.5 }); b.len += 0.5; b.ids.add(c.id);
    }
    for (const c of crops.filter(x => x.cat === 'compagne')) {
      const b = pickBed(c); if (!b) { ignorees.push(c); continue; }
      b.bord.push(c); b.ids.add(c.id);
    }
    // Fleurs et aromates bénéfiques ajoutés automatiquement à chaque planche
    if (opts.fleurs !== false) {
      for (const b of beds) {
        const tmp = { cultures: b.items.map(it => ({ id: 'x', cropId: it.c.id, date: dateFor(it.c, year).date, mode: 'plantation' })).concat(b.bord.map(c => ({ id: 'y', cropId: c.id, date: dateFor(c, year).date, mode: 'plantation' }))), largeur: W, longueur: Math.max(1, b.len) };
        const vs = Layout.voisins(tmp, 40);
        const fl = vs.find(v => v.c.cat === 'compagne'); if (fl) { b.bord.push(fl.c); b.ids.add(fl.c.id); }
        const ar = vs.find(v => v.c.cat === 'aromatique' && !b.ids.has(v.c.id)); if (ar && b.len + 0.5 <= MAXL + 0.5) { b.items.push({ c: ar.c, lg: 0.5 }); b.len += 0.5; b.ids.add(ar.c.id); }
      }
    }
    const cnt = {};
    const planches = beds.map(b => {
      cnt[b.grp] = (cnt[b.grp] || 0) + 1;
      const cultures = b.items.map(it => mkCulture(it.c, year, { lg: it.lg })).concat(b.bord.map(c => mkCulture(c, year, { dispo: 'bordure' })));
      return { id: Store.uid(), nom: `Planche ${b.grp}${cnt[b.grp]} · ${GROUPES_NOMS[b.grp]}`, largeur: W, longueur: up05(b.len), zone: b.grp, zoneAn: year,
        note: 'Composée automatiquement : cultures compatibles, disposition conseillée, fleurs et aromates bénéfiques en bordure.', cultures };
    });
    const total = planches.reduce((s, b) => s + (b.largeur + ALLEE) * (b.longueur + ALLEE), 0);
    const side = Math.max(6, Math.ceil(Math.sqrt(total * 1.25)));
    Layout.setYear(prevYear);
    return { garden: { id: Store.uid(), nom: `Jardin composé (${n} pers.)`, largeur: side, longueur: side, allee: ALLEE, planches }, ignorees,
      nbCultures: planches.reduce((s, b) => s + b.cultures.length, 0) };
  }
  return { build };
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
    const groups = [['legume', '🥕 Légumes'], ['aromatique', '🌿 Aromates'], ['compagne', '🌼 Fleurs et plantes compagnes']];
    const sel = groups.map(([k, l]) => `<h2>${l}</h2><div class="pick-grid">${CROPS.filter(c => c.cat === k).map(c =>
      `<label class="pick"><input type="checkbox" name="c" value="${esc(c.id)}" ${BASE.includes(c.id) ? 'checked' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</label>`).join('')}</div>`).join('');
    return `<h1>🧩 Composer mon jardin</h1><p class="muted small">Choisissez ce que vous voulez cultiver : l’application calcule les surfaces pour votre famille, regroupe les plantes par groupe de rotation, évite les mauvais voisinages, choisit la disposition (rangs, tipi, palissade…), ajoute les allées et place les fleurs et aromates bénéfiques.</p>
      <form data-form="compose"><label>Nombre de personnes</label><input name="n" type="number" min="1" max="20" value="${esc(n)}">
      <label class="pick" style="margin-top:8px !important"><input type="checkbox" name="fleurs" checked> 🌼 Ajouter automatiquement les fleurs et aromates bénéfiques</label>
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
    if (!/data-act="compose"/.test(h)) h = h.replace('<h2>🏡 Autosuffisance', '<div class="btn-row"><button class="btn" data-act="compose">🧩 Composer un jardin</button></div><h2>🏡 Autosuffisance');
    return h;
  };
})();
