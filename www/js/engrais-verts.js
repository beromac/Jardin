/* Engrais verts sur les planches vides : propositions, matérialisation sur le plan, tâches du planning. */
const EV_INFO = {
  'Phacélie': { id: 'phacelie', emoji: '💜', dose: '≈ 2 g/m²', prof: 'en surface, griffer légèrement', fin: { sem: 7 }, fauche: 'Faucher à la floraison (6 à 8 semaines), laisser sécher sur place.', avant: 'Idéale avant tomates, courges, poireaux.' },
  'Moutarde blanche': { id: 'moutarde', emoji: '🌼', dose: '≈ 3 g/m²', prof: '1 cm', fin: { sem: 7 }, fauche: 'Faucher avant la floraison, au plus tard à 8 semaines, puis recouvrir de paillis.', avant: 'À éviter avant les choux et les radis (même famille).' },
  'Sarrasin': { id: 'sarrasin', emoji: '🌾', dose: '≈ 8 g/m²', prof: '2 cm', fin: { sem: 8 }, fauche: 'Faucher à la floraison avant les graines, laisser flétrir.', avant: 'Excellent avant salades et légumes-feuilles ; étouffe les adventices.' },
  'Trèfle incarnat': { id: 'trefle', emoji: '🍀', dose: '≈ 3 g/m²', prof: '1 cm, rouler ou tasser', fin: { mois: 4 }, fauche: 'Faucher en avril à la floraison, laisser sécher puis pailler : l’azote fixé profite aux cultures suivantes.', avant: 'Parfait avant courges, tomates, choux.' },
  'Seigle + vesce': { id: 'seigle-vesce', emoji: '🌱', dose: '≈ 10 g/m² de seigle + 5 g/m² de vesce', prof: '2 cm', fin: { mois: 4 }, fauche: 'Faucher en avril avant les épis, laisser sécher puis pailler ou incorporer en surface.', avant: 'Couvre le sol tout l’hiver ; laisser 3 semaines avant de planter.' },
  'Fèverole': { id: 'feverole', emoji: '🫘', dose: '≈ 15 g/m²', prof: '5 cm', fin: { mois: 4 }, fauche: 'Couper au pied à la floraison (avril-mai), laisser les racines en terre : elles libèrent l’azote.', avant: 'Excellente avant les cultures gourmandes.' }
};
ENGRAIS_VERTS.forEach(e => Object.assign(e, EV_INFO[e.nom] || {}));
const EV_FAMILLE = { phacelie: ['Hydrophyllacées'], moutarde: ['Brassicacées'], sarrasin: ['Polygonacées'], trefle: ['Fabacées'], 'seigle-vesce': ['Poacées', 'Fabacées'], feverole: ['Fabacées'] };
ENGRAIS_VERTS.forEach(e => { e.familles = EV_FAMILLE[e.id] || []; });

