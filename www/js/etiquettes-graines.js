/* Étiquettes de graines imprimables : calendrier annuel (semis sous abri, semis en place, plantation, récolte) et infos clés
   (profondeur, espacement, germination, exposition, eau, voisins, conservation de la graine). */
(() => {
  const LET = 'JFMAMJJASOND';
  const SIZES = { carte: { l: 'Carte (95 × 68 mm)', w: 95, h: 68, f: 8.8 }, grande: { l: 'Grande (190 × 100 mm)', w: 190, h: 100, f: 11 } };
  const nm = c => String(c.nom || '').split(' (')[0];
  const has = (a, m) => (a || []).includes(m);
  const mois = a => (a || []).length ? a.map(m => MOIS_NOMS[m - 1].slice(0, 3)).join(' ') : '—';
  /** Cherche dans GRAINES la durée de vie et le mode de reproduction de la graine d'une plante. */
  const seedInfo = id => { let r = null; const walk = o => { if (r || !o || typeof o !== 'object') return; if (!Array.isArray(o) && o.id === id && o.vie) { r = o; return; } (Array.isArray(o) ? o : Object.values(o)).forEach(walk); }; walk(GRAINES); return r; };
  const germ = id => (GRAINES.germination.table || []).find(r => r.id === id) || null;
  const ROWS = [['sa', '#ffb300', 'Semis sous abri'], ['st', '#43a047', 'Semis en place'], ['pl', '#1e88e5', 'Plantation'], ['re', '#e53935', 'Récolte']];

  function strip(c, f) {
    let h = `<div class="eg-cal"><div class="eg-rowl"></div>${LET.split('').map((l, i) => `<div class="eg-m">${l}</div>`).join('')}`;
    for (const [k, col, lab] of ROWS) {
      const arr = c[k] || []; if (!arr.length && (k === 'sa' || k === 'pl')) { }
      h += `<div class="eg-rowl" style="color:${col}">${k === 'sa' ? 'Abri' : k === 'st' ? 'Place' : k === 'pl' ? 'Plant.' : 'Récolte'}</div>` + LET.split('').map((_, i) => `<div class="eg-c" style="${has(arr, i + 1) ? `background:${col}` : 'background:#eee'}"></div>`).join('');
    }
    return h + '</div>';
  }
  const fruitCal = f => ({ sa: [], st: [], pl: f.pl || [], re: f.re || [] });

  /* Modèles d'étiquettes courants (valeurs usuelles : vérifiez sur la notice de votre marque, tout est modifiable). */
  const PRESETS = {
    libre: { n: 'Personnalisé', mode: 'a4', w: 95, h: 68, cols: 2, rows: 4, mt: 10, ml: 10, gx: 4, gy: 4 },
    'a4-2x4': { n: 'A4 · grille 2 × 4 (95 × 68 mm)', mode: 'a4', w: 95, h: 68, cols: 2, rows: 4, mt: 12.5, ml: 10, gx: 4, gy: 4 },
    l7160: { n: 'A4 · Avery L7160 (63,5 × 38,1 · 3 × 7)', mode: 'a4', w: 63.5, h: 38.1, cols: 3, rows: 7, mt: 15.1, ml: 7.2, gx: 2.5, gy: 0 },
    l7161: { n: 'A4 · Avery L7161 (63,5 × 46,6 · 3 × 6)', mode: 'a4', w: 63.5, h: 46.6, cols: 3, rows: 6, mt: 8.8, ml: 7.2, gx: 2.5, gy: 0 },
    l7163: { n: 'A4 · Avery L7163 (99,1 × 38,1 · 2 × 7)', mode: 'a4', w: 99.1, h: 38.1, cols: 2, rows: 7, mt: 15.1, ml: 4.7, gx: 2.5, gy: 0 },
    l7165: { n: 'A4 · Avery L7165 (99,1 × 67,7 · 2 × 4)', mode: 'a4', w: 99.1, h: 67.7, cols: 2, rows: 4, mt: 13, ml: 4.7, gx: 2.5, gy: 0 },
    'z70x36': { n: 'A4 · sans marge 70 × 36 (3 × 8, type Zweckform 3474)', mode: 'a4', w: 70, h: 36, cols: 3, rows: 8, mt: 4.5, ml: 0, gx: 0, gy: 0 },
    'z70x42': { n: 'A4 · sans marge 70 × 42,3 (3 × 7)', mode: 'a4', w: 70, h: 42.3, cols: 3, rows: 7, mt: 0.5, ml: 0, gx: 0, gy: 0 },
    'dymo-99012': { n: 'Rouleau · Dymo 99012 (89 × 36 mm)', mode: 'rouleau', w: 89, h: 36 },
    'dymo-11354': { n: 'Rouleau · Dymo 11354 (57 × 32 mm)', mode: 'rouleau', w: 57, h: 32 },
    'brother-11201': { n: 'Rouleau · Brother DK-11201 (90 × 29 mm)', mode: 'rouleau', w: 90, h: 29 },
    'brother-11209': { n: 'Rouleau · Brother DK-11209 (62 × 29 mm)', mode: 'rouleau', w: 62, h: 29 },
    'brother-22205': { n: 'Rouleau continu 62 mm (hauteur au choix)', mode: 'rouleau', w: 62, h: 60 },
    'thermal-50x30': { n: 'Rouleau thermique 50 × 30 mm', mode: 'rouleau', w: 50, h: 30 },
    'thermal-100x50': { n: 'Rouleau thermique 100 × 50 mm', mode: 'rouleau', w: 100, h: 50 }
  };
  Views.ETQ_PRESETS = PRESETS;
  const DEF = { preset: 'a4-2x4', mode: 'a4', w: 95, h: 68, cols: 2, rows: 4, mt: 12.5, ml: 10, gx: 4, gy: 4, start: 1, border: true };
  const num = (v, a, b, d) => { v = parseFloat(String(v).replace(',', '.')); return isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
  const clean = o => { o = Object.assign({}, DEF, o || {}); return { preset: o.preset, mode: o.mode === 'rouleau' ? 'rouleau' : 'a4', w: num(o.w, 15, 200, 95), h: num(o.h, 10, 280, 68), cols: Math.round(num(o.cols, 1, 10, 2)), rows: Math.round(num(o.rows, 1, 30, 4)), mt: num(o.mt, 0, 100, 10), ml: num(o.ml, 0, 100, 10), gx: num(o.gx, 0, 50, 4), gy: num(o.gy, 0, 50, 4), start: Math.round(num(o.start, 1, 400, 1)), border: o.border !== false }; };
  /** Variétés saisies dans les planches et structures (haies, vergers, serres), sans doublon. */
  const vGarden = id => { const o = []; for (const g of Store.get().jardins || []) { (g.planches || []).forEach(b => (b.cultures || []).forEach(p => { if (p.cropId === id && p.variete) o.push(p.variete); })); (g.modules || []).forEach(m => (m.plants || []).forEach(p => { if (p.cropId === id && p.variete) o.push(p.variete); })); } return [...new Set(o)]; };
  const splitV = t => String(t || '').split(/\s*[\/;]\s*/).map(x => x.trim()).filter(Boolean);
  /** Variété(s) à afficher : saisie manuelle mémorisée, sinon celles du jardin. */
  const variOf = id => ((Store.get().settings.varietes || {})[id]) || vGarden(id).join(' / ');
  Logic.varietesJardin = vGarden;

  /** Durée de conservation des graines (années) : fiche de la plante si connue, sinon estimation par famille. */
  const FAMV = { 'Solanacées': [4, 5], 'Cucurbitacées': [5, 6], 'Brassicacées': [4, 5], 'Crucifères': [4, 5], 'Apiacées': [2, 3], 'Ombellifères': [2, 3], 'Alliacées': [1, 2], 'Liliacées': [1, 2], 'Astéracées': [3, 5], 'Composées': [3, 5], 'Fabacées': [3, 3], 'Légumineuses': [3, 3], 'Chénopodiacées': [4, 5], 'Amaranthacées': [4, 5], 'Lamiacées': [3, 5], 'Poacées': [2, 3], 'Valérianacées': [3, 4] };
  const vieYears = (id, c) => {
    const si = seedInfo(id), t = si && String(si.vie || '');
    const m = t.match(/(\d+)(?:\s*(?:à|-)\s*(\d+))?\s*an/);
    if (m) return { a: +m[1], b: +(m[2] || m[1]), est: false };
    const f = FAMV[c.famille]; if (f) return { a: f[0], b: f[1], est: true };
    return c.deco ? { a: 2, b: 3, est: true } : null;
  };
  const vieBar = v => { if (!v) return ''; const cell = i => `<i style="background:${i < v.a ? '#2e7d32' : i < v.b ? '#a5d6a7' : '#e0e0e0'}"></i>`; return `<div class="eg-vie"><b>Graines :</b> <span class="eg-bar">${Array.from({ length: 10 }, (_, i) => cell(i)).join('')}</span> <b>${v.a === v.b ? v.a : v.a + ' à ' + v.b} an${v.b > 1 ? 's' : ''}</b>${v.est ? ' <small>(estim.)</small>' : ''}</div>`; };

  function label(id, vari, L, calO) {
    const c = Logic.byId(id); if (!c) return '';
    const fr = FRUITS.some(x => x.id === id), cal = calO || (fr ? fruitCal(c) : c), g = germ(id), si = seedInfo(id), w = L.w, h = L.h;
    const f = Math.max(5.2, Math.min(13, Math.min(h / 68, w / 95) * 8.8));
    const info = [];
    if (!fr) {
      if (c.prof) info.push(`<b>Semis</b> : profondeur ${esc(c.prof)}`);
      if (c.esp) info.push(`<b>Espacement</b> : ${esc(c.esp)}`);
      if (g) info.push(`<b>Germination</b> : ${esc(g.t)}, ${esc(g.j)}`);
      if (c.jS || c.jP) info.push(`<b>Cycle</b> : ${c.jP ? `${c.jP} j du plant à la récolte` : ''}${c.jS ? `${c.jP ? ' · ' : ''}${c.jS} j depuis le semis` : ''}`);
    } else { if (c.dist) info.push(`<b>Distance</b> : ${esc(c.dist)}`); if (c.poll) info.push(`<b>Pollinisation</b> : ${esc(c.poll)}`); }
    if (c.sol) info.push(`<b>Sol</b> : ${esc(c.sol)}`);
    if (c.eau) info.push(`<b>Eau</b> : ${'💧'.repeat(Math.min(4, c.eau))}`);
    if (c.assoc && c.assoc.length) info.push(`<b>👍 Voisins</b> : ${esc(c.assoc.slice(0, 4).join(', '))}`);
    if (c.eviter && c.eviter.length) info.push(`<b>👎 Éviter</b> : ${esc(c.eviter.slice(0, 3).join(', '))}`);
    if (si) info.push(`<b>Graine gardée</b> : ${esc(si.vie)} · ${esc(si.diff || '')}`);
    if (c.famille) info.push(`<b>Famille</b> : ${esc(c.famille)}${c.rot ? ` · rotation ${esc(c.rot)}` : ''}`);
    const lineH = f * 1.3 * 0.3528, used = (f * 1.35 * 0.3528 + 2) + 5 * (f * 0.3528 * 1.4) + 2 + (h >= 30 && !fr ? f * 0.3528 * 1.6 : 0) + (h >= 40 ? f * 0.75 * 0.3528 * 1.3 + 1 : 0) + (h >= 40 ? f * 0.8 * 0.3528 * 1.4 + 2 : 0) + 5;
    const nl = h < 30 ? 0 : Math.max(0, Math.min(14, Math.floor((h - used) / lineH)));
    const v = vari ? esc(vari) : '';
    return `<div class="eg-l${L.border ? ' eg-b' : ''}" style="width:${w}mm;height:${h}mm;font-size:${f.toFixed(2)}px"><div class="eg-t">${c.emoji} <b>${esc(nm(c))}</b>${v ? `<b class="eg-v">${v}</b>` : `<span>Variété : ____________</span>`}</div>${strip(cal, f)}${h >= 30 && !fr ? vieBar(vieYears(id, c)) : ''}${h >= 40 ? '<div class="eg-leg"><span style="color:#ffb300">■ abri</span> <span style="color:#43a047">■ en place</span> <span style="color:#1e88e5">■ plantation</span> <span style="color:#e53935">■ récolte</span></div>' : ''}<div class="eg-i">${info.slice(0, nl).map(x => `<div>${x}</div>`).join('')}</div>${h >= 40 ? '<div class="eg-ft">Année : ______ · Origine : ______________</div>' : ''}</div>`;
  }
  const CSS = `<style>.eg-sheet{background:#fff;margin:0 auto 14px;box-shadow:0 1px 4px rgba(0,0,0,.25);position:relative;overflow:hidden}.eg-l{box-sizing:border-box;padding:1.6mm 2mm;overflow:hidden;background:#fff;color:#222;line-height:1.25;position:absolute}.eg-b{border:1px dashed #888}.eg-t{display:flex;align-items:baseline;gap:4px;font-size:1.35em;border-bottom:1px solid #ccc;margin-bottom:.8mm;white-space:nowrap;overflow:hidden}.eg-t span{margin-left:auto;font-size:.6em;color:#777}.eg-v{margin-left:auto;font-size:.75em;color:#1b5e20}.eg-cal{display:grid;grid-template-columns:11mm repeat(12,1fr);gap:1px;align-items:center;margin:.8mm 0}.eg-m{text-align:center;font-size:.85em;font-weight:700;color:#555}.eg-c{height:2.6mm;border-radius:1px}.eg-rowl{font-size:.8em;font-weight:700;white-space:nowrap}.eg-leg{font-size:.75em;display:flex;gap:6px;justify-content:center;margin-bottom:.8mm}.eg-i{font-size:.9em}.eg-vie{font-size:.85em;display:flex;align-items:center;gap:4px;margin:.4mm 0}.eg-bar{display:inline-flex;gap:1px}.eg-bar i{display:block;width:2.4mm;height:2.2mm;border-radius:1px}.eg-ft{margin-top:.8mm;font-size:.8em;color:#666;border-top:1px dotted #bbb;padding-top:.6mm}@media print{.eg-sheet{box-shadow:none;margin:0;page-break-after:always;break-after:page}.eg-sheet:last-child{page-break-after:auto;break-after:auto}}</style>`;
  /** items : [{ id, v }] (une entrée par étiquette) ; L : réglages de mise en page. */
  const pages = (items, L0) => {
    const L = clean(L0), out = [];
    if (!items.length) return '<p class="muted">Aucune étiquette à imprimer.</p>';
    if (L.mode === 'rouleau') {
      const page = `@page{size:${L.w}mm ${L.h}mm;margin:0}`;
      items.forEach(it => out.push(`<div class="eg-sheet" style="width:${L.w}mm;height:${L.h}mm">${label(it.id, it.v, Object.assign({}, L, { border: false }), it.cal).replace('style="', 'style="left:0;top:0;')}</div>`));
      return `${CSS}<style>${page}</style>${out.join('')}<p class="small muted no-print">Rouleau : une étiquette par page de ${L.w} × ${L.h} mm. Choisissez ce format de papier dans la fenêtre d’impression (échelle 100 %, sans marges).</p>`;
    }
    const per = L.cols * L.rows, padN = L.start - 1, all = Array(padN).fill(null).concat(items);
    for (let p = 0; p * per < all.length; p++) {
      let h = '';
      all.slice(p * per, (p + 1) * per).forEach((it, i) => {
        if (!it) return; const col = i % L.cols, row = Math.floor(i / L.cols);
        const x = L.ml + col * (L.w + L.gx), y = L.mt + row * (L.h + L.gy);
        h += label(it.id, it.v, L, it.cal).replace('style="', `style="left:${x.toFixed(2)}mm;top:${y.toFixed(2)}mm;`);
      });
      out.push(`<div class="eg-sheet" style="width:210mm;height:297mm">${h}</div>`);
    }
    return `${CSS}<style>@page{size:A4;margin:0}</style>${out.join('')}<p class="small muted no-print">Imprimez à l’échelle 100 % (pas « ajuster à la page »), marges « aucune », format A4. Testez d’abord sur une feuille blanche posée sur la planche d’étiquettes à contre-jour.</p>`;
  };
  /* Compatibilité : liste d'identifiants, nombre d'exemplaires */
  /* ----- Une entrée par plante ET par variété, avec son propre calendrier (selon les dates saisies dans le jardin) ----- */
  const mo = n => ((n - 1) % 12 + 12) % 12 + 1;
  const calOf = (c, p) => {
    const d = Logic.parseYmd(p.date); if (!d) return null; const m = d.getMonth() + 1, o = { sa: [], st: [], pl: [], re: [] };
    if (p.mode === 'semis') { o.st = [m]; if ((c.sa || []).includes(m)) { o.sa = [m]; o.st = []; } } else { o.pl = [m]; if ((c.sa || []).length) o.sa = [mo(m - 2), mo(m - 1)]; }
    const j = Logic.joursRecolte(c, p.mode), len = Math.max(1, (c.re || []).length || 1);
    if (j && c.kg !== 0) { const r0 = Logic.addDays(d, j).getMonth() + 1; o.re = Array.from({ length: Math.min(len, 6) }, (_, i) => mo(r0 + i)); } else o.re = (c.re || []).slice();
    return o;
  };
  const unionCal = (a, b) => { const o = {}; ['sa', 'st', 'pl', 're'].forEach(k => { o[k] = [...new Set([...(a[k] || []), ...(b[k] || [])])].sort((x, y) => x - y); }); return o; };
  function entries() {
    const map = new Map(), st = Store.get(), man = st.settings.varietes || {};
    const add = (id, v, cal, n) => { const k = id + '|' + (v || ''); let e = map.get(k); if (!e) { e = { id, v: v || '', cal: null, n: 0 }; map.set(k, e); } e.n += n || 1; if (cal) e.cal = e.cal ? unionCal(e.cal, cal) : cal; };
    for (const g of st.jardins || []) {
      for (const b of g.planches || []) for (const p of b.cultures || []) { const c = Logic.byId(p.cropId); if (c) add(p.cropId, p.variete || '', FRUITS.some(x => x.id === p.cropId) ? null : calOf(c, p), 1); }
      for (const m of g.modules || []) for (const p of m.plants || []) { if (!Logic.byId(p.cropId)) continue; const vs = splitV(p.variete); (vs.length ? vs : ['']).forEach(v => add(p.cropId, v, null, Math.ceil((p.n || 1) / (vs.length || 1)))); }
    }
    const out = [...map.values()]; const seen = new Set(out.filter(e => e.v).map(e => e.id));
    out.forEach(e => { if (!e.v && man[e.id] && !seen.has(e.id)) e.v = man[e.id]; });
    return out;
  }
  Views.etqEntries = entries;
  Views.grainesEtiquettesHtml = (ids, size, copies, L) => {
    const items = [], all = entries();
    ids.forEach(id => { const es = all.filter(e => e.id === id); (es.length ? es : [{ id, v: variOf(id), cal: null }]).forEach(e => splitV(e.v).concat(splitV(e.v).length ? [] : ['']).forEach(v => { for (let i = 0; i < (copies || 1); i++) items.push({ id, v, cal: e.cal }); })); });
    return pages(items, L || Store.get().settings.etqLayout || (size === 'grande' ? { mode: 'a4', w: 190, h: 100, cols: 1, rows: 2, mt: 10, ml: 10, gx: 0, gy: 5 } : DEF));
  };
  Views.graineLabel = (id, L) => label(id, variOf(id), clean(L));
  Views.ETQ_CLEAN = clean;

  /* Plantes du jardin : légumes, fleurs, aromates, fruitiers des planches et modules */
  const cropsOfGardens = () => { const set = new Set(); for (const g of Store.get().jardins || []) { (g.planches || []).forEach(b => (b.cultures || []).forEach(p => set.add(p.cropId))); (g.modules || []).forEach(m => (m.plants || []).forEach(p => set.add(p.cropId))); } return [...set].filter(id => Logic.byId(id)); };
  Views.grainesEtiquettes = function (pre) {
    const have = Store.get().settings.graines || {}, L = clean(Store.get().settings.etqLayout), ent = entries(), mineIds = new Set(ent.map(e => e.id));
    const oth = CROPS.filter(c => !mineIds.has(c.id) && !c.deco && Logic.byId(c.id)).slice(0, 400).map(c => ({ id: c.id, v: (Store.get().settings.varietes || {})[c.id] || '', cal: null, n: 0 }));
    Views._eg = ent.concat(oth);
    const row = (e, k) => { const c = Logic.byId(e.id) || CROPS.find(x => x.id === e.id); if (!c) return ''; const on = pre && pre.length ? pre.includes(e.id) : (k < ent.length && !FRUITS.some(f => f.id === e.id)); return `<div class="eg-row"><label class="pick"><input type="checkbox" name="eg" value="${k}" ${on ? 'checked' : ''}>${c.emoji} ${esc(nm(c))}${have[e.id] ? ' ✔' : ''}</label><input class="eg-var" data-k="${k}" placeholder="Variété (plusieurs : séparez par /)" maxlength="40" value="${esc(e.v)}"><input class="eg-n" data-k="${k}" type="number" min="1" max="60" value="1" title="Nombre d’étiquettes"></div>`; };
    const mine = ent, others = oth;
    const inp = (id, lab, v, st) => `<label class="eg-f">${lab}<input id="eg-${id}" type="number" step="${st || 0.1}" value="${v}" style="width:5.5em"></label>`;
    return `<h2>🏷️ Étiquettes de graines</h2><p class="small">Calendrier de l’année (abri, en place, plantation, récolte) et infos clés. Saisissez la <b>variété</b> à côté de chaque plante (mémorisée pour la prochaine fois) et le nombre d’étiquettes voulu.</p>
      <h3>Vos plantes</h3><div id="eg-mine">${mine.length ? mine.map((e, k) => row(e, k)).join('') : '<p class="muted small">Ajoutez des cultures dans vos planches, ou choisissez plus bas.</p>'}</div>
      <details><summary>Autres plantes (${others.length})</summary><div>${others.map((e, k) => row(e, k + mine.length)).join('')}</div></details>
      <h3>Mise en page</h3>
      <label>Modèle d’étiquettes</label><select id="eg-preset" data-act="etq-preset">${Object.entries(PRESETS).map(([k, v]) => `<option value="${k}" ${k === L.preset ? 'selected' : ''}>${esc(v.n)}</option>`).join('')}</select>
      <label>Support</label><select id="eg-mode" data-act="etq-mode"><option value="a4" ${L.mode === 'a4' ? 'selected' : ''}>📄 Feuille A4 (planche d’étiquettes)</option><option value="rouleau" ${L.mode === 'rouleau' ? 'selected' : ''}>🧻 Rouleau (une étiquette par page)</option></select>
      <div class="eg-grid2">${inp('w', 'Largeur étiquette (mm)', L.w)}${inp('h', 'Hauteur étiquette (mm)', L.h)}
      <span class="eg-a4">${inp('cols', 'Colonnes', L.cols, 1)}${inp('rows', 'Lignes', L.rows, 1)}${inp('mt', 'Marge haut (mm)', L.mt)}${inp('ml', 'Marge gauche (mm)', L.ml)}${inp('gx', 'Espace horizontal (mm)', L.gx)}${inp('gy', 'Espace vertical (mm)', L.gy)}${inp('start', 'Commencer à l’étiquette n°', L.start, 1)}</span></div>
      <label class="pick"><input type="checkbox" id="eg-border" ${L.border ? 'checked' : ''}>Tracer les pointillés de découpe (à décocher sur des étiquettes autocollantes prédécoupées)</label>
      <p class="small muted">Valeurs usuelles des marques : vérifiez les dimensions sur la notice de vos étiquettes et ajustez les marges si l’impression est décalée. Vos réglages sont mémorisés.</p>
      <div class="btn-row"><button class="btn primary" data-act="etq-graines-print">🖨️ Aperçu et impression</button><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  };
  /** Lit les réglages saisis dans la feuille. */
  Views.etqReadForm = function () {
    const g = id => { const e = document.getElementById('eg-' + id); return e ? e.value : undefined; };
    return clean({ preset: g('preset'), mode: g('mode'), w: g('w'), h: g('h'), cols: g('cols'), rows: g('rows'), mt: g('mt'), ml: g('ml'), gx: g('gx'), gy: g('gy'), start: g('start'), border: (document.getElementById('eg-border') || {}).checked });
  };
  Views.etqApplyPreset = function (id) {
    const p = PRESETS[id]; if (!p) return; const set = (k, v) => { const e = document.getElementById('eg-' + k); if (e && v != null) e.value = v; };
    if (id === 'libre') return;
    ['w', 'h', 'cols', 'rows', 'mt', 'ml', 'gx', 'gy'].forEach(k => set(k, p[k])); set('mode', p.mode);
    const b = document.getElementById('eg-border'); if (b) b.checked = p.mode === 'a4' && !/Avery|sans marge/.test(p.n);
    Views.etqToggleMode();
  };
  Views.etqToggleMode = function () { const m = document.getElementById('eg-mode'), a = document.querySelector('.eg-a4'); if (a && m) a.style.display = m.value === 'a4' ? '' : 'none'; };
  Views.etqCollect = function () {
    const items = [], st = Store.get(), vs = st.settings.varietes = st.settings.varietes || {}, ent = Views._eg || [];
    document.querySelectorAll('#sheet-body input[name="eg"]:checked').forEach(i => {
      const k = +i.value, e = ent[k]; if (!e) return;
      const vi = [...document.querySelectorAll('#sheet-body input.eg-var')].find(x => +x.dataset.k === k), ni = [...document.querySelectorAll('#sheet-body input.eg-n')].find(x => +x.dataset.k === k);
      const v = vi ? vi.value.trim() : e.v, n = Math.max(1, Math.min(60, Math.round(Number(ni && ni.value) || 1)));
      if (!e.cal && !e.n) { if (v) vs[e.id] = v; else delete vs[e.id]; }
      const vl = splitV(v); (vl.length ? vl : ['']).forEach(x => { for (let t = 0; t < n; t++) items.push({ id: e.id, v: x, cal: e.cal }); });
    });
    const L = Views.etqReadForm(); st.settings.etqLayout = L; Store.save(); return { items, L };
  };
  Views.grainesEtiquettesPages = pages;

  /* Boutons : planning (semis prévus), étiquettes, fiche plante */
  const btn = '<div class="btn-row"><button class="btn" data-act="etq-graines">🏷️ Étiquettes de graines (calendrier)</button></div>';
  const oldP = Views.previsionnel;
  Views.previsionnel = function (g, forPrint) { const h = oldP.call(this, g, forPrint); return forPrint ? h : h + btn; };
  const oldE = Views.etiquettes;
  Views.etiquettes = function (UI) { return oldE.call(this, UI) + btn; };
  const oldF = Views.fiche;
  Views.fiche = function (id, UI) { const h = oldF.call(this, id, UI); return h + `<div class="btn-row"><button class="btn" data-act="etq-graine-un" data-id="${esc(id)}">🏷️ Étiquette de graines</button></div>`; };

  /* Variété de chaque plante d'une haie, d'un verger ou d'une serre : un champ par plante dans « Modifier ». */
  const oldMF = Views.moduleForm;
  Views.moduleForm = function (gid, mid) {
    const h = oldMF.call(this, gid, mid), g = Store.get().jardins.find(x => x.id === gid), m = g && (g.modules || []).find(x => x.id === mid);
    if (!m || !(m.plants || []).length) return h;
    const rows = m.plants.map(p => { const c = Logic.byId(p.cropId); return c ? `<div class="eg-row"><span style="flex:1">${c.emoji} ${esc(nm(c))}</span><input name="v_${esc(p.cropId)}" class="eg-var" value="${esc(p.variete || '')}" placeholder="Variété (ex. Reine des reinettes)" maxlength="40"></div>` : ''; }).join('');
    return h.replace('<label>Note</label>', `<label>Variétés (facultatif) : elles remplissent les étiquettes</label>${rows}<label>Note</label>`);
  };
})();
