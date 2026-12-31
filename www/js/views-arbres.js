/* Vues des arbres fruitiers : taille adulte, formes, entretien par saison, soins, multiplication ; ajout d'un arbre personnalisé. */
const mTxt = v => String(Math.round(v * 10) / 10).replace('.', ',') + ' m';

Object.assign(Views, {
  /** Fiche d'une méthode de multiplication (schéma, principe, matériel, étapes) */
  multiMethode(m, open, forPrint) {
    const ul = a => `<ul class="${forPrint ? '' : 'tip-list'}">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const ol = a => `<ol class="${forPrint ? '' : 'tip-list'}">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
    const pour = m.pour.map(id => { const c = Logic.byId(id); return c ? `${c.emoji} ${esc(c.nom)}` : ''; }).filter(Boolean).join(', ');
    const body = `<p class="small muted"><strong>Quand :</strong> ${esc(m.quand)}<br><strong>Difficulté :</strong> ${esc(m.diff)} · <strong>Réussite :</strong> ${esc(m.reussite)} · ${esc(m.delai)}</p>
      <p class="small"><strong>Pour :</strong> ${pour || 'aucun arbre enregistré'}</p><p>${esc(m.principe)}</p>
      <figure class="schema"><figcaption>${esc(m.n)}</figcaption>${Schemas[m.schema](m)}</figure>
      <h3>Matériel</h3>${ul(m.materiel)}<h3>Étapes</h3>${ol(m.etapes)}<h3>Conseils</h3>${ul(m.conseils)}`;
    return `<details${open ? ' open' : ''}><summary>${m.e} ${esc(m.n)} <span class="small muted">· ${esc(m.diff)}</span></summary>${body}</details>`;
  },

  /** Taille adulte, formes, entretien, soins, multiplication (fiche d'un arbre fruitier) */
  arbreBlock(c, forPrint) {
    if (!c.formes) return '';
    const kv = [['Hauteur adulte', mTxt(c.h)], ['Envergure', mTxt(c.l)], ['Distance de plantation', mTxt(c.d)], ['Durée de vie', c.vie || '—'], ['Porte-greffe / origine', c.porteGreffe || '—']];
    let h = `<h2>Taille de l’arbre adulte</h2><dl class="kv">${kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    h += `<figure class="schema"><figcaption>Taille adulte à l’échelle (personne de 1,75 m)</figcaption>${Schemas.arbre(c)}</figure>`;
    if (c.formes.length > 1) h += `<figure class="schema"><figcaption>Formes possibles</figcaption>${Schemas.arbreFormes(c)}</figure>`;
    h += `<ul class="${forPrint ? '' : 'tip-list'}">${c.formes.map(o => `<li><strong>${esc(o.n)}</strong> : ${mTxt(o.h)} de haut × ${mTxt(o.l)}${o.e ? ' · ' + esc(o.e) : ''}</li>`).join('')}</ul>`;
    h += '<h2>Entretien au fil des saisons</h2>' + c.entretien.map(s => `<h3>${{ Hiver: '❄️', Printemps: '🌸', 'Été': '☀️', Automne: '🍂' }[s.s]} ${esc(s.s)} <span class="small muted">(${esc(s.mois)})</span></h3><ul class="${forPrint ? '' : 'tip-list'}">${s.t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('');
    h += `<h2>Soins et protection</h2><ul class="${forPrint ? '' : 'tip-list'}">${c.soins.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const ms = MULTI.filter(m => m.pour.includes(c.id));
    if (ms.length) h += `<h2>🌱 Comment le multiplier</h2><p class="small muted">Pour avoir de nouveaux plants sans les acheter. Détail de toutes les méthodes dans Soins › Graines › Arbres.</p>` + ms.map(m => Views.multiMethode(m, forPrint, forPrint)).join('');
    return h;
  },

  customFruitForm(id) {
    const d = id ? Store.get().custom.find(x => x.id === id && x.fruit) : null;
    const v = d || { port: 'arbre', h: 4, lg: 3, d: 4, nb: 1, kgPied: 10, pl: [11, 12, 1, 2, 3], ta: [], re: [], gr: [] };
    const MOIS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const mois = (name, sel) => `<div class="pick-grid">${MOIS.map((l, i) => `<label class="pick mini"><input type="checkbox" name="${name}" value="${i + 1}" ${sel.includes(i + 1) ? 'checked' : ''}>${l}</label>`).join('')}</div>`;
    const PORTS = [['arbre', '🌳 Arbre'], ['buisson', '🫐 Buisson / petit fruit'], ['liane', '🍇 Liane (vigne, kiwi)'], ['rampant', '🍓 Rampant (fraisier)']];
    return `<h1>${d ? 'Modifier' : '🌳 Ajouter'} un arbre fruitier</h1>
      <p class="muted small">La fiche, la taille adulte et son schéma, l’entretien par saison, le calendrier et les méthodes de multiplication sont créés automatiquement.</p>
      <form data-form="customfruit"><input type="hidden" name="id" value="${esc(d ? d.id : '')}">
      <div class="reco"><p class="small">🌐 <b>Fiche automatique :</b> tapez le nom ci-dessous, puis touchez le bouton. Sans connexion, remplissez simplement la fiche à la main.</p><button type="button" class="btn small" data-act="web-fiche">🌐 Remplir depuis internet</button><p class="small muted" id="web-status"></p></div>
      <label>Nom</label><input name="nom" required maxlength="40" value="${esc(d ? d.nom : '')}" placeholder="ex. Cognassier, Néflier, Mûrier…">
      <label>Emoji (facultatif)</label><input name="emoji" maxlength="4" value="${esc(d ? d.emoji : '')}" placeholder="🌳">
      <label>Type de plante</label><select name="port">${PORTS.map(([k, l]) => `<option value="${k}" ${v.port === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label>Famille botanique</label><input name="famille" maxlength="30" value="${esc(d ? d.famille : '')}" placeholder="ex. Rosacées">
      <div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label>Hauteur adulte (m)</label><input name="h" type="number" step="0.1" min="0.1" max="40" value="${esc(v.h)}"></div><div style="flex:1"><label>Envergure (m)</label><input name="l" type="number" step="0.1" min="0.1" max="40" value="${esc(v.lg)}"></div></div>
      <div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label>Distance de plantation (m)</label><input name="d" type="number" step="0.1" min="0.2" max="40" value="${esc(v.d)}"></div><div style="flex:1"><label>Rendement (kg/pied)</label><input name="kgPied" type="number" step="0.5" min="0.1" max="500" value="${esc(v.kgPied)}"></div></div>
      <label>Nombre de pieds conseillés (famille de 5)</label><input name="nb" type="number" min="1" max="20" value="${esc(v.nb)}">
      <label>Mois de plantation</label>${mois('pl', v.pl)}
      <label>Mois de taille</label>${mois('ta', v.ta)}
      <label>Mois de récolte</label>${mois('re', v.re)}
      <label>Mois de greffe / multiplication</label>${mois('gr', v.gr)}
      <label>Première récolte (ex. « 3 à 4 ans après plantation »)</label><input name="prod1" maxlength="120" value="${esc(d ? d.prod1 : '')}">
      <label>Pollinisation</label><input name="poll" maxlength="200" value="${esc(d ? d.poll : '')}">
      <label>Porte-greffe / origine</label><input name="porteGreffe" maxlength="200" value="${esc(d ? d.porteGreffe : '')}">
      <label>Durée de vie</label><input name="vie" maxlength="40" value="${esc(d ? d.vie : '')}" placeholder="ex. 40 à 60 ans">
      <label>Conseils de taille (facultatif)</label><textarea name="taille" rows="3" maxlength="600">${esc(d ? d.taille : '')}</textarea>
      <label>Autres conseils (facultatif)</label><textarea name="conseil" rows="3" maxlength="600">${esc(d ? d.conseil : '')}</textarea>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer l’arbre</button>${d ? `<button class="btn danger" type="button" data-act="custom-del" data-id="${esc(d.id)}">🗑️ Supprimer</button>` : ''}<button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  }
});

/* Fiche « édition » : un arbre personnalisé s'édite avec son propre formulaire */
(() => {
  const old = Views.customForm;
  Views.customForm = function (id) {
    const d = id && Store.get().custom.find(x => x.id === id);
    return d && d.fruit ? Views.customFruitForm(id) : old.call(Views, id);
  };
  const oldList = Views.plants;
  Views.plants = function (UI) {
    return oldList.call(this, UI).replace('<button class="btn" data-act="custom-new">➕ Ajouter une plante ou une fleur</button>', '<button class="btn" data-act="custom-new">➕ Ajouter une plante ou une fleur</button> <button class="btn" data-act="custom-new-fruit">🌳 Ajouter un arbre fruitier</button>');
  };
})();

/* Sous-onglet « Arbres fruitiers » dans Soins › Graines : toutes les méthodes de multiplication */
(() => {
  SAVOIR.SUBS_G.push(['arbres', '🌳 Arbres fruitiers']);
  SAVOIR.TITLES.arbres = 'Multiplier les arbres fruitiers';
  SAVOIR.BODY_G.arbres = function (open) {
    const rows = FRUITS.map(f => [`${f.emoji} ${esc(f.nom)}`, esc(MULTI.filter(m => m.pour.includes(f.id)).map(m => m.n).join(' · ') || '—')]);
    return `<p class="muted small">Un arbre fruitier peut se multiplier de plusieurs façons. Les <strong>greffes</strong> reproduisent exactement une variété ; les <strong>boutures</strong>, <strong>marcottes</strong>, <strong>drageons</strong> et <strong>stolons</strong> donnent des plants identiques à la plante mère ; le <strong>semis</strong> donne un arbre différent (utile pour les porte-greffe). Touchez une méthode pour voir le schéma et les étapes.</p>
      ${MULTI.map(m => Views.multiMethode(m, open, open)).join('')}
      <h2>Quelle méthode pour quel arbre ?</h2>
      <div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr><th style="text-align:left">Arbre</th><th style="text-align:left">Méthodes possibles</th></tr></thead><tbody>${rows.map(r => `<tr><td style="text-align:left">${r[0]}</td><td style="text-align:left">${r[1]}</td></tr>`).join('')}</tbody></table></div>`;
  };
})();