const EV = (() => {
  const pad = n => String(n).padStart(2, '0');
  /** Date de semis proposée pour une année, ou null si la saison est passée. */
  function semis(ev, yr) {
    const t = new Date(), m = t.getMonth() + 1;
    if (yr === t.getFullYear()) {
      if (ev.sem.includes(m)) return Logic.ymd(t);
      const nx = ev.sem.find(x => x > m); return nx ? `${yr}-${pad(nx)}-15` : null;
    }
    return `${yr}-${pad(ev.sem[0])}-15`;
  }
  /** Date de fauche / fin de couvert. */
  function fin(ev, dateStr) {
    const d = Logic.parseYmd(dateStr);
    if (ev.fin && ev.fin.mois) return new Date(d.getFullYear() + (d.getMonth() + 1 > ev.fin.mois ? 1 : 0), ev.fin.mois - 1, 15, 12);
    return Logic.addDays(d, 7 * ((ev.fin && ev.fin.sem) || 7));
  }
  const propositions = yr => ENGRAIS_VERTS.map(e => ({ e, date: semis(e, yr) })).filter(x => x.date);
  const enYear = (b, yr) => (b.engrais || []).find(x => Number(String(x.date).slice(0, 4)) === yr);
  const videAn = (b, yr) => !Layout.ofYear(b, yr).length;
  function add(b, idx, yr) {
    const e = ENGRAIS_VERTS[idx]; if (!e) return false; const d = semis(e, yr); if (!d) return false;
    b.engrais = (b.engrais || []).filter(x => Number(String(x.date).slice(0, 4)) !== yr);
    b.engrais.push({ id: e.id, nom: e.nom, emoji: e.emoji, date: d }); return true;
  }
  /** Choix automatique : légumineuse si l'hiver approche, sinon phacélie ou sarrasin. */
  function auto(b, yr) {
    const r = best(b, yr); if (!r) return false;
    return add(b, ENGRAIS_VERTS.indexOf(r.e), yr);
  }
  /** Familles des cultures de la planche une année donnée. */
  const famillesAn = (b, y) => [...new Set(Layout.ofYear(b, y).map(p => { const c = Logic.byId(p.cropId); return c && c.famille; }).filter(Boolean))];
  const GOURMANDES = ['Solanacées', 'Cucurbitacées', 'Brassicacées', 'Poacées'];
  /** Classe les engrais verts selon la rotation : cultures de l'an passé et de l'an prochain. */
  function rank(b, yr, ctx) {
    const prev = famillesAn(b, ctx ? ctx.prev : yr - 1), next = famillesAn(b, ctx ? ctx.next : yr + 1), m = new Date().getMonth() + 1;
    const pref = yr !== new Date().getFullYear() ? [3, 0] : [m >= 8 ? 3 : m >= 5 ? 2 : 0, 0, 1];
    return (ctx && ctx.all ? ENGRAIS_VERTS.map(e => ({ e, date: null })) : propositions(yr)).map(x => {
      const e = x.e, fam = e.familles || [], why = []; let sc = 0;
      const clashP = fam.filter(f => prev.includes(f)), clashN = fam.filter(f => next.includes(f));
      if (clashP.length) { sc -= 3; why.push(`même famille que la culture de l’an passé (${clashP[0]}) : risque de maladies communes`); }
      if (clashN.length) { sc -= 3; why.push(`même famille que la culture prévue après (${clashN[0]})`); }
      if (fam.includes('Fabacées')) {
        if (next.some(f => GOURMANDES.includes(f))) { sc += 3; why.push('fixe l’azote pour la culture gourmande qui suit (' + next.filter(f => GOURMANDES.includes(f))[0] + ')'); }
        if (prev.some(f => GOURMANDES.includes(f))) { sc += 1.5; why.push('reconstitue le sol après une culture gourmande'); }
      }
      if (e.id === 'phacelie') { sc += 1; why.push('neutre pour la rotation (famille isolée) : convient avant toutes les cultures'); if (next.includes('Solanacées') || next.includes('Cucurbitacées')) { sc += 1; why.push('aère le sol avant tomates et courges'); } }
      if (e.id === 'sarrasin') { sc += 0.8; why.push('famille isolée, étouffe les adventices'); if (next.includes('Astéracées') || next.includes('Apiacées')) { sc += 1; why.push('bon précédent pour salades et carottes'); } }
      if (e.id === 'moutarde' && !clashP.length && !clashN.length) { sc += 0.5; why.push('croissance rapide, assainit le sol'); }
      sc += (pref.indexOf(ENGRAIS_VERTS.indexOf(e)) >= 0 ? 0.3 : 0);
      return { e, date: x.date, score: sc, why, bad: clashP.length + clashN.length > 0 };
    }).sort((a, z) => z.score - a.score);
  }
  function best(b, yr) { const r = rank(b, yr); return r.length ? r[0] : null; }
  return { semis, fin, propositions, enYear, videAn, add, auto, rank, best, famillesAn };
})();

