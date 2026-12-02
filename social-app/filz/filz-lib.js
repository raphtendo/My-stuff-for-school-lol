// Talilulu Filz-Avatare: wie aus Filz ausgeschnitten und von Hand genäht.
// Filz-Struktur (fusselige Ränder, Fasern) per SVG-Filter, sichtbare Heftstiche, große runde Augen
// mit weißem Rand und Glanzpunkt, rosa Bäckchen. Nie echtes Schwarz (dunkelster Ton Tusche #3C3C3C).
(function () {
  const T = '#3C3C3C';
  const HAUT = { h1: '#F6D9C4', h2: '#EDC09A', h3: '#D9A066', h4: '#B98D45', h5: '#8E5E3A', h6: '#5E3B26' };
  const HAAR = { kupfer: '#B8673A', rot: '#E8452C', blond: '#E6B85C', braun: '#6E4329', dunkel: '#4A4040', mauve: '#B37BA4', blau: '#3B7FC4', rosa: '#F2A1C0' };
  const AUGEN = { navy: '#2B3A55', braun: '#5A3A22', gruen: '#2F6B4A', grau: '#4A5560' };
  const WANGEN = { rosa: '#F28C9A', koralle: '#F59A7A', keine: null };
  const STOFF = { tusche: '#3C3C3C', weiss: '#ECE6EC', mauve: '#B37BA4', petrol: '#1F8A9A', rot: '#C8323C', senf: '#D9A43A', gruen: '#4C8C4A', blau: '#3D5591', braun: '#6B4226', rosa: '#F2A1C0' };
  const OPT = {
    haut: Object.keys(HAUT),
    augen: ['rund', 'gross', 'klein', 'froh', 'zwinker', 'muede'],
    augenfarbe: Object.keys(AUGEN),
    wangen: Object.keys(WANGEN),
    mund: ['keiner', 'laecheln', 'offen'],
    frisur: ['zacken', 'locken', 'kurz', 'pony', 'lang', 'dutt', 'glatze'],
    haarfarbe: Object.keys(HAAR),
    oberteil: ['raglan', 'pulli', 'tshirt', 'hoodie', 'streifen'],
    farbe1: ['weiss', 'tusche', 'mauve', 'petrol', 'rot', 'senf', 'gruen', 'blau', 'rosa'],
    farbe2: ['tusche', 'weiss', 'mauve', 'petrol', 'rot', 'senf', 'gruen', 'blau', 'rosa'],
    motiv: ['blitz', 'stern', 'herz', 'smiley', 'keins'],
    hose: ['jeans', 'stoff', 'rock'],
    hosenfarbe: ['braun', 'blau', 'tusche', 'senf', 'gruen', 'mauve'],
    schuhe: ['sneaker', 'boots'],
    schuhfarbe: ['weiss', 'tusche', 'rot', 'mauve', 'senf', 'blau'],
    extra: ['keins', 'brille', 'muetze', 'cap', 'kopfhoerer', 'schleife', 'knopf'],
  };
  const NAMEN = { haut: 'Haut', augen: 'Augen', augenfarbe: 'Augenfarbe', wangen: 'Bäckchen', mund: 'Mund', frisur: 'Frisur', haarfarbe: 'Haarfarbe', oberteil: 'Oberteil', farbe1: 'Farbe Körper', farbe2: 'Farbe Ärmel', motiv: 'Stick-Motiv', hose: 'Unten', hosenfarbe: 'Farbe unten', schuhe: 'Schuhe', schuhfarbe: 'Schuh-Farbe', extra: 'Extra' };
  const GRUPPEN = [
    { name: 'Gesicht', teile: ['haut', 'augen', 'augenfarbe', 'wangen', 'mund'] },
    { name: 'Haare', teile: ['frisur', 'haarfarbe'] },
    { name: 'Outfit', teile: ['oberteil', 'farbe1', 'farbe2', 'motiv', 'hose', 'hosenfarbe', 'schuhe', 'schuhfarbe'] },
    { name: 'Extras', teile: ['extra'] },
  ];
  const FARBTEILE = { haut: HAUT, haarfarbe: HAAR, augenfarbe: AUGEN, wangen: WANGEN, farbe1: STOFF, farbe2: STOFF, hosenfarbe: STOFF, schuhfarbe: STOFF };
  const KOPFTEILE = ['haut', 'augen', 'augenfarbe', 'wangen', 'mund', 'frisur', 'haarfarbe', 'extra'];

  const mischen = (hex, f) => {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const z = f < 0 ? 0 : 255, a = Math.abs(f);
    r = Math.round(r + (z - r) * a); g = Math.round(g + (z - g) * a); b = Math.round(b + (z - b) * a);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  };
  const hell = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };
  // Garnfarbe passend zum Filz: auf dunklem Filz helles Garn, auf hellem Filz dunkleres
  const garn = (hex) => (hell(hex) ? mischen(hex, -0.35) : mischen(hex, 0.55));
  let nr = 0;

  // Ein Filzteil: Fläche (mit Filz-Filter) + Heftstiche innen entlang der Kante
  function teil(d, farbe, F, stich = true, s = 0.88, cx = 150, cy = 200, garnFarbe) {
    const st = stich && F.stiche ? `<path d="${d}" fill="none" stroke="${garnFarbe || garn(farbe)}" stroke-width="1.9" stroke-dasharray="6 6" stroke-linecap="round" opacity=".85" transform="translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})"/>` : '';
    return `<g${F.filter ? ` filter="url(#${F.id})"` : ''}><path d="${d}" fill="${farbe}"/></g>${st}`;
  }
  function zacken(cx, cy, rx, ry, a0, a1, n, tief, seed) {
    const pts = [];
    for (let i = 0; i <= n * 2; i++) {
      const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180, j = Math.sin(i * 12.9898 + seed) * 0.06;
      const f = i % 2 ? 1 - tief + j : 1 + j;
      pts.push((i ? 'L' : 'M') + (cx + Math.cos(a) * rx * f).toFixed(1) + ' ' + (cy + Math.sin(a) * ry * f).toFixed(1));
    }
    return pts.join(' ');
  }
  function locken(cx, cy, rx, ry, a0, a1, n) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180, b = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180, m = (a + b) / 2;
      const x1 = cx + Math.cos(a) * rx, y1 = cy + Math.sin(a) * ry, x2 = cx + Math.cos(b) * rx, y2 = cy + Math.sin(b) * ry;
      d += (i ? '' : `M${x1.toFixed(1)} ${y1.toFixed(1)} `) + `Q${(cx + Math.cos(m) * rx * 1.16).toFixed(1)} ${(cy + Math.sin(m) * ry * 1.16).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    return d + 'Z';
  }

  const KOPF = 'M150 54 C194 54 212 86 211 122 C210 160 184 188 150 188 C116 188 90 160 89 122 C88 86 106 54 150 54Z';

  function haare(art, farbe, F) {
    const g = ['#B8673A', '#E8452C', '#E6B85C', '#6E4329'].includes(farbe) ? '#F2B03A' : garn(farbe);
    switch (art) {
      case 'zacken': return [teil(zacken(150, 112, 70, 70, 160, 380, 10, 0.15, 1) + ' Z', farbe, F, false),
        teil('M86 124 Q84 56 150 50 Q216 56 214 124 L206 110 L200 122 L192 100 L182 114 L172 96 L162 112 L150 94 L138 112 L128 96 L118 114 L108 100 L100 122 L94 110 Z', farbe, F, true, 0.9, 150, 88, g)];
      case 'locken': return [teil(locken(150, 128, 78, 86, 150, 390, 12), farbe, F, false),
        teil(locken(150, 92, 66, 42, 180, 360, 7) .replace('Z', '') + ' L216 110 Q196 84 150 84 Q104 84 84 110Z', farbe, F, true, 0.88, 150, 84, g)];
      case 'kurz': return ['', teil('M90 108 Q88 54 150 52 Q212 54 210 108 Q196 82 150 80 Q104 82 90 108Z', farbe, F, true, 0.86, 150, 82, g)];
      case 'pony': return [teil('M84 130 Q80 52 150 48 Q220 52 216 130 Z', farbe, F, false),
        teil('M88 118 Q86 54 150 50 Q214 54 212 112 L204 100 L194 116 L182 96 L170 118 L150 92 L134 124 L116 100 L104 128 Z', farbe, F, true, 0.88, 150, 90, g)];
      case 'lang': return [teil('M84 110 Q80 46 150 46 Q220 46 216 110 L222 236 Q206 246 192 236 L190 150 L110 150 L108 236 Q94 246 78 236 Z', farbe, F, true, 0.92, 150, 140, g),
        teil('M92 112 Q90 54 150 52 Q210 54 208 112 Q196 84 172 80 Q158 80 152 90 L150 70 L148 90 Q142 80 128 80 Q104 84 92 112Z', farbe, F, true, 0.88, 150, 84, g)];
      case 'dutt': return [teil('M150 14 a24 24 0 1 1 -0.1 0Z', farbe, F, true, 0.8, 150, 38, g),
        teil('M92 108 Q90 56 150 54 Q210 56 208 108 Q194 84 150 82 Q106 84 92 108Z', farbe, F, true, 0.86, 150, 84, g)];
      default: return ['', ''];
    }
  }
  function augen(art, iris) {
    const Y = 126, xs = [123, 177];
    const auge = (x, rx, ry) => `<ellipse cx="${x}" cy="${Y}" rx="${rx}" ry="${ry}" fill="#FAF6EE"/><ellipse cx="${x + (x < 150 ? 1.5 : -1.5)}" cy="${Y + 1.5}" rx="${rx - 3.2}" ry="${ry - 3.2}" fill="${iris}"/><circle cx="${x + (x < 150 ? -3 : -5)}" cy="${Y - 4}" r="${rx * 0.3}" fill="#FAF6EE"/>`;
    switch (art) {
      case 'gross': return xs.map((x) => auge(x, 18, 19)).join('');
      case 'klein': return xs.map((x) => `<ellipse cx="${x}" cy="${Y}" rx="7" ry="8" fill="${iris}"/><circle cx="${x - 2}" cy="${Y - 3}" r="2.2" fill="#FAF6EE"/>`).join('');
      case 'froh': return xs.map((x) => `<path d="M${x - 12} ${Y + 4} q12 -14 24 0" fill="none" stroke="${iris}" stroke-width="5" stroke-linecap="round"/>`).join('');
      case 'zwinker': return `<path d="M${xs[0] - 12} ${Y + 3} q12 -12 24 0" fill="none" stroke="${iris}" stroke-width="5" stroke-linecap="round"/>` + auge(xs[1], 15, 16);
      case 'muede': return xs.map((x) => auge(x, 15, 16) + `<path d="M${x - 16} ${Y - 2} Q${x} ${Y - 10} ${x + 16} ${Y - 2} L${x + 16} ${Y - 18} L${x - 16} ${Y - 18}Z" fill="var(--lid)"/>`).join('');
      default: return xs.map((x) => auge(x, 15, 16)).join('');
    }
  }
  function mund(art) {
    if (art === 'laecheln') return `<path d="M141 160 q9 8 18 0" fill="none" stroke="#7A2E3B" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>`;
    if (art === 'offen') return `<ellipse cx="150" cy="162" rx="6" ry="5" fill="#7A2E3B"/>`;
    return '';
  }
  function motiv(art, farbe) {
    const g = hell(farbe) ? T : '#FAF6EE';
    switch (art) {
      case 'blitz': return `<path d="M148 236 l-8 14 h8 l-6 14 l14 -18 h-8 l6 -10Z" fill="none" stroke="${g}" stroke-width="2.6" stroke-linejoin="round"/>`;
      case 'stern': { const p = []; for (let i = 0; i < 10; i++) { const a = ((90 + i * 36) * Math.PI) / 180, r = i % 2 ? 5 : 11; p.push((150 + Math.cos(a) * r).toFixed(1) + ',' + (248 + Math.sin(a) * r).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="#B37BA4" stroke="${g}" stroke-width="1.6" stroke-dasharray="3 2"/>`; }
      case 'herz': return `<path d="M150 260 C136 250 136 238 144 238 C148 238 150 242 150 244 C150 242 152 238 156 238 C164 238 164 250 150 260Z" fill="#E5487A"/>`;
      case 'smiley': return `<circle cx="150" cy="248" r="10" fill="#D9A43A"/><circle cx="146" cy="245" r="1.6" fill="${T}"/><circle cx="154" cy="245" r="1.6" fill="${T}"/><path d="M145 251 q5 4 10 0" fill="none" stroke="${T}" stroke-width="1.6" stroke-linecap="round"/>`;
      default: return '';
    }
  }
  function oberteil(art, f1, f2, haut, mot, F) {
    const koerper = 'M114 228 Q150 206 186 228 L196 332 L104 332 Z';
    const schulter = 'M108 210 Q150 194 192 210 L198 240 L102 240 Z';
    const arm = (seite) => {
      const d = 'M112 208 C94 210 84 218 76 232 L52 288 Q62 300 80 296 L104 248 Z';
      return seite ? `<g transform="translate(300 0) scale(-1 1)">${d}</g>` : d;
    };
    const armTeil = (farbe) => {
      const d = 'M112 208 C94 210 84 218 76 232 L52 288 Q62 300 80 296 L104 248 Z';
      return teil(d, farbe, F, true, 0.86, 82, 250) + `<g transform="translate(300 0) scale(-1 1)">${teil(d, farbe, F, true, 0.86, 82, 250)}</g>`;
    };
    const haende = `<circle cx="62" cy="300" r="12" fill="${haut}"/><circle cx="238" cy="300" r="12" fill="${haut}"/>`;
    void arm;
    switch (art) {
      case 'pulli': return haende + armTeil(f1) + teil(schulter, f1, F, false) + teil(koerper, f1, F, true, 0.92, 150, 276) + `<path d="M132 206 Q150 216 168 206" fill="none" stroke="${garn(f1)}" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>` + motiv(mot, f1);
      case 'tshirt': {
        const kurz = 'M112 208 C96 210 88 216 82 226 L72 250 Q84 258 98 254 L104 240 Z';
        return `<path d="M76 248 L56 292" stroke="${haut}" stroke-width="20" stroke-linecap="round"/><path d="M224 248 L244 292" stroke="${haut}" stroke-width="20" stroke-linecap="round"/>` + haende + teil(kurz, f1, F, true, 0.84, 90, 232) + `<g transform="translate(300 0) scale(-1 1)">${teil(kurz, f1, F, true, 0.84, 90, 232)}</g>` + teil(schulter, f1, F, false) + teil(koerper, f1, F, true, 0.92, 150, 276) + motiv(mot, f1);
      }
      case 'hoodie': return haende + armTeil(f1) + teil('M116 214 Q150 186 184 214 Q168 232 150 230 Q132 232 116 214Z', f2, F, false) + teil(schulter, f1, F, false) + teil(koerper, f1, F, true, 0.92, 150, 276) + teil('M124 290 h52 v20 q-26 6 -52 0Z', f2, F, true, 0.8, 150, 300) + `<path d="M142 220 v16 M158 220 v16" stroke="${garn(f1)}" stroke-width="3" stroke-linecap="round"/>` + motiv(mot === 'keins' ? 'keins' : mot, f1).replace(/248/g, '252');
      case 'streifen': {
        const id = 'sf' + ++nr;
        return haende + armTeil(f1) + teil(schulter, f1, F, false) + teil(koerper, f1, F, true, 0.92, 150, 276) + `<clipPath id="${id}"><path d="${koerper}"/><path d="${schulter}"/></clipPath><g clip-path="url(#${id})" opacity=".9">${[220, 242, 264, 286, 308].map((y) => `<rect x="90" y="${y}" width="120" height="9" fill="${f2}"/>`).join('')}</g>` + motiv(mot, f1);
      }
      default: return haende + armTeil(f2) + teil(schulter, f2, F, false) + teil(koerper, f1, F, true, 0.92, 150, 278) + `<path d="M140 216 q10 6 20 -2" fill="none" stroke="${garn(f2)}" stroke-width="2.6" stroke-linecap="round"/>` + motiv(mot, f1);
    }
  }
  function unten(art, farbe, haut, F) {
    if (art === 'rock') return `<path d="M128 360 v20 M172 360 v20" stroke="${haut}" stroke-width="14" stroke-linecap="round"/>` + teil('M108 326 L192 326 L206 368 L94 368Z', farbe, F, true, 0.88, 150, 347);
    const d = 'M106 326 L194 326 L200 384 L158 384 L150 348 L142 384 L100 384 Z';
    const taschen = art === 'jeans' ? `<path d="M118 336 q-6 8 2 16 M182 336 q6 8 -2 16" fill="none" stroke="${garn(farbe)}" stroke-width="4" stroke-linecap="round"/>` : '';
    return teil(d, farbe, F, true, 0.9, 150, 355) + taschen;
  }
  function schuhe(art, farbe, F) {
    const eins = (x) => art === 'boots'
      ? teil(`M${x - 18} 374 h30 v10 q12 2 12 10 h-46 Z`, farbe, F, true, 0.8, x, 384)
      : teil(`M${x - 24} 390 q0 -14 22 -14 q22 0 26 14 Z`, farbe, F, true, 0.8, x, 384) + `<rect x="${x - 25}" y="388" width="50" height="6" rx="3" fill="#FAF6EE"/>`;
    return eins(124) + eins(176);
  }
  function extra(art) {
    switch (art) {
      case 'brille': return `<circle cx="123" cy="126" r="21" fill="none" stroke="${T}" stroke-width="4"/><circle cx="177" cy="126" r="21" fill="none" stroke="${T}" stroke-width="4"/><path d="M144 124 h12" stroke="${T}" stroke-width="4"/>`;
      case 'muetze': return `<path d="M88 100 Q86 34 150 32 Q214 34 212 100Z" fill="#C8323C"/><rect x="84" y="86" width="132" height="22" rx="10" fill="#9E2530"/><path d="M92 97 h116" stroke="#FAF6EE" stroke-width="2.4" stroke-dasharray="6 5"/><circle cx="150" cy="28" r="13" fill="#ECE6EC"/>`;
      case 'cap': return `<path d="M90 96 Q90 38 150 36 Q210 38 210 96Z" fill="#3D5591"/><path d="M84 94 Q150 84 220 94 Q220 106 150 102 Q84 106 84 94Z" fill="#2B3E6E"/><path d="M100 88 Q150 40 200 88" fill="none" stroke="#FAF6EE" stroke-width="2.2" stroke-dasharray="6 5"/>`;
      case 'kopfhoerer': return `<path d="M90 130 Q86 40 150 40 Q214 40 210 130" fill="none" stroke="#4A4A4A" stroke-width="10" stroke-linecap="round"/><rect x="76" y="112" width="24" height="38" rx="11" fill="#B37BA4"/><rect x="200" y="112" width="24" height="38" rx="11" fill="#B37BA4"/>`;
      case 'schleife': return `<path d="M186 66 L166 54 Q162 70 170 80Z M186 66 L206 54 Q210 70 202 80Z" fill="#F2A1C0"/><circle cx="186" cy="66" r="6" fill="#E5487A"/>`;
      case 'knopf': return `<circle cx="174" cy="226" r="9" fill="#F28C9A"/><circle cx="171" cy="223" r="1.4" fill="#7A2E3B"/><circle cx="177" cy="223" r="1.4" fill="#7A2E3B"/><circle cx="171" cy="229" r="1.4" fill="#7A2E3B"/><circle cx="177" cy="229" r="1.4" fill="#7A2E3B"/>`;
      default: return '';
    }
  }
  function filzFilter(id, stark) {
    return `<filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="welle"/>
<feDisplacementMap in="SourceGraphic" in2="welle" scale="${stark ? 2.2 : 1.4}" xChannelSelector="R" yChannelSelector="G" result="rand"/>
<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="fein"/>
<feColorMatrix in="fein" type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.24  0 0 0 0 0.24  0 0 0 0.45 -0.2" result="fasern"/>
<feComposite in="fasern" in2="rand" operator="in" result="fasernIn"/>
<feGaussianBlur in="rand" stdDeviation="1.4" result="weich"/><feOffset in="weich" dx="0.8" dy="2.2" result="schatten1"/>
<feColorMatrix in="schatten1" type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 0.22 0" result="schatten"/>
<feMerge><feMergeNode in="schatten"/><feMergeNode in="rand"/><feMergeNode in="fasernIn"/></feMerge></filter>`;
  }

  function gueltig(a) { const o = {}; for (const k of Object.keys(OPT)) o[k] = a && OPT[k].includes(a[k]) ? a[k] : OPT[k][0]; return o; }
  function zufall() {
    const o = {}, w = (k) => OPT[k][Math.floor(Math.random() * OPT[k].length)];
    for (const k of Object.keys(OPT)) o[k] = w(k);
    if (Math.random() < 0.6) o.augen = 'rund';
    if (Math.random() < 0.7) o.mund = 'keiner';
    if (Math.random() < 0.6) o.extra = 'keins';
    if (o.wangen === 'keine' && Math.random() < 0.7) o.wangen = 'rosa';
    if (o.farbe1 === o.farbe2) o.farbe2 = o.farbe1 === 'tusche' ? 'weiss' : 'tusche';
    return o;
  }
  // opts.rund: Profilbild (nur Kopf, runder Ausschnitt mit dieser Hintergrundfarbe); opts.einfach: ohne Filter (schnell, für kleine Listen)
  function filzi(a, size = 220, opts = {}) {
    a = gueltig(a);
    const id = 'fz' + ++nr, einfach = opts.einfach ?? size < 90;
    const F = { id, filter: !einfach, stiche: size >= 56 };
    const haut = HAUT[a.haut], hf = HAAR[a.haarfarbe], [hinten, vorne] = haare(a.frisur, hf, F);
    const oben = ['muetze', 'cap'].includes(a.extra);
    const wange = WANGEN[a.wangen];
    const kopf = `${oben ? '' : hinten}
${teil('M150 176 a17 17 0 1 1 -0.1 0Z', haut, F, false)}
<g style="--lid:${haut}">${teil(KOPF, haut, F, true, 0.92, 150, 121, mischen(haut, -0.14))}
${wange ? `<circle cx="106" cy="152" r="10" fill="${wange}"/><circle cx="194" cy="152" r="10" fill="${wange}"/>` : ''}
${augen(a.augen, AUGEN[a.augenfarbe])}${mund(a.mund)}</g>
${oben ? '' : vorne}${extra(a.extra)}`;
    const koerper = `${unten(a.hose, STOFF[a.hosenfarbe], haut, F)}${schuhe(a.schuhe, STOFF[a.schuhfarbe], F)}${oberteil(a.oberteil, STOFF[a.farbe1], STOFF[a.farbe2], haut, a.motiv, F)}${a.extra === 'knopf' ? extra('knopf') : ''}`;
    const kopfOhneKnopf = kopf.replace(extra('knopf'), '');
    const defs = F.filter ? `<defs>${filzFilter(id, size > 150)}</defs>` : '';
    if (opts.rund) {
      const k = 'rk' + nr;
      return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}<clipPath id="${k}"><circle cx="150" cy="150" r="150"/></clipPath><g clip-path="url(#${k})"><rect width="300" height="300" fill="${opts.rund}"/><g transform="translate(-60 -18) scale(1.4)">${koerper}${kopfOhneKnopf}</g></g></svg>`;
    }
    return `<svg viewBox="0 0 300 402" width="${size}" height="${size * 402 / 300}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${koerper}${kopfOhneKnopf}</svg>`;
  }
  window.FILZ = { OPT, NAMEN, GRUPPEN, FARBTEILE, KOPFTEILE, HAUT, HAAR, STOFF, filzi, gueltig, zufall };
})();
