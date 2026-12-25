/* Tisanes et infusions : réglages d'implantation, schéma de séchage, guide dans Soins › Graines. */
Object.assign(IMPL, {
  camomille: { d: 'rang', p: 20, r: 25 }, verveine: { d: 'poquet', p: 50, r: 50 }, melisse: { d: 'poquet', p: 40, r: 40 },
  monarde: { d: 'poquet', p: 50, r: 50 }, agastache: { d: 'poquet', p: 40, r: 40 }, hysope: { d: 'rang', p: 35, r: 35 },
  mauve: { d: 'rang', p: 40, r: 40 }, stevia: { d: 'rang', p: 30, r: 40 }
});

Schemas.tisaneSechage2d = () => {
  const { open, T, R, L, E, EM, dim } = SV;
  let s = open(320, 236, 'Séchage des plantes à tisane : bouquets suspendus, claie et bocal');
  s += T(160, 14, 'Trois façons de sécher', { a: 'middle', s: 10, b: 1 });
  s += L(14, 34, 150, 34, '#6d4c41', 4) + L(18, 34, 18, 120, '#8d6e63', 3) + L(146, 34, 146, 120, '#8d6e63', 3);
  for (const x of [38, 72, 106]) { s += L(x, 34, x, 46, '#555', 1.5) + `<path d="M${x - 9} 100 L${x} 46 L${x + 9} 100 Z" fill="#7cb342" opacity=".85" stroke="#33691e" stroke-width="1"/>`; s += E(x, 100, 9, 3, '#689f38', {}); }
  s += T(82, 134, 'Bouquets, tête en bas', { a: 'middle', s: 9, b: 1 }) + T(82, 146, 'à l’ombre, 20–35 °C', { a: 'middle', s: 8, c: '#555' });
  s += R(170, 70, 136, 6, '#8d6e63') + L(176, 76, 176, 120, '#8d6e63', 3) + L(300, 76, 300, 120, '#8d6e63', 3);
  for (let i = 0; i < 9; i++) s += E(184 + i * 14, 66, 5, 3, ['#fdd835', '#fff59d', '#ce93d8'][i % 3], { st: '#888', sw: 0.5 });
  s += R(170, 100, 136, 5, '#8d6e63') + T(238, 134, 'Claie : fleurs en une couche', { a: 'middle', s: 9, b: 1 }) + T(238, 146, 'aérée, à l’ombre', { a: 'middle', s: 8, c: '#555' });
  s += R(112, 172, 42, 46, '#e3f2fd', { st: '#546e7a', sw: 2, r: 5 }) + R(108, 166, 50, 10, '#8d6e63', { r: 3 }) + `<path d="M120 190 q10 -8 20 0 l-3 22 h-14 Z" fill="#7cb342" opacity=".9"/>`;
  s += R(172, 172, 42, 46, '#e3f2fd', { st: '#546e7a', sw: 2, r: 5 }) + R(168, 166, 50, 10, '#8d6e63', { r: 3 }) + `<path d="M180 190 q10 -8 20 0 l-3 22 h-14 Z" fill="#fdd835" opacity=".9"/>`;
  s += T(163, 232, 'Bocaux en verre, à l’abri de la lumière (12 mois)', { a: 'middle', s: 9, b: 1 });
  s += T(40, 190, 'Sec = cassant', { s: 9, b: 1 }) + T(40, 202, 'et encore coloré', { s: 8, c: '#555' });
  s += T(250, 190, 'Infuser :', { s: 9, b: 1 }) + T(250, 202, '1 c. à café', { s: 8, c: '#555' }) + T(250, 213, 'pour 250 ml', { s: 8, c: '#555' }) + T(250, 224, '90 °C, 5–10 min', { s: 8, c: '#555' });
  return s + '</svg>';
};

Object.assign(Views, {
  tisanesGuide() {
    const G = TIS_GUIDE, li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
    const tbl = (head, rows) => `<div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr>${head.map(h => `<th style="text-align:left">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td style="text-align:left">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const plants = TISANES.map(t => {
      const c = Logic.byId(t.id); const nom = t.nom || (c ? c.nom : t.id), em = c ? c.emoji : '🌿';
      const mois = c && c.re ? c.re.map(m => MOIS_NOMS[m - 1].slice(0, 3)).join(', ') : '';
      return `<details><summary>${em} ${esc(nom)}</summary>
        <p class="small"><b>Partie utilisée :</b> ${esc(t.partie)}${mois ? ` · <b>Récolte :</b> ${esc(mois)}` : ''}<br><b>Goût :</b> ${esc(t.gout)}</p>
        <p class="small"><b>Comment récolter :</b> ${esc(t.recolte)}</p>
        <p class="small"><b>Séchage :</b> ${esc(t.sechage)}</p>
        <p class="small"><b>Préparation :</b> ${esc(t.dose)}, infusion ${esc(t.temps)}.</p>
        <p class="small"><b>S’associe avec :</b> ${esc(t.melanges.join(', '))}</p>
        <p class="small muted">⚠️ ${esc(t.precautions)}</p>
        ${c ? `<div class="btn-row"><button class="btn small" data-act="fiche" data-id="${esc(c.id)}">📗 Fiche de culture</button></div>` : ''}</details>`;
    }).join('');
    return `<p class="small">${esc(G.intro)}</p>
      <h2>🌿 Règles de récolte</h2><ul class="tip-list">${li(G.regles)}</ul>
      <h2>☀️ Sécher</h2><figure class="schema">${Schemas.tisaneSechage2d()}</figure>${tbl(['Méthode', 'Comment', 'Pour'], G.sechage)}<p class="small">${esc(G.test)}</p>
      <h2>🫙 Conserver</h2><ul class="tip-list">${li(G.stockage)}</ul>
      <h2>🍵 Préparer</h2><p class="small">${esc(G.dosage)}</p>${tbl(['Méthode', 'Comment', 'Pour'], G.methodes)}
      <h2>🌱 Les plantes, une par une</h2>${plants}
      <h2>📖 Recettes et mélanges</h2>${G.recettes.map(r => `<div class="card"><strong>${r.emoji} ${esc(r.nom)}</strong><p class="small"><b>Ingrédients :</b> ${esc(r.ingr)}</p><p class="small">${esc(r.prep)}</p></div>`).join('')}
      <p class="small muted">Ces usages sont traditionnels et ne remplacent pas un avis médical. Plantes à ne pas cueillir sans les identifier avec certitude.</p>`;
  }
});

(() => {
  SAVOIR.SUBS_G.push(['tis', '🍵 Tisanes et infusions']);
  SAVOIR.TITLES.tis = 'Tisanes et infusions';
  SAVOIR.BODY_G.tis = function () { return Views.tisanesGuide(); };
})();
