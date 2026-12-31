/* Création d'une fiche depuis internet (Wikipédia, en ligne uniquement) : nom, famille, type, mois, écarts, description.
   Tout est pré-rempli dans le formulaire puis relu et corrigé par la personne : les données automatiques sont des estimations. */
const WebFiche = (() => {
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const MN = MOIS.map(norm);
  const monthsIn = frag => {
    const f = norm(frag), out = new Set(), re = new RegExp('(' + MN.join('|') + ')(?:\\s*(?:a|au|-|–|jusqu\'a|jusqu\'en|jusqu\'au)\\s*(?:fin\\s+)?(' + MN.join('|') + '))?', 'g'); let m;
    while ((m = re.exec(f))) { const a = MN.indexOf(m[1]) + 1; if (m[2]) { let b = MN.indexOf(m[2]) + 1, k = a; for (let i = 0; i < 12; i++) { out.add(k); if (k === b) break; k = k % 12 + 1; } } else out.add(a); }
    return [...out];
  };
  /** Analyse un texte d'article : renvoie les champs que l'on peut raisonnablement en déduire. */
  function parse(text, title) {
    const t = String(text || ''), sents = t.split(/(?<=[.!?])\s+|\n+/), info = { nomWeb: title || '', sa: [], st: [], pl: [], re: [], ta: [] };
    const fam = /famille\s+(?:des?\s+|d['’]\s*)?([A-ZÉ][a-zéèêàç]+(?:acées|ées))/.exec(t); if (fam) info.famille = fam[1];
    const low = norm(t.slice(0, 4000));
    const arbre = /\b(arbre|arbuste|arbrisseau)\b/.test(low), fruit = /\b(fruit|fruitier|baie|comestible)\b/.test(low), orne = /(ornement|fleur|floraison|jardin d'agrement)/.test(low), arom = /(aromatique|condiment|epice|infusion|medicinal)/.test(low), leg = /(potager|legume|cultive pour (?:ses )?(?:feuilles|racines|fruits|graines))/.test(low);
    info.cat = arbre && fruit ? 'fruit' : leg ? 'legume' : arom ? 'aromatique' : orne ? 'compagne' : arbre ? 'fruit' : 'legume';
    const kind = n => /\b(semis|semer|seme|semee|semez|semes)\b/.test(n) ? 'sem' : /(plantation|planter|plante en|repiqu|mise en terre|se plante)/.test(n) ? 'pl' : /(recolt|cueill|floraison|fleurit|fleurissent|fructification|maturite|mur en)/.test(n) ? 're' : /\btaille/.test(n) ? 'ta' : null;
    const ABRI = /(sous abri|sous serre|chassis|interieur|en godet)/, TERRE = /(pleine terre|en place|directement|en terre)/;
    for (const s of sents) {
      const ns = norm(s), sk = kind(ns); if (!monthsIn(s).length) continue;
      for (const cl of s.split(/,| ou |;| puis /)) {
        const mo = monthsIn(cl); if (!mo.length) continue;
        const n = norm(cl), k = kind(n) || sk; if (!k) continue;
        if (k === 'sem') (ABRI.test(n) || (ABRI.test(ns) && !TERRE.test(n)) ? info.sa : info.st).push(...mo); else info[k].push(...mo);
      }
    }
    for (const k of ['sa', 'st', 'pl', 're', 'ta']) info[k] = [...new Set(info[k])].sort((a, b) => a - b);
    const sp = /(?:espac|distance|ecart)[^.]{0,60}?(\d{1,3})(?:\s*(?:a|-|–)\s*(\d{1,3}))?\s*(cm|m)\b/i.exec(norm(t));
    if (sp) { const v = Number(sp[2] || sp[1]) * (sp[3] === 'm' ? 100 : 1); if (v >= 2 && v <= 500) info.p = v; }
    const h = /(?:hauteur|atteint|atteindre|mesure)[^.]{0,50}?(\d+(?:[.,]\d+)?)\s*(?:a\s*(\d+(?:[.,]\d+)?)\s*)?m\b/i.exec(norm(t)); if (h) info.h = Number((h[2] || h[1]).replace(',', '.'));
    info.desc = (t.split(/\n{1,}/)[0] || '').slice(0, 450);
    const sect = sents.filter(s => /(culture|cultiv|exposition|sol |arros|taille)/i.test(norm(s)) && s.length < 260).slice(0, 3).join(' ');
    info.conseil = ((info.desc ? info.desc + ' ' : '') + (sect ? '\n' + sect : '')).slice(0, 590);
    return info;
  }
  const API = 'https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=extracts&explaintext=1&exlimit=1&gsrsearch=';
  async function lookup(nom, kind) {
    const q = encodeURIComponent(String(nom).trim() + (kind === 'fruit' ? ' arbre fruitier' : ' plante'));
    const ac = typeof AbortController === 'function' ? new AbortController() : null, to = ac && setTimeout(() => ac.abort(), 9000);
    try {
      const r = await fetch(API + q, ac ? { signal: ac.signal } : undefined); if (!r.ok) throw new Error('http ' + r.status);
      const j = await r.json(), pg = j.query && Object.values(j.query.pages || {})[0];
      if (!pg || !pg.extract) return null;
      return Object.assign(parse(pg.extract, pg.title), { url: 'https://fr.wikipedia.org/wiki/' + encodeURIComponent(String(pg.title).replace(/ /g, '_')) });
    } finally { if (to) clearTimeout(to); }
  }
  /** Remplit les champs vides (ou tous) du formulaire ouvert. */
  function apply(form, info, fruit) {
    const el = form.elements, set = (n, v) => { if (el[n] && v !== undefined && v !== '' && !String(el[n].value).trim()) el[n].value = v; };
    const months = (n, arr) => { if (arr && arr.length) form.querySelectorAll(`input[name="${n}"]`).forEach(i => { if (arr.includes(Number(i.value))) i.checked = true; }); };
    set('famille', info.famille);
    if (fruit) { set('h', info.h); months('pl', info.pl); months('re', info.re); months('ta', info.ta); }
    else { if (el.cat && !el.cat.dataset.touched) el.cat.value = info.cat === 'fruit' ? 'legume' : info.cat; months('sa', info.sa); months('st', info.st); months('pl', info.pl); months('re', info.re); set('p', info.p); }
    const src = `\n(Source : Wikipédia « ${info.nomWeb} » — informations automatiques à vérifier.)`;
    if (el.conseil && !String(el.conseil.value).trim()) el.conseil.value = (info.conseil + src).slice(0, 600);
  }
  return { parse, lookup, apply, monthsIn };
})();
