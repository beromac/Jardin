/* Étiquettes imprimables : conserves et confitures, produits du jardin et de soin, plantes du jardin.
   Les dates limites sont calculées automatiquement à partir de la méthode ; ce sont des repères prudents, pas des garanties. */
const Etq = (() => {
  const CONSERVES = [
    { id: 'confiture', n: '🍓 Confiture (≥ 60 % de sucre, cuite)', mois: 12, ap: 'Après ouverture : 1 mois au frais.' },
    { id: 'gelee', n: '🍇 Gelée', mois: 12, ap: 'Après ouverture : 1 mois au frais.' },
    { id: 'compote', n: '🍎 Compote pasteurisée', mois: 12, ap: 'Après ouverture : 3 à 4 jours au frais.' },
    { id: 'pasteur', n: '🍅 Fruits ou tomates pasteurisés (bain-marie)', mois: 12, ap: 'Après ouverture : 3 jours au frais.' },
    { id: 'steril', n: '🫘 Légumes stérilisés (autoclave ou 3 h à 100 °C)', mois: 12, ap: 'Après ouverture : 3 jours au frais. Bocal bombé ou douteux : jeter sans goûter.' },
    { id: 'coulis', n: '🍅 Coulis, sauce tomate', mois: 12, ap: 'Après ouverture : 3 jours au frais.' },
    { id: 'vinaigre', n: '🥒 Au vinaigre (cornichons, oignons…)', mois: 12, ap: 'Après ouverture : plusieurs semaines au frais, légumes couverts de vinaigre.' },
    { id: 'lacto', n: '🥬 Lacto-fermentation (choucroute…)', mois: 6, ap: 'Garder au frais (cave ou frigo), légumes sous la saumure.' },
    { id: 'sirop', n: '🧃 Sirop ou jus pasteurisé', mois: 12, ap: 'Après ouverture : 2 à 3 semaines au frais.' },
    { id: 'sechage', n: '☀️ Séché (fruits, légumes, herbes)', mois: 12, ap: 'Bocal hermétique, au sec et à l’abri de la lumière.' },
    { id: 'congel', n: '❄️ Congelé (légumes blanchis, fruits)', mois: 10, ap: 'Ne jamais recongeler un produit décongelé.' },
    { id: 'huile', n: '🫒 Dans l’huile (séché ou acidifié)', mois: 3, ap: 'Au réfrigérateur uniquement.' },
    { id: 'cave', n: '🏚️ Stockage cave / silo', mois: 4, ap: 'Vérifier régulièrement, retirer les fruits ou légumes abîmés.' }
  ];
  const PRODUITS = [
    { id: 'purin', n: '🌿 Purin fermenté (ortie, consoude…)', cat: 'Jardin', mois: 6, ap: 'Dilué avant emploi. Bidon fermé, à l’ombre. Usage jardin : ne pas consommer.' , mode: 'Arrosage au pied, le soir. En pulvérisation sur le feuillage, diluer davantage (5 %), hors soleil et hors floraison.', dil: 10 },
    { id: 'pulve', n: '💦 Décoction ou infusion à pulvériser', cat: 'Jardin', jours: 2, ap: 'À utiliser vite, à pulvériser le soir. Usage jardin : ne pas consommer.' , mode: 'Pulvériser sur le feuillage (dessous des feuilles aussi), le soir, hors soleil et hors floraison. Renouveler après la pluie.', dil: 20 },
    { id: 'savon', n: '🧼 Mélange savon noir / huile', cat: 'Jardin', mois: 6, ap: 'Bien agiter avant emploi. Usage jardin : ne pas consommer.' , mode: 'Pulvériser le soir sur les parties atteintes, en évitant le plein soleil. Rincer les légumes avant de les consommer.', dil: 2 },
    { id: 'engrais', n: '🌾 Engrais liquide maison', cat: 'Jardin', mois: 6, ap: 'Dilué avant emploi. Usage jardin : ne pas consommer.' , mode: 'Arroser au pied, tous les 15 jours pendant la croissance, sur sol humide.', dil: 10 },
    { id: 'tisane', n: '🍵 Tisane séchée (mélange de plantes)', cat: 'Soin', mois: 12, ap: 'Bocal fermé, à l’abri de la lumière et de l’humidité.' , mode: '1 cuillère à soupe de plantes séchées pour 25 cl d’eau frémissante, infuser 10 minutes, filtrer. 2 à 3 tasses par jour (voir la fiche de la plante).', dil: 0 },
    { id: 'infus', n: '🫖 Infusion ou décoction à boire', cat: 'Soin', jours: 1, ap: 'Au réfrigérateur, à boire dans la journée.' , mode: 'Verser l’eau chaude sur les plantes, couvrir, infuser 10 à 15 minutes (décoction : 10 minutes d’ébullition pour racines et écorces), filtrer, boire tiède dans la journée.', dil: 0 },
    { id: 'macerat', n: '🫒 Macérat huileux', cat: 'Soin', mois: 12, ap: 'À l’abri de la lumière. Usage externe sauf indication contraire.' , mode: 'Usage externe : masser en fine couche, 1 à 3 fois par jour. Ne pas avaler.', dil: 0 },
    { id: 'onguent', n: '🧴 Baume, onguent', cat: 'Soin', mois: 12, ap: 'Usage externe. Tenir hors de portée des enfants.' , mode: 'Usage externe : appliquer en fine couche sur peau saine, 1 à 3 fois par jour.', dil: 0 },
    { id: 'teinture', n: '🍶 Teinture (alcool)', cat: 'Soin', mois: 24, ap: 'Tenir hors de portée des enfants. Respecter les doses.' , mode: 'Quelques gouttes dans un verre d’eau selon la plante (voir la fiche), cure courte. Avis d’un professionnel en cas de doute ou de traitement en cours.', dil: 0 },
    { id: 'sirop-soin', n: '🍯 Sirop de plantes', cat: 'Soin', mois: 3, ap: 'Au frais après ouverture. Jeter si fermentation ou moisissure.' , mode: '1 cuillère à café à 1 cuillère à soupe, 2 à 3 fois par jour selon l’âge. Pas de miel avant 1 an.', dil: 0 },
    { id: 'vinaigre-soin', n: '🍾 Vinaigre de plantes', cat: 'Soin', mois: 12, ap: 'À l’abri de la lumière.', mode: 'Diluer 1 cuillère à soupe dans un verre d’eau pour boire ; en usage externe, diluer de moitié.', dil: 0 }
  ];
  const BY = {}; CONSERVES.concat(PRODUITS).forEach(m => { BY[m.id] = m; });

  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null; };
  const fr = s => { const d = parse(s); return d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : ''; };
  /** Ajoute des mois en gardant le jour (30 janvier + 1 mois → 28 février). */
  function addMonths(d, k) { const r = new Date(d.getFullYear(), d.getMonth() + k, 1); const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(); r.setDate(Math.min(d.getDate(), last)); return r; }
  /** Date limite calculée automatiquement pour une méthode et une date de fabrication (aaaa-mm-jj). */
  function dlc(methodeId, date) {
    const m = BY[methodeId], d = parse(date); if (!m || !d) return '';
    if (m.jours) { const r = new Date(d); r.setDate(r.getDate() + m.jours); return ymd(r); }
    return ymd(addMonths(d, m.mois));
  }
  const duree = m => m.jours ? `${m.jours} jour${m.jours > 1 ? 's' : ''}` : `${m.mois} mois`;

  const SIZES = { petite: { l: 'Petites (≈ 6 par ligne de 3)', w: 60, h: 36, f: 9 }, moyenne: { l: 'Moyennes', w: 90, h: 50, f: 11 }, grande: { l: 'Grandes', w: 190, h: 70, f: 14 } };

  /** Contenu texte d'une étiquette (utile aussi pour les tests). */
  function contenu(e) {
    if (e.type === 'plante') return { titre: `${e.emoji || '🌱'} ${e.titre}`, lieu: e.lieu || '', lignes: [e.lieu ? 'Emplacement : ' + e.lieu : '', e.variete ? 'Variété : ' + e.variete : '', e.date ? (e.mode === 'plantation' ? 'Planté le ' : 'Semé le ') + fr(e.date) : '', e.recolte ? 'Récolte vers ' + fr(e.recolte) : '', e.note || ''].filter(Boolean), dlc: '' };
    const m = BY[e.methode]; const lim = dlc(e.methode, e.date);
    const l = [];
    if (e.compo) l.push((e.type === 'conserve' ? 'Ingrédients : ' : 'Composition : ') + String(e.compo).replace(/\s*\n+\s*/g, ' · '));
    if (e.qte) l.push('Quantité : ' + e.qte);
    if (m) l.push((e.type === 'conserve' ? 'Méthode : ' : 'Type : ') + m.n.replace(/^\S+\s/, ''));
    if (e.dilution) { const d = Number(e.dilution); l.push(`Dilution : ${d} % (${Math.round(d * 10)} mL de produit + ${Math.round((100 - d) * 10)} mL d’eau pour 1 L)`); }
    if (e.usage) l.push('Utilisation : ' + e.usage);
    l.push((e.type === 'conserve' ? 'Mis en bocal le ' : 'Fabriqué le ') + fr(e.date));
    return { titre: e.titre, lignes: l, dlc: lim, ap: m ? m.ap : '', cat: m && m.cat || '' };
  }
  function etiquetteHtml(e) {
    const c = contenu(e), t = e.type;
    return `<div class="etq etq-${t}${c.cat ? ' etq-' + c.cat : ''}"><div class="etq-t">${esc(c.titre)}</div>${c.lieu ? `<div class="etq-lieu">📍 ${esc(c.lieu)}</div>` : ''}${c.lignes.filter(x => !/^Emplacement : /.test(x)).map(x => `<div class="etq-l">${esc(x)}</div>`).join('')}${c.dlc ? `<div class="etq-d">${t === 'conserve' ? 'À consommer avant le' : 'À utiliser avant le'} <b>${fr(c.dlc)}</b></div>` : ''}${c.ap ? `<div class="etq-a">${esc(c.ap)}</div>` : ''}</div>`;
  }
  function pages(list, size) {
    const s = SIZES[size] || SIZES.moyenne; const all = [];
    list.forEach(e => { for (let i = 0; i < Math.max(1, Math.min(60, Number(e.copies) || 1)); i++) all.push(etiquetteHtml(e)); });
    if (!all.length) return '<p class="muted">Aucune étiquette à imprimer.</p>';
    return `<div class="sheet-page"><div class="etq-grid" style="--ew:${s.w}mm;--eh:${s.h}mm;--ef:${s.f}px">${all.join('')}</div><p class="small muted no-print">Découpez le long des pointillés. Les dates limites sont indicatives : en cas de doute, jetez.</p></div>`;
  }
  return { CONSERVES, PRODUITS, BY, SIZES, dlc, addMonths, fr, ymd, contenu, etiquetteHtml, pages, duree };
})();