Schemas.engraisVert = (b, ev) => {
  const { open, T, R, E, dim } = SV;
  let s = open(320, 150, 'Planche semée en engrais vert');
  s += R(30, 30, 200, 70, '#e6ee9c', { st: '#33691e', sw: 3, r: 6 });
  for (let i = 0; i < 34; i++) s += `<path d="M${40 + (i * 37) % 180} ${90 - ((i * 13) % 6)} q-3 -${10 + (i % 4) * 3} 1 -${14 + (i % 3) * 3}" stroke="#558b2f" stroke-width="2" fill="none"/>`;
  s += T(130, 20, `${ev.emoji} ${ev.nom}`, { a: 'middle', s: 10, b: 1 });
  s += dim(30, 114, 230, 114, `${b.longueur} m`) + T(130, 138, `${ev.dose} · ${ev.prof}`, { a: 'middle', s: 9, c: '#555' });
  return s + '</svg>';
};

Object.assign(Views, {
  engraisBlock(g, b) {
    const yr = Layout.getYear(), cur = EV.enYear(b, yr), gid = esc(g.id), bid = esc(b.id);
    if (cur) {
      const e = ENGRAIS_VERTS.find(x => x.id === cur.id) || {}, f = EV.fin(e, cur.date);
      return `<div class="reco" style="background:#f1f8e9"><div class="small"><strong>🌱 Engrais vert : ${esc(cur.emoji)} ${esc(cur.nom)}</strong></div>
        <figure class="schema">${Schemas.engraisVert(b, Object.assign({}, e, { emoji: cur.emoji, nom: cur.nom }))}</figure>
        <p class="small">Semis le <b>${esc(Logic.fmtShort(Logic.parseYmd(cur.date)))}</b> (${esc(e.dose || '')}, ${esc(e.prof || '')}) · à faucher vers le <b>${esc(Logic.fmtShort(f))}</b>.</p>
        <p class="small">${esc(e.fauche || '')} ${esc(e.avant || '')}</p>
        <button class="btn small danger" data-act="ev-del" data-gid="${gid}" data-bid="${bid}">Retirer l’engrais vert</button></div>`;
    }
    if (!EV.videAn(b, yr)) return '';
    const props = EV.rank(b, yr);
    if (!props.length) return `<div class="reco"><p class="small">🌱 Planche vide en ${yr}. La saison des engrais verts est passée : paillez le sol (feuilles, paille, BRF) pour le protéger.</p></div>`;
    return `<div class="reco" style="background:#f1f8e9"><div class="small"><strong>🌱 Planche vide en ${yr} : semez un engrais vert</strong></div>
      <p class="small muted">Il couvre le sol, étouffe les herbes, nourrit la vie du sol et enrichit la planche pour la culture suivante.</p>
      <p class="small">⭐ <b>Conseillé d’après la rotation : ${props[0].e.emoji} ${esc(props[0].e.nom)}</b>${props[0].why.length ? ' : ' + esc(props[0].why.join(' ; ')) : ''}.</p>
      <div class="chips">${props.map((x, i) => `<span class="chip${i === 0 ? ' on' : ''}" data-act="ev-add" data-gid="${gid}" data-bid="${bid}" data-i="${ENGRAIS_VERTS.indexOf(x.e)}">${i === 0 ? '⭐ ' : x.bad ? '⚠️ ' : ''}${x.e.emoji} ${esc(x.e.nom)} · ${esc(Logic.fmtShort(Logic.parseYmd(x.date)))}</span>`).join('')}</div>
      ${props.some(x => x.bad) ? '<p class="small muted">⚠️ : même famille qu’une culture voisine dans la rotation, à éviter.</p>' : ''}</div>`;
  }
});

