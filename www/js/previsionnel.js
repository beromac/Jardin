/* Prévisionnel des semis : tous les semis (sous abri, en place) et plantations des cultures du jardin,
   mois par mois, avec planche, nombre de plants, graines à prévoir, récolte attendue, et liste « graines à acheter ». */
Object.assign(Planning, {
  tab: 'taches',
  /** Lignes du prévisionnel : { date, kind: 'abri'|'place'|'plant', c, lieu, n, graines, recolte, note } */
  previsionnel(g) {
    const rows = [];
    const nbOf = (b, p) => { try { const lay = Layout.compute(b, Layout.yearOf(p) || Layout.getYear()); const sg = lay.segs.concat(lay.bords).find(x => x.p.id === p.id); return sg ? sg.count : 0; } catch (e) { return 0; } };
    const seeds = (kind, n, p) => !n ? 0 : kind === 'abri' ? Math.ceil(n * 1.3) : (p && p.dispo === 'volee' ? n : Math.ceil(n * 2));
    const add = (date, kind, c, lieu, n, p, plantDate, mod) => {
      const j = Logic.joursRecolte(c, kind === 'place' ? 'semis' : 'plantation');
      const cc = p && p.variete ? Object.assign({}, c, { nom: c.nom + ' « ' + p.variete + ' »' }) : c;
      rows.push({ mod, date, kind, c: cc, lieu, n, graines: kind === 'plant' ? 0 : seeds(kind, n, p), recolte: j && c.kg > 0 ? Logic.addDays(plantDate || date, j) : null, plantation: kind === 'abri' ? plantDate : null });
    };
    for (const b of g.planches || []) for (const p of b.cultures || []) {
      const c = Logic.byId(p.cropId); if (!c || !p.date) continue;
      const d = Logic.parseYmd(p.date), n = nbOf(b, p);
      if (p.mode === 'semis') { add(d, 'place', c, b.nom, n, p); continue; }
      if (Planning.maison(c)) add(Logic.addDays(d, -7 * (SEM_AVANT[c.id] || 6)), 'abri', c, b.nom, n, p, d);
      add(d, 'plant', c, b.nom, n, p, d);
    }
    /* plantes des serres, haies et autres structures : dates idéales à partir du mois de départ */
    const d0 = g.debut ? new Date(g.debut.year, g.debut.month - 1, 1, 12) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    const nextMonth = months => { let best = null; for (const m of months || []) { let y = d0.getFullYear(); if (m - 1 < d0.getMonth()) y++; const d = new Date(y, m - 1, 10, 12); if (!best || d < best) best = d; } return best; };
    for (const mo of g.modules || []) for (const pl of mo.plants || []) {
      const c = Logic.byId(pl.cropId); if (!c || c.cat === 'fruit' || (typeof isFruit === 'function' && isFruit(c))) continue;
      const n = pl.n || 1;
      const da = nextMonth(c.sa), ds = nextMonth(c.st), dp = nextMonth(c.pl);
      if (da && (dp || !ds)) { const plantD = dp || Logic.addDays(da, 7 * (SEM_AVANT[c.id] || 6)); add(da, 'abri', c, mo.nom, n, null, plantD, mo.id); add(plantD, 'plant', c, mo.nom, n, null, plantD, mo.id); }
      else if (ds) add(ds, 'place', c, mo.nom, n, null, null, mo.id);
      else if (dp) add(dp, 'plant', c, mo.nom, n, null, dp, mo.id);
    }
    return rows.sort((a, z) => a.date - z.date);
  },
  /** Graines à prévoir par culture (semis sous abri et en place seulement). */
  grainesAchat(rows) {
    const m = {};
    for (const r of rows) if (r.graines) { const o = m[r.c.id] = m[r.c.id] || { c: r.c, n: 0, lieux: new Set() }; o.n += r.graines; o.lieux.add(r.lieu); }
    return Object.values(m).sort((a, z) => a.c.nom.localeCompare(z.c.nom, 'fr'));
  }
});

