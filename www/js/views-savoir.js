/* Vues : graines et plants (germination, boutures, récolte et stockage des graines) et conservation des récoltes.
   Étend l'objet Views. Les mêmes fabriques de HTML servent à l'écran (blocs repliables) et à l'impression (tout déplié). */

const SAVOIR = (() => {
  const det = (summary, body, open) => `<details${open ? ' open' : ''}><summary>${summary}</summary>${body}</details>`;
  const ul = (a, cls) => `<ul class="${cls || 'tip-list'}">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const ol = a => `<ol class="tip-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const who = id => { const c = Logic.byId(id); return c ? `${c.emoji} ${esc(c.nom)}` : esc(id); };
  const isFruit = c => FRUITS.includes(c);
  const table = (head, rows) => `<div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr>${head.map((h, i) => `<th${i ? '' : ' style="text-align:left"'}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td${i ? ' style="text-align:left"' : ' style="text-align:left"'}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* ---------- Graines ---------- */
  const SUBS_G = [['germ', '🌱 Germination'], ['bout', '✂️ Boutures'], ['rec', '🌰 Récolter'], ['stock', '🫙 Stocker']];
  const SUBS_C = [['regles', '⚠️ Sécurité'], ['meth', '🫙 Méthodes'], ['plantes', '🥕 Par légume'], ['rec', '📖 Recettes']];

  function germ(open) {
    const g = GRAINES.germination;
    return `<p>${esc(g.intro)}</p>
      <h2>Les règles d’or</h2>${ul(g.regles)}
      <div class="card"><p class="small">${esc(g.test)}</p></div>
      <h2>Température et délai par légume</h2>
      ${table(['Légume', 'Température', 'Levée', 'Conseil'], g.table.map(r => [who(r.id), r.t, r.j, esc(r.n)]))}
      <h2>Techniques</h2>${g.techniques.map(t => det(`${t.e} ${esc(t.n)}`, `<p>${esc(t.t)}</p>`, open)).join('')}`;
  }
  function bout(open) {
    const b = GRAINES.boutures;
    return `<p>${esc(b.intro)}</p>` + b.methodes.map(m => det(`${m.e} ${esc(m.n)}`,
      `<p class="small muted">Pour : ${esc(m.q)}</p>${ol(m.s)}<p class="small">${esc(m.p)}</p>`, open)).join('') +
      `<h2>Astuces</h2>${ul(b.astuces)}`;
  }
  function rec(open) {
    const diffCls = d => /Très facile|Facile$/.test(d) ? 'good' : (/Difficile/.test(d) ? 'bad' : '');
    return `<h2>Les principes</h2>${ul(GRAINES.principes)}
      <h2>Plante par plante</h2>` +
      GRAINES.plantes.map(p => det(`${who(p.id)} <span class="tag ${diffCls(p.diff)}">${esc(p.diff)}</span>`,
        `<p class="small"><strong>${esc(p.mode)}</strong> · graines conservables ${esc(p.vie)}</p>
         <p class="small"><strong>Isolement :</strong> ${esc(p.iso)}</p>
         <p>${esc(p.rec)}</p>
         <p class="small muted">${p.fam === 'humide' ? 'Graines de fruit charnu : extraire, rincer (fermentation éventuelle), puis sécher.' : 'Graines sèches : récolter sèches, terminer le séchage à l’abri, vanner.'}</p>`, open)).join('') +
      `<h2>Sans graines : on garde des tubercules et des bulbes</h2>` +
      GRAINES.vegetatif.map(v => det(who(v.id), `<p>${esc(v.t)}</p>`, open)).join('');
  }
  function stock(open) {
    const s = GRAINES.stockage;
    return `<p>${esc(s.intro)}</p>` + s.etapes.map((e, i) => det(`${i + 1}. ${esc(e.t)}`, `<p>${esc(e.c)}</p>`, open)).join('') +
      `<h2>Durée de vie des graines (repère)</h2>${table(['Durée', 'Graines'], s.vie.map(v => [esc(v[0]), esc(v[1])]))}`;
  }

  /* ---------- Conservation ---------- */
  function regles() {
    return `<p class="muted small">La conservation des récoltes permet d’être autonome toute l’année : un stock de légumes de garde, des surplus transformés, des fruits en bocaux. Mais une conserve mal faite peut être dangereuse. Voici les règles de base.</p>
      <div class="card warn"><strong>⚠️ Règles de sécurité</strong>${ul(CONSERV.securite)}</div>
      <h2>Quelle méthode choisir ?</h2>
      ${table(['Produit', 'Méthode conseillée'], [
        ['Racines, pommes de terre, courges, oignons, ail, pommes, poires', 'Stockage au frais (cave, sable, filet)'],
        ['Légumes peu acides (haricots verts, pois, maïs, carottes)', 'Congélation, ou lacto-fermentation, ou vinaigre. Conserve stérilisée seulement en autoclave'],
        ['Tomates', 'Coulis en bocaux avec citron, congélation, séchage'],
        ['Cornichons, petits oignons, betteraves', 'Vinaigre'],
        ['Chou', 'Cave ou choucroute (lacto-fermentation)'],
        ['Fruits rouges, prunes, abricots, poires', 'Confitures, congélation, compotes, bocaux au sirop'],
        ['Pommes, poires de garde', 'Cave fraîche et humide, puis compote et jus'],
        ['Herbes aromatiques', 'Séchage, congélation, pesto, au sel'],
        ['Haricots, pois secs, graines', 'Séchage puis bocal hermétique']
      ])}`;
  }
  function meth(open) {
    return CONSERV.methodes.map(m => det(`${m.e} ${esc(m.n)}`,
      `<p class="small muted">Pour : ${esc(m.q)}</p><p>${esc(m.p)}</p>${ol(m.etapes)}<p class="small"><strong>Durée :</strong> ${esc(m.duree)}</p><p class="small muted">${esc(m.plus)}</p>`, open)).join('');
  }
  function plantes(open) {
    const grp = [['🥕 Légumes', c => c && !isFruit(c) && c.cat === 'legume'], ['🌿 Aromates et fleurs', c => c && !isFruit(c) && c.cat !== 'legume'], ['🍎 Fruits et arbres fruitiers', c => c && isFruit(c)]];
    return grp.map(([titre, f]) => {
      const items = CONSERV.plantes.filter(p => f(Logic.byId(p.id)));
      if (!items.length) return '';
      return `<h2>${titre}</h2>` + items.map(p => det(`${who(p.id)} <span class="small muted">· ${esc(p.duree)}</span>`,
        `<p><strong>Meilleure méthode :</strong> ${esc(p.best)}</p><p class="small"><strong>Autres :</strong> ${esc(p.autres)}</p><p class="small muted">${esc(p.astuce)}</p>`, open)).join('');
    }).join('');
  }
  function recettes(open) {
    return CONSERV.recettes.map(r => det(`${r.e} ${esc(r.n)} <span class="small muted">· ${esc(r.port)}</span>`,
      `<h3>Ingrédients</h3>${ul(r.ing)}<h3>Étapes</h3>${ol(r.pas)}`, open)).join('');
  }

  const BODY_G = { germ, bout, rec, stock };
  const BODY_C = { regles, meth, plantes, rec: recettes };
  const TITLES = {
    germ: 'Germination', bout: 'Boutures et multiplication', rec: 'Récolter ses graines', stock: 'Stocker ses graines',
    regles: 'Conserver : règles de sécurité', meth: 'Méthodes de conservation', plantes: 'Conserver chaque légume et fruit', recettes: 'Recettes de conservation'
  };
  return { SUBS_G, SUBS_C, BODY_G, BODY_C, TITLES };
})();