(() => {
  const oldBed = Views.bedCard;
  Views.bedCard = function (g, b, UI) {
    const h = oldBed.call(this, g, b, UI); const blk = Views.engraisBlock(g, b);
    return blk ? h.replace(/<\/div>\s*$/, blk + '</div>') : h;
  };
  const oldG = Views.garden;
  Views.garden = function (UI) {
    const h = oldG.call(this, UI); const st = Store.get(); const g = st.jardins.length && (st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0]);
    if (!g) return h; const yr = Layout.getYear();
    const vides = (g.planches || []).filter(b => EV.videAn(b, yr) && !EV.enYear(b, yr));
    const a = h.indexOf('<h2>🧱 Planches</h2>'); if (a < 0 || !vides.length || !EV.propositions(yr).length) return h;
    return h.slice(0, a) + `<div class="card"><div class="btn-row" style="align-items:center"><div class="grow"><strong>🌱 ${vides.length} planche${vides.length > 1 ? 's' : ''} vide${vides.length > 1 ? 's' : ''} en ${yr}</strong><div class="small muted">Semez des engrais verts pour les enrichir ; ils apparaissent sur le plan et dans le planning.</div></div><button class="btn primary small" data-act="ev-auto" data-gid="${esc(g.id)}">Proposer</button></div></div>` + h.slice(a);
  };
})();

/* Nombre de plants choisi : recalcul des zones et allongement de la planche si besoin */
Object.assign(Views, {
  fitBed(g, b, yr) {
    const need = Layout.needed(b, yr);
    if (need > Number(b.longueur) + 0.001) { b.longueur = Math.ceil(need * 10) / 10; Shape.place(g); return b.longueur; }
    return 0;
  },
  nbChange(el, d) {
    const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid), p = b && b.cultures.find(x => x.id === el.dataset.pid); if (!p) return 0;
    const yr = Layout.yearOf(p) || Layout.getYear(), lay = Layout.compute(b, yr), sg = lay.segs.concat(lay.bords).find(x => x.p.id === p.id); const cur = Number(p.nb) || (sg ? sg.count : 1);
    const step = sg && sg.sp.d === 'volee' ? 10 : 1; p.nb = Math.max(1, cur + d * step);
    if (sg && (sg.sp.d === 'bordure' || sg.sp.d === 'inter')) return 0;
    return Views.fitBed(g, b, yr);
  }
});

/* Engrais vert dessiné directement sur le plan de la planche (touffes, couleur, étiquette) */
(() => {
  const old = Schemas.planche;
  Schemas.planche = function (bed, opts) {
    const svg = old.call(this, bed, opts);
    const yr = (opts && opts.year) || Layout.getYear();
    const cur = !bed.mod && EV.videAn(bed, yr) ? EV.enYear(bed, yr) : null;
    if (!cur) return svg;
    const m = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="3" fill="#d7b98c"/.exec(svg);
    if (!m) return svg;
    const x0 = +m[1], y0 = +m[2], w = +m[3], h = +m[4], f = v => v.toFixed(1);
    let t = `<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" rx="3" fill="#c5e1a5" fill-opacity=".85"/><g>`;
    const nx = Math.max(4, Math.floor(w / 11)), ny = Math.max(2, Math.floor(h / 11));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const cx = x0 + (i + 0.5 + (j % 2 ? 0.5 : 0)) * w / nx, cy = y0 + (j + 0.8) * h / ny, hh = 7 + ((i * 3 + j * 5) % 4);
      if (cx > x0 + w - 2) continue;
      t += `<path d="M${f(cx - 3)} ${f(cy)} q1 -${hh * 0.8} -2 -${hh} M${f(cx)} ${f(cy)} q0 -${hh} 1 -${hh + 2} M${f(cx + 3)} ${f(cy)} q-1 -${hh * 0.8} 2 -${hh}" stroke="#33691e" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    }
    t += `</g><rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" rx="3" fill="none" stroke="#33691e" stroke-width="1.6"/>`;
    t += `<text x="${f(x0 + w / 2)}" y="${f(y0 + h / 2 + 4)}" font-size="11" text-anchor="middle" fill="#1b3a0f" stroke="#fff" stroke-width="3" paint-order="stroke" font-weight="700">${cur.emoji} Engrais vert : ${esc(cur.nom)}</text>`;
    // insère juste après le rectangle de terre
    return svg.replace(m[0], m[0]).replace(/(<rect x="[\d.]+" y="[\d.]+" width="[\d.]+" height="[\d.]+" rx="3" fill="#d7b98c"[^>]*\/>)/, '$1' + t);
  };
})();