Views.etiquettes = function (UI) {
  const st = Store.get(); st.etiquettes = st.etiquettes || [];
  const sub = UI.etqSub || 'conserves', today = Views.defaultDate();
  const chips = [['conserves', '🫙 Conserves'], ['produits', '🧴 Produits'], ['plantes', '🌱 Plantes']].map(([v, l]) => `<span class="chip ${sub === v ? 'active' : ''}" data-act="etq-sub" data-v="${v}">${l}</span>`).join('');
  let form = '';
  if (sub === 'conserves' || sub === 'produits') {
    const list = sub === 'conserves' ? Etq.CONSERVES : Etq.PRODUITS, cv = sub === 'conserves';
    form = `<form data-form="etq"><input type="hidden" name="type" value="${cv ? 'conserve' : 'produit'}">
      <label>${cv ? 'Nom de la conserve' : 'Titre du produit'}</label><input name="titre" required maxlength="50" placeholder="${cv ? 'Confiture de fraises' : 'Purin d’ortie'}">
      <label>${cv ? 'Ingrédients et quantités (ce qu’il y a dedans)' : 'Composition et quantités'}</label><textarea name="compo" rows="3" maxlength="300" placeholder="${cv ? 'Fraises 1 kg&#10;Sucre 700 g&#10;Jus d’un citron' : 'Orties fraîches 1 kg&#10;Eau de pluie 10 L'}"></textarea>
      <label>${cv ? 'Contenance du bocal' : 'Quantité préparée'}</label><input name="qte" maxlength="40" placeholder="${cv ? '350 g (bocal de 25 cl)' : '10 L'}">
      <label>${cv ? 'Mode de conservation' : 'Type de produit'}</label><select name="methode" id="etq-methode" data-act="etq-methode">${list.map(m => `<option value="${m.id}">${esc(m.n)} — ${Etq.duree(m)}</option>`).join('')}</select>
      ${cv ? '' : `<label>Dilution (%) — laisser vide si non dilué</label><input name="dilution" id="etq-dil" type="number" min="0.5" max="100" step="0.5" value="${Etq.PRODUITS[0].dil || ''}">
      <label>Méthode d’utilisation (modifiable)</label><textarea name="usage" id="etq-usage" rows="3" maxlength="260">${esc(Etq.PRODUITS[0].mode)}</textarea>`}
      <label>Date de fabrication</label><input name="date" type="date" value="${today}" required>
      <label>Nombre d’étiquettes</label><input name="copies" type="number" min="1" max="60" value="1">
      <p class="small muted">La date limite est calculée automatiquement selon le mode choisi (durées prudentes).</p>
      <div class="btn-row"><button class="btn primary" type="submit">➕ Ajouter</button></div></form>`;
  } else {
    const ids = new Set(); (st.jardins || []).forEach(g => (g.planches || []).forEach(b => (b.cultures || []).forEach(p => ids.add(p.cropId))));
    form = `<div class="btn-row"><button class="btn" data-act="etq-all-plants">🌿 Ajouter toutes les plantes de mon jardin (${ids.size})</button></div>
      <p class="small muted">Ou une plante précise :</p><form data-form="etq"><input type="hidden" name="type" value="plante">
      <label>Plante</label><select name="crop">${CROPS.concat(FRUITS).map(c => `<option value="${esc(c.id)}">${c.emoji} ${esc(c.nom)}</option>`).join('')}</select>
      <label>Emplacement (facultatif)</label><select name="lieu"><option value="">—</option>${(st.jardins || []).flatMap(g => (g.planches || []).map(b => `<option>${esc(b.nom)}</option>`)).join('')}</select>
      <label>Variété (facultatif)</label><input name="variete" maxlength="40">
      <label>Date de semis ou plantation</label><input name="date" type="date" value="${today}">
      <label>Nombre d’étiquettes</label><input name="copies" type="number" min="1" max="60" value="1">
      <div class="btn-row"><button class="btn primary" type="submit">➕ Ajouter</button></div></form>`;
  }
  const q = st.etiquettes;
  const queue = q.length ? `<h2>À imprimer (${q.reduce((s, e) => s + (Number(e.copies) || 1), 0)} étiquettes)</h2><ul class="list">${q.map(e => { const c = Etq.contenu(e); return `<li class="item"><div class="grow"><div class="title">${esc(c.titre)}</div>${c.dlc ? `<div class="small muted">avant le ${Etq.fr(c.dlc)}</div>` : ''}</div><label class="small" style="display:flex;align-items:center;gap:4px;margin:0">Nb <input class="etq-n" type="number" min="1" max="60" value="${Number(e.copies) || 1}" data-act="etq-copies" data-id="${esc(e.id)}" style="width:62px"></label><button class="btn" data-act="etq-del" data-id="${esc(e.id)}" aria-label="Supprimer">🗑️</button></li>`; }).join('')}</ul>
    <label>Taille des étiquettes</label><select data-act="etq-size">${Object.entries(Etq.SIZES).map(([k, s]) => `<option value="${k}" ${(UI.etqSize || 'moyenne') === k ? 'selected' : ''}>${esc(s.l)} (${s.w} × ${s.h} mm)</option>`).join('')}</select>
    <div class="btn-row"><button class="btn primary" data-act="etq-print">🖨️ Imprimer les étiquettes</button><button class="btn danger" data-act="etq-clear">Vider la liste</button></div>` : '<p class="muted small">Ajoutez des étiquettes : elles s’affichent ici avant impression sur une feuille A4 à découper.</p>';
  return `<h2>🏷️ Étiquettes</h2><div class="chips">${chips}</div>${form}${queue}`;
};