Object.assign(Views, {
  subChips(subs, key, cur) {
    return `<div class="chips">${subs.map(([v, l]) => `<span class="chip ${cur === v ? 'active' : ''}" data-act="sub-tab" data-k="${key}" data-v="${v}">${l}</span>`).join('')}</div>`;
  },

  /* Onglet Graines (dans « Soins ») */
  graines(UI) {
    const k = UI.grSub in SAVOIR.BODY_G ? UI.grSub : 'germ';
    return `<p class="muted small">Pour ne plus dépendre des graines et des plants du commerce : faire germer, bouturer, récolter et garder ses propres graines.</p>
      ${Views.subChips(SAVOIR.SUBS_G, 'grSub', k)}
      <div class="btn-row"><button class="btn" data-act="print-guide" data-g="graines" data-k="${k}">🖨️ Imprimer cette page</button></div>
      ${SAVOIR.BODY_G[k](false)}`;
  },

  /* Onglet Conserver */
  conserver(UI) {
    const k = UI.csSub in SAVOIR.BODY_C ? UI.csSub : 'regles';
    return `${Views.subChips(SAVOIR.SUBS_C, 'csSub', k)}
      <div class="btn-row"><button class="btn" data-act="print-guide" data-g="conserver" data-k="${k}">🖨️ Imprimer cette page</button></div>
      ${SAVOIR.BODY_C[k](false)}`;
  },

  /* Impression : même contenu, tous les blocs dépliés */
  printGuide(g, k) {
    const body = g === 'graines' ? SAVOIR.BODY_G : SAVOIR.BODY_C;
    const fn = body[k]; if (!fn) return '';
    const title = g === 'graines' ? SAVOIR.TITLES[k] : SAVOIR.TITLES[k === 'rec' ? 'recettes' : k];
    return `<div class="sheet-page"><h1>${esc(title)}</h1>${fn(true)}${Views.printFooter()}</div>`;
  }
});