/* Paillage d'une planche vide (saison des engrais verts passée, ou simple choix) : dessiné sur le plan */
const PAILLIS = [
  { id: 'paille', nom: 'Paille', emoji: '🌾', ep: '10 à 15 cm', note: 'Réserve d’eau, étouffe les herbes ; légère et facile à étaler. Ôter ou repousser au printemps avant de semer.' },
  { id: 'feuilles', nom: 'Feuilles mortes', emoji: '🍂', ep: '10 cm', note: 'Gratuites à l’automne ; nourrissent le sol et les vers de terre. Mouiller pour qu’elles ne s’envolent pas.' },
  { id: 'brf', nom: 'BRF (bois raméal fragmenté)', emoji: '🪵', ep: '5 à 8 cm', note: 'Copeaux de branches fraîches : humus durable. Ne pas l’enfouir ; planter en surface.' },
  { id: 'tonte', nom: 'Tonte de gazon séchée', emoji: '🌿', ep: '2 à 3 cm', note: 'Riche en azote ; la laisser faner 1 jour et l’étaler en fines couches pour éviter qu’elle fermente.' },
  { id: 'carton', nom: 'Carton + compost', emoji: '📦', ep: 'carton + 5 cm', note: 'Carton brut sans encre ni scotch, mouillé, recouvert de compost ou de paille : étouffe les herbes tenaces.' }
];
const PAIL = (() => {
  const yrOf = x => Number(String(x.date).slice(0, 4));
  const enYear = (b, yr) => (b.paillage || []).find(x => yrOf(x) === yr);
  function add(b, id, yr) {
    const p = PAILLIS.find(x => x.id === id); if (!p) return false;
    const t = new Date(), d = yr === t.getFullYear() ? Logic.ymd(t) : `${yr}-01-15`;
    b.paillage = (b.paillage || []).filter(x => yrOf(x) !== yr);
    b.paillage.push({ id: p.id, nom: p.nom, emoji: p.emoji, date: d });
    b.engrais = (b.engrais || []).filter(x => Number(String(x.date).slice(0, 4)) !== yr); return true;
  }
  function del(b, yr) { b.paillage = (b.paillage || []).filter(x => yrOf(x) !== yr); }
  return { enYear, add, del };
})();