Object.assign(Views, {
  previsionnel(g, forPrint) {
    const rows = Planning.previsionnel(g);
    if (!rows.length) return '<p class="muted">Aucune culture : ajoutez des cultures dans les planches (ou des plantes dans les serres) pour obtenir le prévisionnel.</p>';
    const fm = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    const LAB = { abri: '🌱 Semis sous abri', place: '🌾 Semis en place', plant: '🪴 Plantation' };
    const nSem = rows.filter(r => r.kind !== 'plant').length;
    let h = `<p class="small muted">${nSem} semis et ${rows.length - nSem} plantations prévus, classés par date. Le nombre de graines compte 30 % de pertes pour les semis sous abri et un éclaircissage (×2) pour les semis en place. Les dates s’adaptent à celles de vos cultures ; pour les serres et haies, ce sont les dates idéales.</p>`;
    let cur = '';
    for (const r of rows) {
      const k = `${r.date.getFullYear()}-${r.date.getMonth()}`;
      if (k !== cur) { if (cur) h += '</tbody></table>'; cur = k; h += `<h2>${esc(MOIS_NOMS[r.date.getMonth()])} ${r.date.getFullYear()}</h2><table class="plrv"><tbody>`; }
      const det = [r.n ? `${r.n} plant${r.n > 1 ? 's' : ''}` : '', r.graines ? `≈ ${r.graines} graines` : '', r.kind === 'abri' && !(r.c.sa || []).length ? 'à faire germer vous-même' : '', r.plantation ? `planté vers le ${fm(r.plantation)}` : '', r.recolte ? `1re récolte ≈ ${fm(r.recolte)}/${r.recolte.getFullYear()}` : ''].filter(Boolean).join(' · ');
      h += `<tr><td class="d">${fm(r.date)}</td><td>${esc(LAB[r.kind])} : ${r.c.emoji} <b>${esc(r.c.nom)}</b></td><td class="l">${esc(r.lieu)}</td><td class="small">${esc(det)}</td></tr>`;
    }
    h += '</tbody></table>';
    const ach = Planning.grainesAchat(rows);
    if (ach.length) {
      const have = Store.get().settings.graines || {}, aCom = ach.filter(o => !have[o.c.id]);
      h += `<h2>🛒 Graines à prévoir</h2><p class="small muted">Cochez les graines que vous avez déjà : le reste forme votre liste de courses.</p>` + (forPrint ? '' : `<p><b>${aCom.length}</b> variété${aCom.length > 1 ? 's' : ''} à commander sur ${ach.length}.</p>`) +
        `<table class="plrv"><tbody>${ach.map(o => `<tr><td>${forPrint ? (have[o.c.id] ? '☑' : '☐') : `<input type="checkbox" data-act="graine-toggle" data-id="${esc(o.c.id)}" ${have[o.c.id] ? 'checked' : ''} aria-label="J’ai déjà ces graines">`}</td><td>${o.c.emoji} <b>${esc(o.c.nom)}</b></td><td>≈ ${o.n} graines</td><td class="small">${have[o.c.id] ? '<b style="color:#2e7d32">✔ j’en ai</b>' : '<b style="color:#c62828">à commander</b>'} · ${esc([...o.lieux].join(', '))}</td></tr>`).join('')}</tbody></table>` +
        (aCom.length ? `<h3>🧾 À commander</h3><p class="small">${aCom.map(o => `${o.c.emoji} ${esc(o.c.nom)} (≈ ${o.n})`).join(' · ')}</p>` : '<p class="small">✔ Vous avez toutes les graines nécessaires.</p>') +
        `<p class="small muted">Prévoyez un sachet de plus pour les resemis. Les graines gardées d’une année sur l’autre se testent : 10 graines sur du coton humide.</p>`;
    }
    return h;
  },
  printPrevisionnel(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    return `<div class="sheet-page"><h1>Prévisionnel des semis : ${esc(g.nom)}</h1>${Views.previsionnel(g, true)}${Views.printFooter()}</div>`;
  }
});

/* Onglets « Tâches / Semis prévus » dans la feuille de planning */
(() => {
  const old = Views.planningSheet;
  Views.planningSheet = function (gid) {
    Planning.gid = gid; const h = old.call(this, gid); const g = Store.get().jardins.find(x => x.id === gid); if (!g) return h;
    const tab = Planning.tab, e = esc(gid);
    const tabs = `<div class="btn-row"><button class="btn ${tab === 'taches' ? 'primary' : ''}" data-act="plan-tab" data-gid="${e}" data-tab="taches">📋 Tâches</button><button class="btn ${tab === 'semis' ? 'primary' : ''}" data-act="plan-tab" data-gid="${e}" data-tab="semis">🌱 Semis prévus</button></div>`;
    if (tab !== 'semis') return h.replace('<h1>', tabs + '<h1>');
    return `<div class="btn-row"><button class="btn primary" data-act="print-previsionnel" data-gid="${e}">🖨️ Imprimer</button><button class="btn" data-act="sheet-close">Fermer</button></div>${tabs}<h1>🌱 Prévisionnel des semis : ${esc(g.nom)}</h1>${Views.previsionnel(g)}`;
  };
})();

/* Les semis, repiquages et plantations du planning apparaissent aussi dans les rappels (écran « Aujourd'hui » et notifications), avec une case à cocher. */
(() => {
  const old = Logic.tachesJardin;
  Logic.tachesJardin = function (state, from, to, includeDone) {
    const res = old.call(this, state, from, to, includeDone), have = new Set(res.map(t => t.key));
    const retard = Logic.addDays(from, -21);
    for (const g of state.jardins || []) {
      let items = []; try { items = Planning.items(g, state) || []; } catch (e) { items = []; }
      for (const it of items) {
        if (!['germination', 'semis', 'plantation'].includes(it.kind) || have.has(it.key)) continue;
        if (it.date < retard || it.date > to) continue;
        if (it.date < from && it.fait) continue;
        if (it.fait && !includeDone) continue;
        const det = String(it.detail || ''), k = det.indexOf(' · ');
        res.push(Object.assign({}, it, { jardin: g.nom, planche: k > 0 ? det.slice(0, k) : '', fait: !!(state.faits || {})[it.key] || !!it.fait })); have.add(it.key);
      }
    }
    res.sort((a, b) => a.date - b.date); return res;
  };
})();

/* Jardins créés avec une ancienne version : la « préparation du jardin » est recalculée à la volée à partir de la date de départ. */
(() => {
  const old = Planning.items;
  Planning.items = function (g, state) {
    const gg = g.debut ? Object.assign({}, g, { setup: Planning.setup(g, g.debut) }) : g; /* toujours recalculé : planches et structures ajoutées après la création du jardin */
    return old.call(this, gg, state);
  };
})();
