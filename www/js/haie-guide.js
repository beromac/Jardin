/* Haies fruitières : schéma réel (espèces choisies, distances entre plants, fleurs bénéfiques au pied), guide de culture
   et de taille, et rappels (taille, récolte, paillage, semis des fleurs) pour les haies, vergers et palissages. */
(() => {
  const ESPH = { framboisier: 0.5, cassissier: 1.2, groseillier: 1.0, myrtillier: 1.0, noisetier: 3, pommier: 1.5, poirier: 1.5, prunier: 2, vigne: 1.2, cerisier: 3, figuier: 3, kiwi: 3, pecher: 3, abricotier: 3 };
  const FLEURS_BENEF = ['souci', 'capucine', 'bourrache', 'consoude', 'lavande', 'oeillet-inde', 'achillee', 'alysse', 'cosmos'];
  const FLEURS_DEF = ['souci', 'capucine', 'lavande'];
  const nm = c => c.nom.split(' (')[0];
  const vr = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const fleurList = () => FLEURS_BENEF.map(id => Logic.byId(id)).filter(Boolean);
  Hydro.FLEURS_BENEF = fleurList; Hydro.FLEURS_DEF = FLEURS_DEF;
  const espOf = id => ESPH[id] || ((Logic.byId(id) || {}).d) || 1.5;
  const espFleur = id => { const sp = (typeof IMPL !== 'undefined' && IMPL[id]) || null; return sp && sp.p ? sp.p / 100 : 0.3; };
  const FLEUR_TXT = { souci: 'attire les syrphes et les coccinelles (contre les pucerons)', capucine: 'piège à pucerons : ils s’installent sur elle plutôt que sur la haie', bourrache: 'attire les abeilles, fleurit longtemps', consoude: 'engrais vert : faucher 3 à 4 fois par an et pailler au pied', lavande: 'attire les pollinisateurs, éloigne certains ravageurs', 'oeillet-inde': 'éloigne les nématodes, attire les syrphes', achillee: 'attire les auxiliaires, améliore le sol', alysse: 'couvre le sol, attire les syrphes', cosmos: 'attire les pollinisateurs jusqu’aux gelées' };

  /** Suite d'espèces le long de la haie (alternées), d'après les plants enregistrés. */
  Hydro.haieSeq = function (m) {
    const left = (m.plants || []).map(p => ({ id: p.cropId, n: p.n })).filter(p => p.n > 0), seq = [];
    while (left.some(p => p.n > 0)) for (const p of left) if (p.n > 0) { seq.push(p.id); p.n--; }
    return seq;
  };

  /** Vue de dessus de la haie : plants à leur vraie distance, fleurs bénéfiques, cotes. */
  Schemas.haieReelle = function (m) {
    m = m || { nom: 'Haie (exemple)', longueur: 7, largeur: 1, plants: [{ cropId: 'framboisier', n: 6 }, { cropId: 'cassissier', n: 3 }], fleurs: ['souci', 'lavande'] };
    const seq = Hydro.haieSeq(m), L = Math.max(1, Number(m.longueur) || 10);
    if (!seq.length) return '<p class="muted small">Aucun plant dans cette haie : ajoutez des espèces avec ✏️ pour voir le schéma.</p>';
    const W = 340, x0 = 36, x1 = 326, Ls = Math.min(L, 7), k = (x1 - x0) / Ls, yR = 62;
    let s = `<svg viewBox="0 0 ${W} 178" class="plan" role="img" aria-label="Haie vue de dessus : ${esc(seq.map(id => (Logic.byId(id) || {}).nom).filter(Boolean).slice(0, 4).join(', '))}"><rect x="0" y="0" width="${W}" height="178" rx="6" fill="#e8f5e9"/>`;
    s += `<rect x="${x0}" y="${yR - 22}" width="${x1 - x0}" height="44" fill="#d7b98c" fill-opacity=".45"/><line x1="${x0}" y1="${yR}" x2="${x1}" y2="${yR}" stroke="#6d4c41" stroke-dasharray="4 3"/>`;
    /* plants */
    let pos = 0; const drawn = [];
    for (let i = 0; i < seq.length; i++) {
      const id = seq[i], e = espOf(id), c = Logic.byId(id); if (!c) continue;
      const cx = pos + e / 2; if (cx > Ls + 0.01) break;
      const w = Math.max(0.3, Math.min(e, c.l || e)), r = Math.max(7, Math.min(20, w * k / 2));
      s += `<circle cx="${(x0 + cx * k).toFixed(1)}" cy="${yR}" r="${r.toFixed(1)}" fill="#81c784" fill-opacity=".75" stroke="#2e7d32" stroke-width="1.2"/><text x="${(x0 + cx * k).toFixed(1)}" y="${yR + 4}" font-size="${Math.max(9, Math.min(16, r * 1.1)).toFixed(0)}" text-anchor="middle">${c.emoji}</text>`;
      drawn.push({ id, cx });
      pos += e;
    }
    /* cotes entre plants (distance entre centres) */
    for (let i = 0; i + 1 < drawn.length; i++) {
      const a = drawn[i], b = drawn[i + 1], d = (b.cx - a.cx), xa = x0 + a.cx * k, xb = x0 + b.cx * k;
      if ((xb - xa) < 24) continue;
      s += `<line x1="${xa.toFixed(1)}" y1="${yR + 27}" x2="${xb.toFixed(1)}" y2="${yR + 27}" stroke="#c62828" stroke-width="1"/><text x="${((xa + xb) / 2).toFixed(1)}" y="${yR + 38}" font-size="8.5" text-anchor="middle" fill="#c62828">${vr(d)} m</text>`;
    }
    /* fleurs bénéfiques : ligne à 40 cm de la haie, côté soleil */
    const fl = (m.fleurs || []).map(id => Logic.byId(id)).filter(Boolean);
    if (fl.length) {
      const yF = yR - 34; let fx = 0.15, j = 0;
      while (fx < Ls) { const c = fl[j % fl.length], e = espFleur(c.id); s += `<circle cx="${(x0 + fx * k).toFixed(1)}" cy="${yF}" r="${Math.max(3.5, Math.min(7, e * k * 0.32)).toFixed(1)}" fill="${['#ffb74d', '#f06292', '#ba68c8', '#ffd54f', '#4dd0e1'][j % fl.length % 5]}" stroke="#555" stroke-width=".6"/>`; fx += e; j++; }
      s += `<line x1="${x0 - 6}" y1="${yF}" x2="${x0 - 6}" y2="${yR}" stroke="#1565c0"/><text x="${x0 - 9}" y="${((yF + yR) / 2 + 3).toFixed(0)}" font-size="8.5" fill="#1565c0" text-anchor="end">40 cm</text>`;
    }
    s += `<text x="${x0}" y="14" font-size="9.5" fill="#333" font-weight="700">${esc(m.nom)} : ${vr(L)} m${L > Ls ? ` (vue de ${vr(Ls)} m)` : ''}</text>`;
    s += `<text x="${x0}" y="${yR + 56}" font-size="8.5" fill="#555">Largeur de la haie : ${vr(m.largeur || 1)} m · rang de plantation en pointillés</text>`;
    const esp = [...new Set(seq)].map(id => { const c = Logic.byId(id); return c ? `${c.emoji} ${nm(c)} tous les ${vr(espOf(id))} m` : ''; }).filter(Boolean);
    esp.slice(0, 4).forEach((t, i) => { s += `<text x="${x0}" y="${yR + 70 + i * 11}" font-size="8.5" fill="#333">${esc(t)}</text>`; });
    if (fl.length) s += `<text x="${W - 8}" y="${yR + 70}" font-size="8.5" fill="#6a1b9a" text-anchor="end">🌸 ${esc(fl.map(nm).join(', ').slice(0, 36))}</text><text x="${W - 8}" y="${yR + 81}" font-size="8" fill="#6a1b9a" text-anchor="end">au pied, côté soleil</text>`;
    return s + '</svg>';
  };

  /** Guide de culture et de taille d'une haie. */
  Views.haieGuide = function (m) {
    const ids = [...new Set((m.plants || []).map(p => p.cropId))], fr = ids.map(id => FRUITS.find(f => f.id === id)).filter(Boolean);
    const mois = a => (a || []).map(x => MOIS_NOMS[x - 1].slice(0, 4)).join(', ') || '—';
    let h = '<details><summary>📖 Guide de culture et de taille de cette haie</summary>';
    h += `<p class="small"><b>Plantation</b> : novembre à mars, hors gel. Ouvrez un trou de 40 cm, praliner les racines (terre + eau + un peu de compost), ne pas enterrer le point de greffe, arroser copieusement, pailler de 10 cm. Respectez les distances du schéma : trop serrés, les plants se font de l’ombre et attrapent des maladies.</p>`;
    h += `<p class="small"><b>Années 1 à 3 (formation)</b> : raccourcir de moitié les tiges à la plantation, puis conserver 3 à 5 charpentières bien réparties. Ne laissez fructifier que modérément la 1re année.</p><p class="small"><b>Chaque année</b> : compost mûr en novembre, paillage en mars et en octobre, arrosage en cas de sécheresse (surtout les 2 premiers étés), taille à la bonne période (ci-dessous), contrôle des pucerons au printemps.</p>`;
    if (fr.length) h += '<p class="small"><b>Espèce par espèce</b></p>' + fr.map(f => `<div class="card"><b>${f.emoji} ${esc(f.nom)}</b> · plants tous les ${vr(espOf(f.id))} m (${esc(f.dist)})
      <ul class="tip-list small"><li>Plantation : ${mois(f.pl)} · Taille : <b>${mois(f.ta)}</b> · Récolte : ${mois(f.re)}</li><li>✂️ ${esc(f.taille)}</li><li>${esc(f.poll || '')}</li><li>💡 ${esc(f.conseil)}</li></ul><button class="btn small" data-act="fiche" data-id="${esc(f.id)}">Voir la fiche complète</button></div>`).join('');
    const fl = (m.fleurs || []).map(id => Logic.byId(id)).filter(Boolean);
    h += `<p class="small"><b>🌸 Fleurs bénéfiques au pied</b> : plantées à 40 cm du rang, côté soleil. ${fl.length ? '' : 'Aucune choisie : ajoutez-en avec ✏️ (souci, capucine, lavande…).'}</p>`;
    if (fl.length) h += '<ul class="tip-list small">' + fl.map(c => `<li>${c.emoji} <b>${esc(nm(c))}</b> : ${esc(FLEUR_TXT[c.id] || 'attire les auxiliaires')} · un plant tous les ${Math.round(espFleur(c.id) * 100)} cm · semis ${mois((c.sa || []).length ? c.sa : c.st)}</li>`).join('') + '</ul>';
    return h + '</details>';
  };

  /* Carte du module : schéma réel + guide pour les haies */
  const oldCard = Views.moduleCard;
  Views.moduleCard = function (g, m) {
    const h = oldCard.call(this, g, m); if (m.mod !== 'haie') return h;
    const fig = `<figure class="schema">${Schemas.haieReelle(m)}<figcaption>Vue de dessus : plants à leur distance réelle, fleurs bénéfiques au pied.</figcaption></figure>`;
    const i = h.indexOf('<figure class="schema">'), j = h.indexOf('</figure>', i);
    if (i < 0 || j < 0) return h;
    const k = h.indexOf('<details>', j);
    return h.slice(0, i) + fig + h.slice(j + 9, k < 0 ? undefined : k) + Views.haieGuide(m) + (k < 0 ? '' : h.slice(k));
  };

  /* Formulaire de la haie : fleurs bénéfiques */
  const fleursBlock = (sel, nom) => `<label>🌸 Fleurs bénéfiques au pied de la haie</label><div class="pick-grid">${fleurList().map(c => `<label class="pick"><input type="checkbox" name="${nom}" value="${esc(c.id)}" ${sel.includes(c.id) ? 'checked' : ''}> ${c.emoji} ${esc(nm(c))}</label>`).join('')}</div><p class="small muted">Plantées à 40 cm du rang : elles attirent les auxiliaires qui mangent les pucerons.</p>`;
  Hydro.fleursBlock = fleursBlock;
  const oldForm = Views.moduleForm;
  Views.moduleForm = function (gid, mid) {
    const h = oldForm.call(this, gid, mid); const g = Store.get().jardins.find(x => x.id === gid), m = g && (g.modules || []).find(x => x.id === mid);
    if (!m || m.mod !== 'haie') return h;
    return h.replace('<label>Note</label>', fleursBlock(m.fleurs || [], 'fleur') + '<label>Note</label>');
  };
  const oldHF = Views.hedgeForm;
  Views.hedgeForm = function (gid) {
    const h = oldHF.call(this, gid);
    return h.replace('<div class="btn-row"><button class="btn primary" type="submit">Placer les haies</button>', fleursBlock(FLEURS_DEF, 'fleur') + '<div class="btn-row"><button class="btn primary" type="submit">Placer les haies</button>');
  };

  /* Rappels : taille, récolte, paillage, semis des fleurs — haies, vergers et palissages */
  const oldT = Logic.tachesJardin;
  Logic.tachesJardin = function (state, from, to, includeDone) {
    const res = oldT.call(this, state, from, to, includeDone);
    const faits = state.faits || {};
    for (const g of state.jardins || []) for (const m of g.modules || []) {
      if (!['haie', 'verger', 'treille'].includes(m.mod)) continue;
      const ids = [...new Set((m.plants || []).filter(p => p.n > 0).map(p => p.cropId))];
      const add = (date, key, title, detail) => { if (date < from || date > to) return; const k = `mod|${m.id}|${key}`, fait = !!faits[k]; if (includeDone || !fait) res.push({ date, kind: 'verger', key: k, title, detail, jardin: g.nom, planche: m.nom, fait }); };
      for (let d = new Date(from.getFullYear(), from.getMonth(), 1, 12); d <= to; d = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12)) {
        const mo = d.getMonth() + 1, y = d.getFullYear();
        for (const id of ids) { const f = FRUITS.find(x => x.id === id); if (!f) continue;
          for (const day of [1, 15]) { const dt = new Date(y, mo - 1, day, 12), tag = `${y}-${mo}-${day}`;
            if ((f.ta || []).includes(mo)) add(dt, `${id}|ta${tag}`, `✂️ Tailler : ${f.emoji} ${f.nom}`, `${m.nom} · ${f.taille}`);
            if ((f.re || []).includes(mo) && day === 15) add(dt, `${id}|re${tag}`, `${f.emoji} Récolter : ${f.nom}`, `${m.nom} · cueillir à maturité, ramasser les fruits tombés.`); } }
        if (m.mod === 'haie' && ids.length) {
          if (mo === 3 || mo === 10) add(new Date(y, mo - 1, 5, 12), `paillage${y}-${mo}`, '🍂 Pailler la haie', `${m.nom} · 5 à 10 cm de paille ou de BRF au pied, à 5 cm des tiges.`);
          if (mo === 11) add(new Date(y, 10, 10, 12), `compost${y}`, '🪱 Compost au pied de la haie', `${m.nom} · 2 à 3 L de compost mûr par mètre, puis pailler. C’est aussi le bon moment pour planter ou compléter.`);
          if (mo === 5) add(new Date(y, 4, 10, 12), `puce${y}`, '🐞 Contrôler les pucerons', `${m.nom} · regarder les jeunes pousses ; laisser agir coccinelles et syrphes attirés par les fleurs, sinon savon noir dilué à 5 %.`);
          for (const fid of m.fleurs || []) { const c = Logic.byId(fid); if (!c) continue; const sm = (c.sa || []).length ? c.sa : (c.st || []); if (sm.includes(mo)) add(new Date(y, mo - 1, 3, 12), `fl|${fid}|${y}-${mo}`, `🌸 Semer : ${c.emoji} ${nm(c)}`, `${m.nom} · fleur bénéfique au pied de la haie, à 40 cm du rang, un plant tous les ${Math.round(espFleur(fid) * 100)} cm.`); }
        }
      }
    }
    res.sort((a, b) => a.date - b.date); return res;
  };
})();