(() => {
  const oldAdd = EV.add; EV.add = function (b, idx, yr) { const ok = oldAdd.call(EV, b, idx, yr); if (ok) PAIL.del(b, yr); return ok; };
  const oldBlock = Views.engraisBlock;
  Views.engraisBlock = function (g, b) {
    const yr = Layout.getYear(), gid = esc(g.id), bid = esc(b.id), cur = PAIL.enYear(b, yr);
    if (!EV.videAn(b, yr)) return '';
    if (cur) {
      const p = PAILLIS.find(x => x.id === cur.id) || {};
      return `<div class="reco" style="background:#fff8e1"><div class="small"><strong>🍂 Planche paillée : ${esc(cur.emoji)} ${esc(cur.nom)}</strong></div>
        <p class="small">Épaisseur : <b>${esc(p.ep || '')}</b>. ${esc(p.note || '')}</p>
        <p class="small muted">Le sol reste couvert, humide et vivant pendant la pause ; il est dessiné sur le plan de la planche.</p>
        <button class="btn small danger" data-act="pail-del" data-gid="${gid}" data-bid="${bid}">Retirer le paillage</button></div>`;
    }
    const base = oldBlock.call(this, g, b);
    if (EV.enYear(b, yr)) return base;
    return base + `<div class="reco" style="background:#fff8e1"><div class="small"><strong>🍂 Ou protégez le sol avec un paillage</strong></div>
      <p class="small muted">Utile quand la saison des engrais verts est passée : le sol nu se tasse et s’appauvrit sous la pluie et le gel.</p>
      <div class="chips">${PAILLIS.map(p => `<span class="chip" data-act="pail-add" data-gid="${gid}" data-bid="${bid}" data-id="${p.id}">${p.emoji} ${esc(p.nom)}</span>`).join('')}</div></div>`;
  };
  const oldPl = Schemas.planche;
  Schemas.planche = function (bed, opts) {
    const svg = oldPl.call(this, bed, opts);
    const yr = (opts && opts.year) || Layout.getYear();
    const cur = !bed.mod && EV.videAn(bed, yr) ? PAIL.enYear(bed, yr) : null;
    if (!cur) return svg;
    const re = /(<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="3" fill="#d7b98c"[^>]*\/>)/, m = re.exec(svg); if (!m) return svg;
    const x0 = +m[2], y0 = +m[3], w = +m[4], h = +m[5], f = v => v.toFixed(1);
    const col = { paille: ['#e8cf7c', '#b8902b'], feuilles: ['#d9a066', '#8d4e1c'], brf: ['#a1744a', '#5d3a1a'], tonte: ['#b5cc72', '#4f7a1e'], carton: ['#d7bf98', '#8a6d3b'] }[cur.id] || ['#e8cf7c', '#b8902b'];
    let t = `<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" rx="3" fill="${col[0]}" fill-opacity=".92"/>`;
    const n = Math.round(w * h / 38);
    for (let i = 0; i < n; i++) {
      const a = (i * 137.5) % 360, cx = x0 + 4 + ((i * 53) % 1000) / 1000 * (w - 8), cy = y0 + 4 + ((i * 97) % 1000) / 1000 * (h - 8), L = cur.id === 'brf' ? 3 : cur.id === 'feuilles' ? 4 : 6, r = a * Math.PI / 180;
      t += cur.id === 'feuilles'
        ? `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${L}" ry="${L / 2}" transform="rotate(${f(a)} ${f(cx)} ${f(cy)})" fill="${col[1]}" fill-opacity=".55"/>`
        : `<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(cx + Math.cos(r) * L)}" y2="${f(cy + Math.sin(r) * L)}" stroke="${col[1]}" stroke-width="${cur.id === 'brf' ? 2.2 : 1.2}" stroke-linecap="round" stroke-opacity=".8"/>`;
    }
    t += `<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" rx="3" fill="none" stroke="${col[1]}" stroke-width="1.6"/>`;
    t += `<text x="${f(x0 + w / 2)}" y="${f(y0 + h / 2 + 4)}" font-size="11" text-anchor="middle" fill="#3e2723" stroke="#fff" stroke-width="3" paint-order="stroke" font-weight="700">${cur.emoji} Paillage : ${esc(cur.nom)}</text>`;
    return svg.replace(re, '$1' + t);
  };
  const oldItems = Planning.items;
  Planning.items = function (g, state) {
    const out = oldItems.call(this, g, state), faits = (state || Store.get()).faits || {};
    const d0 = g.debut ? new Date(g.debut.year, g.debut.month - 1, 1, 12) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    const to = new Date(d0.getFullYear() + 1, d0.getMonth(), 0, 12);
    for (const b of g.planches || []) for (const p of b.paillage || []) {
      const info = PAILLIS.find(x => x.id === p.id) || {}, d = Logic.parseYmd(p.date), key = `pail|${b.id}|${p.date}`;
      if (d < d0 || d > to) continue;
      out.push({ date: d, kind: 'engrais', key, title: `🍂 Pailler la planche : ${p.nom}`, detail: `${b.nom} · épaisseur ${info.ep || ''}. ${info.note || ''}`, fait: !!faits[key] });
    }
    return out.sort((x, y) => x.date - y.date);
  };
})();
