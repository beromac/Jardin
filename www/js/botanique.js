/* Planches botaniques illustrées (dessins originaux générés en SVG) : la plante entière, puis 1) la fleur, 2) le fruit ou
   la graine, 3) la feuille. Chaque plante est décrite par quelques traits (port, feuille, fleur, fruit, couleurs) dans
   botanique-data.js ; le dessin est schématique : il aide à reconnaître le type de plante, il ne remplace pas une flore. */
const Botanique = (() => {
  const f = n => Math.round(n * 10) / 10;
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rngOf = id => { let a = hash(id); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const COL = { w: '#fbfaf2', y: '#f2c831', o: '#ee8a2c', r: '#cf3a35', p: '#e58aaa', m: '#b04f9a', v: '#8059b8', b: '#5f86d6', g: '#b9cf6a', k: '#2c2433', n: '#8a5a34', c: '#f3e6b8', l: '#b9a4dc' };
  const dk = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = x => Math.max(0, Math.min(255, Math.round(x * k))).toString(16).padStart(2, '0'); return '#' + c(n >> 16) + c((n >> 8) & 255) + c(n & 255); };
  const INK = '#3d3a31';
  let JR = () => 0.5; /* aléa déterministe de la planche en cours */
  const pt = (a) => a.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
  const qb = (P0, C, P1, t) => [(1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P1[0], (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P1[1]];
  const ang = (P0, C, P1, t) => { const dx = 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P1[0] - C[0]), dy = 2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P1[1] - C[1]); return Math.atan2(dx, -dy) * 180 / Math.PI; };
  const G = (tr, body) => `<g transform="${tr}">${body}</g>`;
  const at = (x, y, a, s, body) => G(`translate(${f(x)} ${f(y)}) rotate(${f(a || 0)}) scale(${f(s == null ? 1 : s)})`, body);
  const circ = (x, y, r, fill, st) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${st || dk(fill[0] === '#' ? fill : '#888888', 0.55)}" stroke-width=".6"/>` + (r > 3.2 && fill[0] === '#' ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#sh)"/>` : '');
  const ell = (x, y, rx, ry, fill, rot, st) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${st || dk(fill, 0.55)}" stroke-width=".6" transform="rotate(${f(rot || 0)} ${f(x)} ${f(y)})"/>` + (Math.min(rx, ry) > 2.6 ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#sh)" transform="rotate(${f(rot || 0)} ${f(x)} ${f(y)})"/>` : '');
  const ellr = (cx, cy, rx, ry, fill, rot, st) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${st || dk(fill, 0.55)}" stroke-width=".6" transform="rotate(${f(rot || 0)})"/>` + `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#sh)" transform="rotate(${f(rot || 0)})"/>`;
  const line = (x0, y0, x1, y1, col, w) => `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}" stroke="${col || '#5a7a3a'}" stroke-width="${w || 1}" stroke-linecap="round"/>`;
  const path = (d, fill, st, w) => `<path d="${d}" fill="${fill || 'none'}" stroke="${st || INK}" stroke-width="${w || 0.8}" stroke-linejoin="round" stroke-linecap="round"/>`;

  /* ---------- feuilles ---------- */
  const TONES = { g: ['#a6c785', '#5f8f4c'], s: ['#bccbb6', '#86a08c'], d: ['#7aa65f', '#3f6f3f'] };
  const HW = {
    l: t => 0.20 * Math.sin(Math.PI * Math.pow(t, 0.75)), o: t => 0.34 * Math.sin(Math.PI * Math.pow(t, 0.85)),
    d: t => 0.31 * Math.sin(Math.PI * Math.pow(t, 0.7)) + 0.04 * ((t * 15) % 1), c: t => 0.50 * Math.sin(Math.PI * Math.pow(t, 0.55)),
    b: t => 0.30 * Math.sin(Math.PI * t) * (1 + 0.5 * Math.sin(t * 5.5 * Math.PI)), n: t => 0.04 * Math.sin(Math.PI * Math.pow(t, 0.5)),
    w: t => 0.07 * Math.sin(Math.PI * Math.pow(t, 0.6))
  };
  function simpleLeaf(type, L, tone, wide) {
    const hw = HW[type] || HW.l, ws = wide || 1, bend = (JR() - 0.5) * 0.34, asym = 0.9 + JR() * 0.2, ph = JR() * 6, tn = TONES[tone] || TONES.g;
    const bx = t => bend * L * t * t, wob = t => 1 + 0.05 * Math.sin(t * 17 + ph);
    const R = [], Lf = [], mid = [];
    for (let i = 0; i <= 22; i++) { const t = i / 22, w = hw(t) * L * ws * wob(t); R.push([bx(t) + w * asym, -t * L]); Lf.push([bx(t) - w / asym, -t * L]); mid.push([bx(t), -t * L]); }
    const full = (type === 'c' ? [[0, -0.07 * L]] : []).concat(R, Lf.slice().reverse()), half = Lf.concat(mid.slice().reverse());
    let v = '';
    if (type !== 'n') for (let k = 1; k <= 8; k++) { const t = k / 9, i = Math.round(t * 22), j = Math.min(22, i + 3), m = mid[i]; v += `<line x1="${f(m[0])}" y1="${f(m[1])}" x2="${f((R[j][0] + m[0]) / 2 + (R[j][0] - m[0]) * 0.32)}" y2="${f(R[j][1])}"/><line x1="${f(m[0])}" y1="${f(m[1])}" x2="${f((Lf[j][0] + m[0]) / 2 + (Lf[j][0] - m[0]) * 0.32)}" y2="${f(Lf[j][1])}"/>`; }
    return `<polygon points="${pt(full)}" fill="${tn[0]}" fill-opacity=".9" stroke="${INK}" stroke-width=".6" stroke-linejoin="round"/><polygon points="${pt(half)}" fill="${tn[1]}" fill-opacity=".22"/><polygon points="${pt(half)}" fill="url(#hx)" opacity=".75"/><g stroke="${INK}" stroke-width=".32" opacity=".7" fill="none"><polyline points="${pt(mid)}" stroke-width=".7"/>${v}</g>`;
  }
  function polar(L, R, a0, a1, tone, n) { const p = [[0, 0]]; for (let i = 0; i <= 30; i++) { const u = -1 + 2 * i / 30, a = (a0 + (a1 - a0) * (u + 1) / 2) * Math.PI / 180; const r = R(u) * L; p.push([r * Math.sin(a), -r * Math.cos(a)]); } const tn = TONES[tone] || TONES.g; let v = ''; for (let k = -2; k <= 2; k++) { const a = k * 32 * Math.PI / 180; v += line(0, 0, L * 0.85 * Math.sin(a), -L * 0.85 * Math.cos(a), dk(tn[1], 0.8), 0.5); } return `<polygon points="${pt(p)}" fill="${tn[0]}" stroke="${INK}" stroke-width=".8" stroke-linejoin="round"/><polygon points="${pt(p.filter((q, i) => i === 0 || q[0] <= 0))}" fill="url(#hx)" opacity=".75"/>${v}`; }
  function leaf(type, L, tone) {
    const tn = TONES[tone] || TONES.g;
    switch (type) {
      case 'p': case 'q': {
        const fine = type === 'q', pairs = fine ? 7 : 4;
        let s = line(0, 0, 0, -L, tn[1], 1.2);
        for (let i = 1; i <= pairs; i++) { const t = i / (pairs + 0.6), sz = L * (fine ? 0.24 : 0.34) * (1.15 - t * 0.55);
          for (const sd of [-1, 1]) {
            if (fine) { for (let k = -1; k <= 1; k++) s += line(0, -t * L, sd * sz * Math.cos(k * 0.5 + 0.25) , -t * L - sz * Math.sin(k * 0.5 + 0.1) * 0.9, tn[1], 0.7); }
            else s += at(0, -t * L, sd * 62, 1, simpleLeaf('o', sz, tone, 0.8));
          } }
        return s + (fine ? '' : at(0, -L, 0, 1, simpleLeaf('o', L * 0.3, tone, 0.8)));
      }
      case 't': { return line(0, 0, 0, -L * 0.3, tn[1], 1) + at(0, -L * 0.3, 0, 1, simpleLeaf('o', L * 0.55, tone, 0.9)) + at(0, -L * 0.3, -48, 1, simpleLeaf('o', L * 0.5, tone, 0.9)) + at(0, -L * 0.3, 48, 1, simpleLeaf('o', L * 0.5, tone, 0.9)); }
      case 'm': return line(0, 0, 0, -L * 0.25, tn[1], 1.1) + at(0, -L * 0.2, 0, 1, polar(L * 0.82, u => 0.68 + 0.32 * Math.cos(3.5 * Math.PI * u), -80, 80, tone));
      case 'f': return line(0, 0, 0, -L * 0.3, tn[1], 1.1) + at(0, -L * 0.25, 0, 1, polar(L * 0.75, u => 1 - 0.14 * Math.exp(-Math.pow(u * 6, 2)), -75, 75, tone));
      case 'r': return line(0, 0, 0, -L * 0.35, tn[1], 1.1) + at(0, -L * 0.35, 0, 1, polar(L * 0.5, () => 1, -178, 178, tone));
      case 'a': { let s = line(0, 0, 0, -L, '#7a5a3a', 1.4); for (let i = 1; i <= 14; i++) { const y = -L * i / 15, l = L * 0.2; s += line(0, y, l, y - l * 0.5, '#3f7a42', 1) + line(0, y, -l, y - l * 0.5, '#3f7a42', 1); } return s; }
      default: return simpleLeaf(type, L, tone, type === 'o' ? 1 : 1);
    }
  }
  const leafAt = (x, y, a, type, L, tone, petiole) => (a += (JR() - 0.5) * 16, L *= 0.88 + JR() * 0.26, at(x, y, a, 1, (petiole ? line(0, 0, 0, -petiole, (TONES[tone] || TONES.g)[1], 1) + at(0, -petiole, 0, 1, leaf(type, L, tone)) : leaf(type, L, tone))));

  /* ---------- fleurs (dessinées autour de 0,0, rayon ≈ 38) ---------- */
  function flower(type, ck, big) {
    const c = COL[ck] || COL.w, d = dk(c, 0.62), s = type;
    let o = '';
    switch (s) {
      case 'S': for (let i = 0; i < 5; i++) o += ellr(0, -17, 9.5, 17, c, i * 72, d); o += circ(0, 0, 5.5, ck === 'y' ? '#d98a1a' : '#f2d14a') + (big ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return circ(9 * Math.sin(a), -9 * Math.cos(a), 1.4, '#c8a020'); }).join('') : ''); break;
      case 'R': for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; o += circ(14 * Math.sin(a), -14 * Math.cos(a), 14, c, d); } o += circ(0, 0, 7, '#f2d14a') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = i * Math.PI / 5; return circ(6 * Math.sin(a), -6 * Math.cos(a), 1.3, '#b8860b'); }).join(''); break;
      case 'C': { const n = ck === 'y' || ck === 'o' ? 22 : 14; for (let i = 0; i < n; i++) o += ellr(0, -20, ck === 'y' || ck === 'o' ? 3.4 : 4.6, 15, c, i * 360 / n, d); o += ck === 'p' ? circ(0, 0, 11, '#a8561e') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => circ(6.5 * Math.cos(i * 2.4) * (i % 3 ? 1 : 0.5), 6.5 * Math.sin(i * 2.4) * (i % 3 ? 1 : 0.5), 1.1, '#6a2c0c')).join('') : circ(0, 0, 9, ck === 'w' ? '#f0b82a' : '#d4881a') + (big ? [0, 1, 2, 3, 4, 5].map(i => circ(4 * Math.sin(i), -4 * Math.cos(i * 1.7), 1.1, '#9a6a10')).join('') : ''); if (ck === 'p') o = o.replace(/rotate\((\d+(\.\d)?)/g, 'rotate($1'); break; }
      case 'U': { for (let i = 0; i < 13; i++) { const a = (-75 + i * 12.5) * Math.PI / 180, x = 30 * Math.sin(a), y = -30 * Math.cos(a) + 6; o += line(0, 8, x, y, '#6b8a45', 0.8); for (let k = 0; k < 5; k++) o += circ(x + 2.6 * Math.cos(k * 1.3), y + 2.6 * Math.sin(k * 1.3), 2, c, d); } o += line(0, 8, 0, 38, '#6b8a45', 1.6); break; }
      case 'Y': { [[-20, -8], [0, -20], [20, -8], [-11, 8], [11, 8]].forEach(([x, y]) => { o += line(0, 30, x, y, '#6b8a45', 0.9); for (let k = 0; k < 7; k++) o += circ(x + 5.5 * Math.cos(k * 0.9), y + 5.5 * Math.sin(k * 0.9), 3, c, d); o += circ(x, y, 2.4, '#e2b83a'); }); break; }
      case 'E': { o += line(0, 38, 0, -38, '#6b8a45', 1.6); for (let i = 0; i < 12; i++) { const y = 34 - i * 6.2, w = 7 - i * 0.28; o += ell(-w * 0.55, y, w * 0.6, 2.7, c, -25, d) + ell(w * 0.55, y - 2, w * 0.6, 2.7, c, 25, d); } o += ell(0, -38, 3, 4.5, c, 0, d); break; }
      case 'V': { o += line(0, 40, 0, -40, '#6b8a45', 1.8); [24, 0, -24].forEach(y => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; o += ell(9 * Math.sin(a), y + 2.4 * Math.cos(a), 4.6, 2.4, c, a * 57 + 90, d); } }); break; }
      case 'L': o += path('M-22 22 C-14 18 -8 10 -2 2 L8 8 C0 18 -10 26 -22 26Z', c, d) + path('M-4 2 C-2 -16 18 -18 24 -6 C16 -8 8 -4 6 6Z', c, d) + path('M2 6 C10 6 20 10 24 20 C16 22 6 18 -2 12Z', dk(c, 0.92), d) + path('M-26 22 L-18 26 L-20 34Z', '#5f9a4a', INK) + circ(14, -4, 1.4, '#7a4a1a') + line(2, 2, 16, -5, '#7a4a1a', 0.8); break;
      case 'B': o += path('M-4 -34 C-18 -30 -22 0 -20 14 L-14 18 L-8 14 L-2 18 L4 14 L10 18 L16 14 C18 -4 12 -28 6 -34Z', c, d) + path('M-6 -34 C-6 -40 6 -40 6 -34Z', '#5f9a4a', INK) + line(0, 14, 0, 26, '#8a6a3a', 0.9) + circ(0, 27, 1.6, '#c8a020') + [-1, 0, 1].map(k => line(k * 7, -30, k * 7 + k * 3, 12, dk(c, 0.75), 0.6)).join(''); break;
      case 'P': o += path('M0 -2 C-24 -6 -26 -34 0 -38 C26 -34 24 -6 0 -2Z', c, d) + ell(-14, 6, 8, 16, dk(c, 0.94), -30, d) + ell(14, 6, 8, 16, dk(c, 0.94), 30, d) + path('M-8 12 C-6 30 6 30 8 12 C4 18 -4 18 -8 12Z', dk(c, 0.86), d) + line(0, -34, 0, -10, dk(c, 0.7), 0.6) + path('M-3 28 L3 28 L0 38Z', '#5f9a4a', INK); break;
      case 'O': for (let i = 0; i < 4; i++) { const a = (i * 90 + 45) * Math.PI / 180; o += circ(13 * Math.sin(a), -13 * Math.cos(a), 17, c, d); } o += circ(0, 0, 5, '#2b2b2b') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return circ(10 * Math.sin(a), -10 * Math.cos(a), 1.2, '#222'); }).join(''); break;
      case 'K': { o += path('M0 -38 C10 -20 -8 10 6 36', 'none', '#7a5a3a', 1.2); for (let i = 0; i < 16; i++) { const t = i / 15, x = 3 * Math.sin(t * 6) + 1, y = -34 + t * 68; o += ell(x - 2.4, y, 4.2, 2.5, c, -30, d) + ell(x + 2.4, y + 2, 4.2, 2.5, c, 30, d); } break; }
      case 'N': o += ell(0, 4, 12, 17, c, 0, d) + [0, 1, 2, 3, 4].map(i => path(`M-11 ${-8 + i * 7} Q0 ${-2 + i * 7} 11 ${-8 + i * 7}`, 'none', d, 0.7)).join('') + [-1, 0, 1].map(k => line(k * 8, -12, k * 11, -34, '#3f7a42', 1.2)).join(''); break;
      case 'T': { for (let i = 0; i < 34; i++) { const a = (-80 + i * 160 / 33) * Math.PI / 180, r = 26 + (i % 3) * 3; o += line(0, 4, r * Math.sin(a), 4 - r * Math.cos(a), c, 1.4) + circ(r * Math.sin(a), 4 - r * Math.cos(a), 1, dk(c, 0.8)); } o += path('M-17 6 C-20 26 20 26 17 6Z', '#6f9a4a', INK) + [-12, -6, 0, 6, 12].map(x => path(`M${x} 8 L${x * 1.1} 24`, 'none', '#355a2a', 0.8)).join('') + [-14, -7, 0, 7, 14].map(x => line(x, 6, x * 1.3, -1, '#355a2a', 0.9)).join(''); break; }
      case 'F': default: { const br = (x, y, a, l, dpt) => { const x2 = x + l * Math.sin(a), y2 = y - l * Math.cos(a); o += line(x, y, x2, y2, '#6b8a45', 0.8); if (dpt === 0) { for (let k = 0; k < 4; k++) o += circ(x2 + 2.4 * Math.cos(k * 1.7), y2 + 2.4 * Math.sin(k * 1.7), 2.2, c, d); } else { br(x2, y2, a - 0.5, l * 0.62, dpt - 1); br(x2, y2, a + 0.5, l * 0.62, dpt - 1); } }; br(0, 38, 0, 34, 2); break; }
    }
    return o;
  }

  /* détail agrandi : fleurette isolée (composées, ombelles, épis…) ou coupe longitudinale de la fleur */
  function detail(type, ck) {
    const c = COL[ck] || COL.w, d = dk(c, 0.6), tube = dk(c, 0.92);
    if ('CT'.includes(type)) { /* fleuron ligulé + fleuron tubulé */
      return path('M-24 26 C-30 4 -28 -18 -20 -30 C-14 -18 -14 6 -16 26Z', c, d) + [-22, -19, -16, -13].map(x => line(x + 2, 24, x + 4, -24, d, 0.4)).join('')
        + path('M8 30 L8 -6 C2 -10 -2 -16 0 -22 L8 -14 L16 -22 C18 -16 14 -10 8 -6Z', ck === 'y' || ck === 'o' ? '#e8a83a' : '#f1c040', d) + [4, 8, 12].map(x => line(x, -10, x, -28, '#7a5a1a', 0.7)).join('') + path('M2 30 L14 30 L11 38 L5 38Z', '#9cba68', INK);
    }
    if ('UYFEVN'.includes(type) || type === 'K') { /* fleurette à 5 lobes + étamines */
      let o = path('M-5 36 L-4 6 L4 6 L5 36Z', tube, d) + path('M-4 6 C-16 0 -20 -12 -12 -20 C-8 -14 -4 -8 0 -8 C4 -8 8 -14 12 -20 C20 -12 16 0 4 6Z', c, d) + path('M-6 36 L6 36 L4 28 L-4 28Z', '#9cba68', INK);
      for (const k of [-10, -4, 2, 8]) o += line(k * 0.6, 4, k * 1.6, -22, '#6a5a2a', 0.6) + ell(k * 1.6, -24, 2.2, 3, '#d9b43a', 0);
      return o + line(0, 6, 0, -30, '#6a8a3a', 0.8) + circ(0, -31, 1.8, '#6a8a3a');
    }
    /* coupe longitudinale */
    let o = path('M-8 36 L-8 18 C-30 8 -34 -14 -24 -30 C-14 -22 -8 -8 -4 6Z', c, d) + path('M8 36 L8 18 C30 8 34 -14 24 -30 C14 -22 8 -8 4 6Z', c, d) + path('M-8 36 L8 36 L6 28 L-6 28Z', '#9cba68', INK) + path('M-4 6 C-6 14 -6 24 -4 28 L4 28 C6 24 6 14 4 6Z', '#cde29a', INK, 0.5);
    o += ell(0, 22, 4.4, 6, '#a8c860', 0) + line(0, 16, 0, -26, '#6a8a3a', 1) + circ(0, -28, 2.4, '#7a9a3a');
    for (const k of [-14, -8, 8, 14]) o += path(`M${k * 0.5} 14 C${k * 0.7} -4 ${k * 1.1} -14 ${k} -20`, 'none', '#6a5a2a', 0.6) + ell(k, -22, 2.4, 3.4, '#d9b43a', k * 3);
    return o + [-16, -10, 10, 16].map(x => line(x, -4, x * 0.7, 20, dk(c, 0.75), 0.4)).join('');
  }

  /* ---------- fruits et graines ---------- */
  function fruit(type, fk, ctx) {
    const c = COL[fk] || { b: COL.k, r: COL.r }[type] || COL.r, d = dk(c, 0.55), id = ctx.id || '';
    let o = '';
    switch (type) {
      case 'b': for (let i = 0; i < 6; i++) { const x = [-16, 2, 18, -8, 10, 0][i], y = [-8, -20, -6, 10, 12, 28][i]; o += line(0, -34, x, y - 8, '#6b8a45', 0.9) + circ(x, y, 8.5, c, d) + circ(x - 2.5, y - 3, 2, 'rgba(255,255,255,.7)', 'none'); } o += circ(24, 28, 9, c, d) + circ(24, 28, 5, '#f4ecd0', d) + [0, 1, 2].map(i => circ(23 + i * 2, 27 + (i % 2) * 2, 0.9, '#6b4a22')).join(''); break;
      case 'q': if (/fraisier/.test(id)) { o += path('M0 -8 C-22 -10 -26 14 0 36 C26 14 22 -10 0 -8Z', c, d) + [[-9, 4], [0, 0], [9, 4], [-12, 14], [-4, 12], [5, 13], [12, 14], [-6, 24], [4, 24], [0, 32]].map(([x, y]) => ell(x, y, 1, 1.6, '#f3d98a', 0)).join('') + path('M0 -8 L-12 -16 L-5 -10 L0 -20 L5 -10 L12 -16Z', '#5f9a4a', INK) + line(0, -20, 4, -34, '#6b8a45', 1.2); } else { for (let r = 0; r < 5; r++) for (let k = 0; k <= r + 1; k++) o += circ((k - (r + 1) / 2) * 8.4, -12 + r * 8, 4.4, c, d); o += line(0, -12, 0, -34, '#6b8a45', 1.3) + path('M-10 -12 L0 -18 L10 -12 L0 -14Z', '#5f9a4a', INK); } break;
      case 'd': o += line(-4, -34, -14, -12, '#6b8a45', 1) + circ(-14, 4, 16, c, d) + path('M-14 -12 C-16 -4 -16 10 -14 20', 'none', dk(c, 0.7), 0.8) + circ(-18, -2, 3, 'rgba(255,255,255,.6)', 'none') + circ(18, 14, 15, c, d) + ell(18, 14, 6, 8.5, '#d9bd8a', 15, '#8a6a3a') + path('M18 -2 C14 6 14 22 18 30', 'none', '#7a5a2a', 0.5) + path('M-4 -34 C6 -40 16 -32 8 -26 C2 -28 -2 -30 -4 -34Z', '#6aa24a', INK); break;
      case 'a': { const pap = ctx.pappus; for (let i = 0; i < 4; i++) { const x = -24 + i * 16, y = 8 + (i % 2) * 6; if (pap) { o += line(x, y, x, y - 18, '#8a7a4a', 0.8); for (let k = -5; k <= 5; k++) o += line(x, y - 18, x + k * 2.6, y - 36 - Math.abs(k) * -0.6, '#d8d2b8', 0.6); o += ell(x, y + 8, 2.6, 8, '#a8884a', 0); } else { o += ell(x, y, 5.2, 13, '#b8964e', (i - 1.5) * 8) + [-2, 0, 2].map(k => line(x + k * 1.2, y - 10, x + k * 1.2, y + 10, '#7a5e2a', 0.5)).join(''); } } break; }
      case 'c': o += path('M-4 30 C-26 24 -22 -22 -2 -30 C20 -22 22 24 -4 30Z', '#b8c870', d) + [0, 1, 2, 3, 4].map(i => path(`M${-24 + i * 4} -18 L${-26 + i * 6} 28`, 'none', dk('#b8c870', 0.7), 0.5)).join('') + path('M-12 30 L-4 36 L4 30 L12 34 L2 26Z', '#5f9a4a', INK) + path('M16 -2 L26 -22 L34 4 L24 6Z', '#a78a52', d) + [0, 1, 2, 3, 4, 5].map(i => circ(18 + (i % 3) * 5, 14 + Math.floor(i / 3) * 6, 2, '#5a3a1a')).join(''); break;
      case 'g': o += path('M-30 -26 C-6 -34 22 -14 30 20 C32 28 24 28 22 22 C16 -2 -8 -18 -30 -18Z', '#9fbf5a', d, 1) + [0, 1, 2, 3, 4].map(i => circ(-18 + i * 11, -18 + i * 4 + (i > 2 ? i * 2 : 0), 3, '#7aa040', 'none')).join('') + path('M-30 -4 C-6 -8 22 8 30 40 C32 46 22 46 20 40', 'none', 'none') + path('M-30 4 C-8 0 14 14 22 40 L16 42 C10 22 -10 10 -30 12Z', '#e8dca8', '#8a7a3a', 0.7) + [0, 1, 2, 3].map(i => ell(-18 + i * 10, 6 + i * 4, 4.4, 3, '#a8522a', 8 * i)).join(''); break;
      case 'n': if (/chene/.test(id)) { o += ell(0, 4, 11, 18, '#b88a3e', 0) + path('M-14 -12 C-14 -26 14 -26 14 -12 C14 -4 -14 -4 -14 -12Z', '#8a6a32', INK) + [-10, -5, 0, 5, 10].map(x => line(x, -14, x, -6, '#5a4018', 0.6)).join('') + path('M0 -22 L0 -36', 'none', '#6b4a22', 1.6) + circ(-24, 22, 3, '#b88a3e') ; } else if (/chataignier/.test(id)) { o += circ(0, 4, 22, '#8aa040', d); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = 6 + (i % 5) * 3.2; o += line(r * Math.cos(a), 4 + r * Math.sin(a), (r + 7) * Math.cos(a), 4 + (r + 7) * Math.sin(a), '#6a5a2a', 0.7); } o += ell(-26, 28, 7, 6, '#7a3a1a', 10); } else if (/noyer/.test(id)) { o += circ(-8, 0, 20, '#8fb04c', d) + circ(18, 22, 12, '#c8a46a', '#7a5a2a') + path('M18 10 C14 18 14 26 18 34', 'none', '#7a5a2a', 0.8); } else { o += circ(0, 6, 16, '#b88a3e', d) + path('M-16 4 C-14 -16 14 -16 16 4Z', '#8a6a32', INK) + line(0, -12, 0, -34, '#6b4a22', 1.4); } break;
      case 's': if (/bourse/.test(id)) { for (let i = 0; i < 3; i++) { o += path(`M${-22 + i * 22} 14 L${-14 + i * 22} -6 L${-6 + i * 22} 14Z`, '#b9cf6a', d) + line(-14 + i * 22, 14, -14 + i * 22, 30, '#6b8a45', 1); } } else { for (let i = 0; i < 4; i++) { const x = -22 + i * 14; o += path(`M${x} 30 C${x - 3} 4 ${x + 3} -14 ${x + 1} -34`, 'none', '#7aa040', 3.6) + line(x - 1, 20, x + 0.8, -24, '#cfe090', 1); } o += ell(26, 22, 2.4, 3.2, '#6a3a1a') + ell(30, 12, 2.4, 3.2, '#6a3a1a'); } break;
      case 'm': for (let i = 0; i < 3; i++) { const x = -22 + i * 22, y = 4 + (i % 2) * 8; o += ell(x, y, 5, 15, '#d8c47a', i * 14 - 14) + ell(x - 4, y - 10, 5, 4, '#a8844a', 0) + line(x, y - 12, x, y + 12, '#a8844a', 0.5); } break;
      case 'k': if (/houblon/.test(id)) { for (let i = 0; i < 6; i++) o += ell(0, 18 - i * 8, 17 - Math.abs(i - 2) * 2.2, 8, '#bdd06a', 0, d); o += line(0, -30, 0, -40, '#6b8a45', 1.4); } else { const long = /epicea/.test(id), w = long ? 11 : 15, h = long ? 34 : /cypres/.test(id) ? 20 : 26; o += ell(0, 4, w, h, '#a8743a', 0, '#5a3a1a'); for (let r = -3; r <= 3; r++) for (let k = -1; k <= 1; k++) o += path(`M${k * w * 0.62 - w * 0.34} ${4 + r * h * 0.27} q${w * 0.34} ${h * 0.14} ${w * 0.68} 0`, 'none', '#4a2e12', 0.8); o += line(0, 4 - h, 0, -42, '#6b4a22', 1.6); } break;
      case 'e': if (/mais/.test(id)) { o += path('M-8 -26 C-18 -4 -14 28 0 38 C14 28 18 -4 8 -26Z', '#f0c43a', d) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => [0, 1, 2, 3].map(k => `<rect x="${f(-9 + k * 4.6)}" y="${f(-22 + i * 7)}" width="3.4" height="5.4" rx="1.4" fill="#f7d65a" stroke="#b8901a" stroke-width=".4"/>`).join('')).join('') + path('M-18 40 C-26 8 -16 -10 -4 -26 C-8 0 -6 26 0 40Z', '#8fb04c', INK) + path('M18 40 C26 8 16 -10 4 -26 C8 0 6 26 0 40Z', '#7fa03c', INK); } else if (/avoine/.test(id)) { o += line(0, 40, 0, -30, '#a89a4a', 1.2); for (let i = 0; i < 8; i++) { const a = (-70 + i * 20) * Math.PI / 180, x = 26 * Math.sin(a), y = -24 + 22 * (1 - Math.cos(a)) + (i % 2) * 6; o += line(0, -30, x, y, '#a89a4a', 0.7) + ell(x, y + 5, 3.6, 8, '#e0cf8a', 0) + line(x, y + 8, x + 2, y + 20, '#a89a4a', 0.5); } } else { o += line(0, 40, 0, -30, '#a89a4a', 1.4); for (let i = 0; i < 9; i++) { const y = 28 - i * 6.6; o += ell(-5, y, 3.2, 6.5, '#d8c47a', -18) + ell(5, y - 3, 3.2, 6.5, '#d8c47a', 18); o += line(-6, y - 5, -20, y - 36, '#b8a45a', 0.6) + line(6, y - 8, 20, y - 38, '#b8a45a', 0.6); } } break;
      case 'f': o += path('M-4 -30 C-26 -20 -20 20 0 32 C20 20 14 -20 -4 -30Z', '#7a4a7a', d) + path('M14 14 C26 4 40 14 38 28 C34 36 22 36 16 30 C12 24 12 18 14 14Z', '#c8584a', d, 0.6) + [0, 1, 2, 3, 4, 5, 6].map(i => circ(18 + (i % 4) * 5, 16 + Math.floor(i / 4) * 8 + (i % 2) * 2, 1.5, '#f0d078', 'none')).join('') + line(-4, -30, 0, -40, '#6b8a45', 1.6); break;
      case 'h': o += path('M0 34 C-20 28 -18 -10 -4 -18 L4 -18 C18 -10 20 28 0 34Z', c, d) + path('M-6 -18 L-10 -26 L-2 -22 L0 -30 L2 -22 L10 -26 L6 -18Z', '#5a7a2a', INK) + circ(-24, 20, 2, '#2a2a2a', 'none') + path('M20 -4 C30 -6 36 4 34 14 C30 28 20 30 18 24Z', '#f0e0b0', d, 0.7) + [0, 1, 2, 3, 4].map(i => ell(24 + (i % 2) * 5, 4 + i * 4.5, 1.8, 2.6, '#c89a52', i * 20)).join(''); break;
      case 'z': o += path('M-30 8 C-30 -22 30 -22 30 8 C30 34 -30 34 -30 8Z', '#e8962a', d) + [-18, -9, 0, 9, 18].map(x => path(`M${x} -16 C${x * 1.3} 4 ${x * 1.3} 18 ${x} 28`, 'none', dk('#e8962a', 0.7), 0.8)).join('') + path('M-4 -18 L-2 -34 L6 -34 L4 -18Z', '#8a9a3a', INK); break;
      case 'x': { const ro = /curcuma|gingembre/.test(id) ? (/curcuma/.test(id) ? '#e0a02a' : '#d8b878') : /reglisse|raifort|radis|ginseng|valeriane|gentiane|rhodiola|harpago/.test(id) ? '#c8a878' : '#c8a070'; o += path('M-30 8 C-26 -6 -12 -8 -2 -2 C6 -8 16 -10 24 -2 C34 2 32 14 22 16 C14 18 8 14 2 18 C-8 20 -22 22 -30 8Z', ro, '#6a4a22', 1) + path('M-6 -2 C-8 -16 0 -24 4 -30 C10 -22 8 -10 4 -2Z', ro, '#6a4a22', 1) + [-24, -14, 8, 16].map((x, i) => path(`M${x} ${6 + (i % 2) * 2} q2 -6 6 -2`, 'none', '#6a4a22', 0.6)).join('') + [0, 1, 2, 3, 4, 5].map(i => line(-26 + i * 9, 16, -28 + i * 9 + (i % 2) * 6, 32, '#a88a5a', 0.6)).join('') + (/curcuma/.test(id) ? ell(14, 4, 5, 3, '#f0b02a', 0) : ''); break; }
      default: o += circ(0, 0, 14, c, d);
    }
    return o;
  }

  /* ---------- port : plante entière (zone 300 × 280, base en 150,268) ---------- */
  function ribbon(P0, C, P1, w0, w1, col) {
    const Lp = [], Rp = [], N = 16;
    for (let i = 0; i <= N; i++) { const t = i / N, p = qb(P0, C, P1, t), a = ang(P0, C, P1, t) * Math.PI / 180, w = (w0 + (w1 - w0) * t) / 2; Lp.push([p[0] - Math.cos(a) * w, p[1] - Math.sin(a) * w]); Rp.push([p[0] + Math.cos(a) * w, p[1] + Math.sin(a) * w]); }
    const all = Lp.concat(Rp.slice().reverse());
    return `<polygon points="${pt(all)}" fill="${col || '#8aa862'}" stroke="${INK}" stroke-width=".55" stroke-linejoin="round"/><polygon points="${pt(Lp.concat(Rp.slice().reverse().filter((q, i) => i % 1 === 0).map((q, i, a) => [(q[0] + Lp[Lp.length - 1 - i][0]) / 2, (q[1] + Lp[Lp.length - 1 - i][1]) / 2])))}" fill="url(#hx)" opacity=".6"/>`
      + [0.18, 0.36, 0.54, 0.72].map(t => { const p = qb(P0, C, P1, t), a = ang(P0, C, P1, t) * Math.PI / 180, w = (w0 + (w1 - w0) * t) / 2 + 0.8; return `<line x1="${f(p[0] - Math.cos(a) * w)}" y1="${f(p[1] - Math.sin(a) * w)}" x2="${f(p[0] + Math.cos(a) * w)}" y2="${f(p[1] + Math.sin(a) * w)}" stroke="${INK}" stroke-width=".5"/>`; }).join('');
  }
  function roots(x, y, thick) {
    let o = ''; const n = thick ? 3 : 9;
    for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * (thick ? 9 : 5.5), len = (thick ? 30 : 18) + (i % 3) * 5; o += path(`M${f(x + dx * 0.15)} ${y} q${f(dx * 0.5)} ${f(len * 0.5)} ${f(dx)} ${f(len)}`, 'none', '#7a6a44', thick ? 1.6 : 0.7) + path(`M${f(x + dx * 0.5)} ${f(y + len * 0.45)} q${f(dx * 0.4)} 4 ${f(dx * 0.9 + (i % 2 ? 6 : -6))} ${f(len * 0.8)}`, 'none', '#8a7a54', 0.5); }
    return o;
  }
  function stemLeaves(P0, C, P1, o) {
    let s = ribbon(P0, C, P1, (o.w || 2.2) * 1.9, (o.w || 2.2) * 0.9, o.stemc);
    for (let i = 0; i < o.n; i++) {
      const t = (o.t0 || 0.1) + (o.t1 || 0.85) * i / Math.max(1, o.n - 1), p = qb(P0, C, P1, t), a = ang(P0, C, P1, t), L = o.l0 + (o.l1 - o.l0) * i / Math.max(1, o.n - 1);
      if (o.opp) { s += leafAt(p[0], p[1], a - (o.spread || 62), o.leaf, L, o.tone, o.pet) + leafAt(p[0], p[1], a + (o.spread || 62), o.leaf, L, o.tone, o.pet); }
      else s += leafAt(p[0], p[1], a + (i % 2 ? 1 : -1) * (o.spread || 60), o.leaf, L, o.tone, o.pet);
    }
    return s;
  }
  const flowerAt = (type, ck, x, y, sc, a) => at(x, y, a || 0, sc, flower(type, ck, false));
  const topOf = (type) => ({ E: 1, V: 1, K: 0 }[type]);

  function habit(d, rng) { return habit0(d, rng) + (('hlocrp'.includes(d.port) ? roots(150, 268, d.fruit === 'x') : '') + ('hlocrpv'.includes(d.port) ? leafAt(32, 256, 74, 'pq'.includes(d.leaf) ? 'o' : d.leaf, 44, d.tone, 0) + leafAt(270, 258, -76, 'pq'.includes(d.leaf) ? 'o' : d.leaf, 38, d.tone, 0) : '')); }
  function habit0(d, rng) {
    const { port, leaf: lf, flower: fl, fcol, tone } = d, B0 = [150, 268];
    const sgn = rng() < 0.5 ? -1 : 1, spike = 'EV'.includes(fl);
    let s = '';
    const top = (x, y, sc) => spike ? flowerAt(fl, fcol, x, y - 38 * sc, sc * 0.95) : flowerAt(fl, fcol, x, y, sc);
    switch (port) {
      case 'l': case 'h': case 'c': case 'o': {
        const P1 = [150 + sgn * 6, port === 'o' ? 70 : spike ? 120 : 84], C = [150 - sgn * 26, 170];
        const opp = port === 'l', big = port === 'o' ? 70 : opp ? 70 : 62;
        if (port === 'o') s += leafAt(120, 268, -34, lf === 'q' ? 'q' : 'p', 96, tone, 26) + leafAt(182, 268, 36, lf === 'q' ? 'q' : 'p', 84, tone, 22);
        s += stemLeaves(B0, C, P1, { n: opp ? 5 : port === 'o' ? 3 : 6, opp, leaf: lf, tone, l0: big, l1: 30, pet: port === 'o' || port === 'c' ? 8 : opp ? 7 : 0, spread: opp ? 64 : 58, t0: 0.1, t1: 0.74 });
        if (port === 'o') { [[-62, 110, 0.78], [66, 130, 0.74]].forEach(([dx, y, sc]) => { s += path(`M${f(qb(B0, C, P1, 0.55)[0])} ${f(qb(B0, C, P1, 0.55)[1])} Q${150 + dx * 0.4} ${y + 30} ${150 + dx} ${y + 22}`, 'none', '#5a7a3a', 1.6) + flowerAt(fl, fcol, 150 + dx, y, sc); }); }
        else if (!spike) [[-70, 126, 0.62, 0.5], [74, 150, 0.56, 0.38]].forEach(([dx, y, sc, t]) => { const q = qb(B0, C, P1, t); s += path(`M${f(q[0])} ${f(q[1])} Q${f(q[0] + dx * 0.3)} ${y + 24} ${150 + dx} ${y + 16}`, 'none', '#5a7a3a', 1.6) + flowerAt(fl, fcol, 150 + dx, y, sc * 0.9); });
        else if (fl === 'V') s += ''; 
        s += top(P1[0], P1[1] + (port === 'o' ? 0 : 0), port === 'o' ? 1.05 : spike ? 1.05 : 0.95);
        return s;
      }
      case 'r': {
        const n = 8; for (let i = 0; i < n; i++) { const a = -75 + i * 150 / (n - 1), L = 78 - Math.abs(i - (n - 1) / 2) * 6; s += leafAt(150 + (i - 3.5) * 5, 268, a, lf, L, tone, 10); }
        s += path('M150 268 Q146 190 152 110', 'none', '#5a7a3a', 2) + path('M155 268 Q172 200 196 140', 'none', '#5a7a3a', 1.6) + (spike ? flowerAt(fl, fcol, 152, 74, 1.0) : flowerAt(fl, fcol, 152, 100, 1.0) + flowerAt(fl, fcol, 196, 138, 0.62) + circ(124, 186, 4, COL[fcol] || '#eee'));
        return s;
      }
      case 'g': case 'e': {
        const n = 9; for (let i = 0; i < n; i++) { const a = -48 + i * 96 / (n - 1), bend = a * 0.5; s += path(`M${150 + (i - 4) * 4} 268 Q${150 + a * 1.1} 150 ${150 + a * 2.1} ${port === 'e' ? 100 : 118 + Math.abs(a) * 0.5}`, 'none', '#4f8340', 2.4) + path(`M${150 + (i - 4) * 4 + 1} 268 Q${150 + a * 1.1 + 3} 150 ${150 + a * 2.1 + 2} ${port === 'e' ? 102 : 120 + Math.abs(a) * 0.5}`, 'none', '#8dbb62', 1); }
        [-26, 0, 28].forEach((dx, i) => { const x = 150 + dx * 1.2, y = 60 + (i % 2) * 22; s += path(`M${150 + dx * 0.3} 268 Q${150 + dx * 0.4} 160 ${x} ${y + 28}`, 'none', '#6b8a45', 1.6); s += port === 'e' ? at(x, y + 30, 0, 0.8, fruit('e', 'y', { id: d.id }).replace(/<line x1="0" y1="40"[^>]*>/, '')) : flowerAt(fl === 'F' ? 'F' : fl, fcol, x, y, 0.9); });
        return s;
      }
      case 'u': {
        s += ell(150, 256, 17, 15, '#efe3c6', 0, '#8a7a4a') + path('M150 242 C148 232 152 232 150 224', 'none', '#8a7a4a', 1.2) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => line(138 + i * 3.4, 268, 130 + i * 5.6, 284, '#a89a6a', 0.7)).join('');
        [-18, 4, 26].forEach(a => s += path(`M${150 + a * 0.2} 244 Q${150 + a * 2.2} 150 ${150 + a * 4.2} ${104 + Math.abs(a) * 0.4}`, 'none', '#3f7a42', 4) + path(`M${150 + a * 0.2} 244 Q${150 + a * 2.2} 150 ${150 + a * 4.2} ${104 + Math.abs(a) * 0.4}`, 'none', '#8dbb62', 1.4));
        s += path('M152 244 Q155 150 152 70', 'none', '#6b8a45', 2) + flowerAt('UYS'.includes(fl) ? fl : 'U', fcol, 152, fl === 'S' ? 96 : 64, fl === 'S' ? 0.9 : 1.0);
        return s;
      }
      case 's': {
        const n = 9; for (let i = 0; i < n; i++) { const a = -80 + i * 160 / (n - 1), L = 94 - Math.abs(a) * 0.4; s += at(150, 262, a, 1, leaf(lf === 'n' ? 'l' : lf, L, tone === 's' ? 's' : 'd').replace(/stroke-width="\.8"/g, 'stroke-width="1"')); }
        s += path('M150 262 Q154 170 150 90', 'none', '#6b8a45', 2.4) + flowerAt(fl, fcol, 150, spike ? 80 : 84, 1.0);
        return s;
      }
      case 'p': {
        const n = 30; s += path('M30 252 Q90 232 150 246 Q210 258 272 238', 'none', '#7a5a3a', 2.2);
        for (let i = 0; i < n; i++) { const x = 30 + i * 8.2, y = 252 - 14 * Math.sin(i * 0.4) + (i % 2) * 4; s += leafAt(x, y, i % 2 ? 54 : -54, lf, 13, tone, 2); }
        [[70, 230], [140, 246], [215, 252]].forEach(([x, y], i) => { s += path(`M${x} ${y} Q${x + (i - 1) * 5} ${y - 40} ${x + (i - 1) * 10} ${y - 66 - i * 4}`, 'none', '#5a7a3a', 1.6) + flowerAt(fl, fcol, x + (i - 1) * 10, y - 78 - i * 4 + (spike ? 22 : 0), 0.62); });
        return s;
      }
      case 'v': {
        s += path('M150 268 C100 230 190 190 120 150 C70 118 160 90 130 52', 'none', '#5a7a3a', 2.4);
        for (let i = 0; i < 7; i++) { const t = 0.12 + i * 0.13; const p = [[150, 268], [100, 230], [190, 190], [120, 150], [70, 118], [160, 90], [130, 52]]; const k = Math.min(5, Math.floor(t * 6)); const u = t * 6 - k; const q = [p[k][0] * (1 - u) + p[k + 1][0] * u, p[k][1] * (1 - u) + p[k + 1][1] * u]; s += leafAt(q[0], q[1], (i % 2 ? 70 : -70), lf, 58 - i * 3, tone, 12); if (i % 3 === 1) s += path(`M${f(q[0])} ${f(q[1])} q${(i % 2 ? 1 : -1) * 22} 14 ${(i % 2 ? 1 : -1) * 6} 30`, 'none', '#6b8a45', 0.9); }
        s += flowerAt(fl, fcol, 190, 120, 0.8) + flowerAt(fl, fcol, 100, 56, 0.7);
        return s;
      }
      case 'n': {
        s += path('M60 268 C70 170 140 60 240 78', 'none', '#7a4a3a', 3.2);
        const P = [[60, 268], [70, 170], [240, 78]], n = 6; s += '';
        for (let i = 0; i < n; i++) { const t = 0.14 + i * 0.15, q = qb([60, 268], [70, 90], [240, 78], t), a = ang([60, 268], [70, 90], [240, 78], t); s += leafAt(q[0], q[1], a + (i % 2 ? 56 : -56), lf, 58, tone, 10) + path(`M${f(q[0])} ${f(q[1])} l${i % 2 ? 6 : -6} 6 l-3 -8Z`, '#7a4a3a', '#4a2a1a', 0.5); }
        s += flowerAt(fl, fcol, 232, 78, 0.7) + flowerAt(fl, fcol, 120, 118, 0.6);
        return s;
      }
      case 'x': {
        [[-50, 0.7], [0, 1], [48, 0.8]].forEach(([dx, h]) => { const top = 268 - 200 * h; s += `<rect x="${150 + dx - 2.4}" y="${top}" width="4.8" height="${268 - top}" fill="#8fb36a" stroke="${INK}" stroke-width=".6"/>`; for (let y = top + 18; y < 262; y += 26) { s += path(`M${150 + dx - 2} ${y} l-3 -6 l5 3 l5 -3 l-3 6Z`, '#5a7a3a', INK, 0.5); for (let k = -1; k <= 1; k += 2) for (let j = 0; j < 7; j++) s += line(150 + dx + k * 2, y + 1 + j * 1.2, 150 + dx + k * (20 - j * 1.4) * (0.4 + (262 - y) / 400), y + 2 + j * 5 - 10 + (y < 140 ? -4 : 0), '#6aa24a', 0.8); } s += ell(150 + dx, top - 8, 4.4, 10, '#b8844a', 0); });
        return s;
      }
      case 'a': case 'b': case 'k': default: {
        const isK = port === 'k';
        s += path(`M40 280 C70 230 120 190 ${isK ? 250 : 240} 100`, 'none', '#7a5238', isK ? 4 : 4.6) + path(`M40 280 C70 230 120 190 ${isK ? 250 : 240} 100`, 'none', '#a8744c', 1.4);
        const P0 = [40, 280], C = [120, 180], P1 = [isK ? 250 : 240, 100];
        const n = isK ? 12 : 6;
        for (let i = 0; i < n; i++) { const t = 0.2 + i * (0.72 / n), q = qb(P0, C, P1, t), a = ang(P0, C, P1, t), sd = i % 2 ? 1 : -1; s += isK ? leafAt(q[0], q[1], a + sd * 62, 'a', 54 - i * 1.6, tone) : leafAt(q[0], q[1], a + sd * 52, lf, 70 - i * 3.5, tone, 8); }
        if (isK) { s += at(176, 140, 0, 0.8, fruit('k', 'n', { id: d.id }).replace(/<line[^>]*stroke-width="1.6"\/>$/, '')) + flowerAt('N', fcol, 236, 96, 0.55) + path('M244 96 C244 96 240 60 246 40', 'none', 'none'); s += `<g opacity=".9">${path('M232 52 L250 16 L268 52Z', '#3f7a42', INK, 0.8)}${path('M236 76 L250 34 L264 76Z', '#4f8a50', INK, 0.8)}${line(250, 76, 250, 96, '#7a5238', 3)}</g>`; }
        else { s += flowerAt(fl, fcol, 226, 96, 0.6 + 0.1) + (fl === 'K' ? flowerAt('K', fcol, 130, 188, 0.7) : flowerAt(fl, fcol, 126, 190, 0.5) + flowerAt(fl, fcol, 190, 140, 0.55)); }
        return s;
      }
    }
  }

  /* ---------- planche complète ---------- */
  const NOMS_TITRE = s => String(s).toUpperCase();
  const cache = {};
  function plate(d, nom, latin) {
    if (cache[d.id]) return cache[d.id];
    const rng = rngOf(d.id); JR = rngOf(d.id + 'j'); const pappus = 'CTYa'.includes(d.flower) && 'crh'.includes(d.port) || d.flower === 'C' || d.flower === 'T';
    const ctx = { id: d.id, pappus };
    let body = habit(d, rng);
    const ins = (x, title, inner) => `<g transform="translate(${x} 318)"><ellipse cx="34" cy="38" rx="35" ry="38" fill="#fbf7e8" fill-opacity=".6" stroke="#6a5e44" stroke-width=".6"/><g transform="translate(34 38) scale(.74)">${inner}</g><text x="34" y="86" text-anchor="middle" font-size="8" font-family="Palatino,Georgia,serif" fill="#4a4026">${title}</text></g>`;
    const leafBox = (() => { const L = 52; if (false) return ''; if ('pq'.includes(d.leaf)) return at(0, 30, 0, 0.9, leaf(d.leaf, 66, d.tone)); if ('tmfr'.includes(d.leaf)) return at(0, 24, 0, 1, leaf(d.leaf, 56, d.tone)); if (d.leaf === 'a') return at(0, 34, 0, 1, leaf('a', 66, d.tone)); if (d.leaf === 'n') return at(0, 34, 0, 1, simpleLeaf('n', 72, d.tone, 2.6)); return at(0, 30, 0, 1, leaf(d.leaf, 62, d.tone)); })();
    const mid = d.fruit === 'x' ? 'racine' : d.fruit === 'a' || d.fruit === 'e' ? 'graine' : 'fruit';
    const svg = `<svg viewBox="0 0 300 450" class="bota" role="img" aria-label="Planche botanique : ${esc(nom)}" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="bg${d.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f1dd"/><stop offset="1" stop-color="#ece1c2"/></linearGradient>
<radialGradient id="sh" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2010" stop-opacity=".38"/></radialGradient>
<pattern id="hx" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="2.6" stroke="#3a372f" stroke-width=".5"/></pattern>
<filter id="pc" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.7 0 0 0 -.15" result="ga"/><feComposite in="d" in2="ga" operator="in"/></filter>
<filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 .45 0 0 0 0 .38 0 0 0 0 .22 0 0 0 .5 -.12"/></filter></defs>
<rect width="300" height="450" rx="4" fill="url(#bg${d.id})"/><rect width="300" height="450" rx="4" filter="url(#pp)" opacity=".5"/>
<g filter="url(#pc)"><rect x="8" y="8" width="284" height="434" fill="none" stroke="#6a5e44" stroke-width=".7"/>
<ellipse cx="150" cy="272" rx="76" ry="4" fill="#8a7a50" opacity=".22"/>
${body}
${ins(8, '1. fleur', flower(d.flower, d.fcol, true))}
${ins(80, '2. détail de la fleur', detail(d.flower, d.fcol))}
${ins(152, '3. ' + mid, fruit(d.fruit, d.fruitcol, ctx))}
${ins(224, '4. feuille', leafBox)}
</g>
<text x="150" y="418" text-anchor="middle" font-family="Palatino,'Palatino Linotype',Georgia,serif" font-size="13" letter-spacing="2" fill="#2f2a1c">${esc(NOMS_TITRE(nom))}</text>
<text x="150" y="433" text-anchor="middle" font-family="Palatino,Georgia,serif" font-style="italic" font-size="9.5" fill="#5a4e30">${esc(latin || '')}</text></svg>`;
    return (cache[d.id] = svg);
  }
  const parse = (id, row) => { const t = row.split(/\s+/); return { id, port: t[0], leaf: t[1], flower: t[2], fcol: t[3], fruit: t[4], fruitcol: t[5] && t[5] !== '-' ? t[5] : undefined, tone: t[6] === 's' ? 's' : t[6] === 'd' ? 'd' : 'g' }; };
  const desc = id => { const r = BOTA_DATA[id]; return r ? parse(id, r) : null; };
  const norm = t => String(t || '').toLowerCase().replace(/\(.*?\)/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const ALIAS = { 'camomille matricaire': 'camomille-allemande', 'oignon et ail': 'ail' };
  /* accepte l'identifiant d'une fiche ou le nom d'une plante (« Thym », « Souci (calendula) »…) */
  function find(key) {
    let fi = FICHES_PLANTES.find(x => x.id === key); if (fi) return fi;
    const n = norm(key); if (ALIAS[n]) return FICHES_PLANTES.find(x => x.id === ALIAS[n]);
    return FICHES_PLANTES.find(x => norm(x.nom) === n) || FICHES_PLANTES.find(x => norm(x.nom).startsWith(n + ' ') || norm(x.nom).startsWith(n)) || null;
  }
  function svg(key) { const fi = find(key); if (!fi) return ''; const d = desc(fi.id); return d ? plate(d, fi.nom, fi.latin) : ''; }
  /* ---- vraie photo (si en ligne) : miniature de l'article Wikipédia de la plante, mémorisée sur l'appareil ---- */
  const PH = {};
  try { Object.assign(PH, JSON.parse(localStorage.getItem('potager.photos') || '{}')); } catch (e) { /* stockage indisponible */ }
  const commons = latin => 'https://commons.wikimedia.org/w/index.php?search=' + encodeURIComponent(latin) + '&title=Special:MediaSearch&type=image';
  async function getPhoto(latin) {
    if (PH[latin]) return PH[latin];
    if (typeof fetch !== 'function' || (typeof navigator !== 'undefined' && navigator.onLine === false)) return null;
    for (const lang of ['fr', 'en']) {
      try {
        const ac = (typeof AbortController === 'function') ? new AbortController() : null, to = ac && setTimeout(() => ac.abort(), 6000);
        const r = await fetch('https://' + lang + '.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=' + encodeURIComponent(latin) + '&gsrlimit=1&prop=pageimages|info&inprop=url&piprop=thumbnail&pithumbsize=500', ac ? { signal: ac.signal } : undefined);
        if (to) clearTimeout(to);
        const j = await r.json(), pg = j && j.query && Object.values(j.query.pages || {})[0];
        if (pg && pg.thumbnail && pg.thumbnail.source) { PH[latin] = { src: pg.thumbnail.source, url: pg.fullurl, titre: pg.title, lang }; try { localStorage.setItem('potager.photos', JSON.stringify(PH)); } catch (e) { /* ignoré */ } return PH[latin]; }
      } catch (e) { /* hors ligne ou bloqué : on garde le dessin */ }
    }
    return null;
  }
  function loadPhoto(box, latin) {
    getPhoto(latin).then(ph => {
      if (!ph) { box.innerHTML = `<a class="small" href="${esc(commons(latin))}" target="_blank" rel="noopener">🔎 Voir des photos de cette plante</a>`; return; }
      box.innerHTML = `<figure class="bota-ph"><img src="${esc(ph.src)}" alt="Photo : ${esc(latin)}" loading="lazy"><figcaption class="small muted">📷 Photo : article « ${esc(ph.titre)} », Wikipédia (${esc(ph.lang)}) · <a href="${esc(ph.url)}" target="_blank" rel="noopener">source et licence</a> · <a href="${esc(commons(latin))}" target="_blank" rel="noopener">autres photos</a>. Vérifiez que l’article correspond bien à la plante.</figcaption></figure>`;
    });
  }
  /* remplit à l'ouverture d'une fiche (les 178 dessins ne sont pas tous générés d'un coup) */
  function hydrate(root) {
    (root || document).querySelectorAll('[data-bota]:empty').forEach(el => {
      const key = el.getAttribute('data-bota'), fi = find(key); if (!fi) return;
      el.innerHTML = svg(key) + '<div class="bota-photo small muted">📷 Chargement de la photo…</div>';
      loadPhoto(el.querySelector('.bota-photo'), fi.latin);
    });
  }
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('toggle', e => { if (e.target && e.target.open) hydrate(e.target); }, true);
  return { commons, getPhoto, svg, hydrate, desc, plate, leaf, flower, fruit, habit };
})();
