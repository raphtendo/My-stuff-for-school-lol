// Talilulu-Menschen: großer Kopf, Punktaugen, kein Mund/keine Nase als Standard, lässige Kleidung,
// dunkle Umrisse in Tusche (#3C3C3C, nie echtes Schwarz). Alles aus Grundformen, als SVG-Text.
(function () {
  const T = '#3C3C3C';
  // Filz-Look: statt dunkler Umrisse genähte Stichkanten (helles Garn), dazu Filz-Struktur per Filter
  const KANTE = `stroke="#3C3C3C" stroke-opacity=".6" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"`;
  const KANTE3 = `stroke="#3C3C3C" stroke-opacity=".55" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const STICH = `stroke="#FFF6E6" stroke-opacity=".95" stroke-width="1.8" stroke-dasharray="5 5" stroke-linejoin="round" stroke-linecap="round"`;
  const STICH3 = `stroke="#FFF6E6" stroke-opacity=".9" stroke-width="1.4" stroke-dasharray="3.5 3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const KLEIN = `stroke="rgba(60,60,60,.28)" stroke-width="3" stroke-linejoin="round"`;
  let O = STICH, O3 = STICH3;
  const HAUT = { h1: '#FBE3D3', h2: '#F6D0B5', h3: '#E8B48F', h4: '#C98A5A', h5: '#9C6340', h6: '#6E4329' };
  const HAAR = { // [hell (Glanz), mittel]
    dunkel: ['#6B6B6B', '#3C3C3C'], braun: ['#B07A4A', '#7A4B26'], hellbraun: ['#E2BE8A', '#B98A55'],
    blond: ['#F6DFA0', '#DDB35E'], rot: ['#EE8B4C', '#C35A22'], mauve: ['#D99AC5', '#B37BA4'], blau: ['#8FDCF3', '#14BDEB'], weiss: ['#FFFFFF', '#E2E0E6'],
  };
  const STOFF = { // [hell, mittel, dunkel]
    weiss: ['#FFFFFF', '#FFFFFF', '#E4E1E6'], tusche: ['#6B6B6B', '#4A4A4A', '#3C3C3C'], mauve: ['#E9C3DE', '#B37BA4', '#8F5F84'],
    himmel: ['#A6E6F8', '#14BDEB', '#0E8FB3'], rot: ['#FF9A9A', '#E5484D', '#B8323A'], gruen: ['#9BE07E', '#4CAF50', '#2E7D32'],
    gelb: ['#FFF0B3', '#FFD23F', '#D6A800'], beige: ['#EFE3CF', '#CDB896', '#A8916C'], denim: ['#5A6FA8', '#34477E', '#24335E'],
    braun: ['#A87150', '#6E4329', '#52301C'], grau: ['#C9C9C9', '#9A9A9A', '#757575'], oliv: ['#A3AE7A', '#6F7A45', '#525B30'],
  };
  const OPT = {
    haut: Object.keys(HAUT),
    frisur: ['wuschel', 'emo', 'kurz', 'locken', 'mittelscheitel', 'spikes', 'lang', 'dutt', 'glatze'],
    haarfarbe: Object.keys(HAAR),
    augen: ['punkt', 'muede', 'seite', 'gross', 'froh', 'zwinker'],
    mund: ['keiner', 'laecheln', 'grinsen', 'staunen'],
    oberteil: ['tshirt', 'longsleeve', 'hoodie', 'trainingsjacke', 'streifen', 'hemd'],
    oberteilfarbe: ['weiss', 'tusche', 'mauve', 'himmel', 'rot', 'gruen', 'gelb', 'beige'],
    hose: ['baggy', 'cargo', 'shorts'],
    hosenfarbe: ['denim', 'tusche', 'braun', 'beige', 'grau', 'oliv'],
    schuhe: ['sneaker', 'chucks', 'boots'],
    schuhfarbe: ['rot', 'weiss', 'tusche', 'mauve', 'himmel', 'gelb'],
    extra: ['keins', 'brille', 'sonnenbrille', 'cap', 'beanie', 'kopfhoerer', 'kette'],
  };
  const NAMEN = { haut: 'Haut', frisur: 'Frisur', haarfarbe: 'Haarfarbe', augen: 'Augen', mund: 'Mund', oberteil: 'Oberteil', oberteilfarbe: 'Oberteil-Farbe', hose: 'Hose', hosenfarbe: 'Hosen-Farbe', schuhe: 'Schuhe', schuhfarbe: 'Schuh-Farbe', extra: 'Extra' };
  // Gruppen für den Baukasten (wenige Reiter, Hick's Law)
  const GRUPPEN = [
    { name: 'Gesicht', teile: ['haut', 'augen', 'mund'] },
    { name: 'Haare', teile: ['frisur', 'haarfarbe'] },
    { name: 'Outfit', teile: ['oberteil', 'oberteilfarbe', 'hose', 'hosenfarbe', 'schuhe', 'schuhfarbe'] },
    { name: 'Extras', teile: ['extra'] },
  ];
  const mitte = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v[1] : v]));
  const FARBTEILE = { haut: HAUT, haarfarbe: mitte(HAAR), oberteilfarbe: mitte(STOFF), hosenfarbe: mitte(STOFF), schuhfarbe: mitte(STOFF) };
  const KOPFTEILE = ['haut', 'augen', 'mund', 'frisur', 'haarfarbe', 'extra'];

  // Hilfen
  const p = (d, fill, o = O) => `<path d="${d}" fill="${fill}" ${o}/>`;
  function zacken(cx, cy, rx, ry, a0, a1, n, tief) { // Punkte auf einem Bogen mit Zacken/Locken
    const pts = [];
    for (let i = 0; i <= n * 2; i++) {
      const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180, f = i % 2 ? 1 - tief : 1;
      pts.push([cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f]);
    }
    return pts;
  }
  const L = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  function locken(cx, cy, rx, ry, a0, a1, n) { // runde Locken-Kante
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180, b = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180;
      const x1 = cx + Math.cos(a) * rx, y1 = cy + Math.sin(a) * ry, x2 = cx + Math.cos(b) * rx, y2 = cy + Math.sin(b) * ry;
      const m = (a + b) / 2, bx = cx + Math.cos(m) * rx * 1.14, by = cy + Math.sin(m) * ry * 1.14;
      d += (i ? '' : `M${x1.toFixed(1)} ${y1.toFixed(1)} `) + `Q${bx.toFixed(1)} ${by.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    return d;
  }

  // Frisuren: [hinter dem Kopf, vor dem Kopf]
  function frisur(art, h) {
    const [glanz, m] = h;
    const strich = (d) => `<path d="${d}" fill="none" stroke="${glanz}" stroke-width="4" stroke-linecap="round"/>`;
    switch (art) {
      case 'wuschel': {
        const pts = zacken(150, 88, 70, 56, 178, 362, 13, 0.16);
        return ['', p(L(pts) + ' L206 96 Q196 70 176 80 Q164 66 150 78 Q136 66 124 80 Q104 70 94 96Z', m) + strich('M118 50 q12 -8 22 -4 M160 46 q12 -2 20 6')];
      }
      case 'emo':
        return ['', p('M84 116 Q78 40 150 28 Q224 32 216 112 L208 92 L198 80 L190 96 L178 78 L164 98 L150 80 L134 104 L122 86 L106 112 L98 96 Z', m) + strich('M120 46 Q150 34 186 48 M110 62 q14 -8 30 -6')];
      case 'kurz':
        return ['', p('M92 94 Q90 40 150 38 Q210 40 208 94 Q200 74 182 70 Q150 62 118 70 Q100 74 92 94Z', m) + strich('M124 52 q26 -8 52 0')];
      case 'locken':
        return ['', p(locken(150, 84, 76, 60, 170, 370, 11) + ' L208 98 Q194 72 150 70 Q106 72 92 98Z', m) + `<circle cx="126" cy="52" r="5" fill="${glanz}"/><circle cx="172" cy="48" r="4" fill="${glanz}"/>`];
      case 'mittelscheitel':
        return ['', p('M88 112 Q82 42 150 36 Q218 42 212 112 Q206 86 186 76 Q166 72 152 80 L150 64 L148 80 Q134 72 114 76 Q94 86 88 112Z', m) + strich('M118 50 q14 -6 24 -4 M162 48 q14 0 22 6')];
      case 'spikes': {
        const pts = zacken(150, 92, 70, 66, 182, 358, 7, 0.34);
        return ['', p(L(pts) + ' L206 94 Q186 74 150 76 Q114 74 94 94Z', m) + strich('M132 54 l6 -14 M162 52 l4 -14')];
      }
      case 'lang':
        return [p('M86 96 Q80 40 150 34 Q220 40 214 96 L220 186 Q204 196 190 186 L190 120 L110 120 L110 186 Q96 196 80 186Z', m),
          p('M90 104 Q84 42 150 36 Q216 42 210 104 Q200 78 180 72 Q164 70 152 78 L150 62 L148 78 Q136 70 120 72 Q100 78 90 104Z', m) + strich('M120 50 q14 -8 26 -4 M160 46 q14 0 24 8')];
      case 'dutt':
        return ['', `<circle cx="150" cy="30" r="20" fill="${m}" ${O}/>` + p('M92 96 Q90 42 150 40 Q210 42 208 96 Q196 72 150 68 Q104 72 92 96Z', m) + strich('M120 54 q30 -12 60 0')];
      default: return ['', ''];
    }
  }

  function augen(art) {
    const L1 = 124, R1 = 176, Y = 120;
    switch (art) {
      case 'muede': return [L1, R1].map((x) => p(`M${x - 11} ${Y - 3} h22 q0 10 -11 10 q-11 0 -11 -10Z`, T, `stroke="${T}" stroke-width="2" stroke-linejoin="round"`)).join('');
      case 'seite': return [L1, R1].map((x) => `<ellipse cx="${x}" cy="${Y}" rx="10" ry="8.5" fill="#fff" stroke="${T}" stroke-width="3"/><circle cx="${x + 4}" cy="${Y + 1}" r="4.5" fill="${T}"/>`).join('');
      case 'gross': return [L1, R1].map((x) => `<circle cx="${x}" cy="${Y}" r="8.5" fill="${T}"/><circle cx="${x + 3}" cy="${Y - 3}" r="3" fill="#fff"/>`).join('');
      case 'froh': return [L1, R1].map((x) => `<path d="M${x - 8} ${Y + 3} q8 -10 16 0" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
      case 'zwinker': return `<path d="M${L1 - 8} ${Y + 2} q8 -8 16 0" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="${R1}" cy="${Y}" rx="5" ry="6.5" fill="${T}"/>`;
      default: return [L1, R1].map((x) => `<ellipse cx="${x}" cy="${Y}" rx="5" ry="6.5" fill="${T}"/>`).join('');
    }
  }
  function mund(art) {
    switch (art) {
      case 'laecheln': return `<path d="M142 136 q8 6 16 0" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`;
      case 'grinsen': return p('M138 133 q12 0 24 0 q0 12 -12 12 q-12 0 -12 -12Z', T, `stroke="${T}" stroke-width="2" stroke-linejoin="round"`) + '<path d="M141 134 h18 v3 h-18Z" fill="#fff"/>';
      case 'staunen': return `<ellipse cx="150" cy="137" rx="4.5" ry="5.5" fill="${T}"/>`;
      default: return '';
    }
  }

  function oberteil(art, s, haut) {
    const [h, m, d] = s;
    const arme = (lang) => {
      const top = lang ? 200 : 170;
      return `<rect x="92" y="160" width="22" height="${top - 150}" rx="11" fill="${haut}" ${O}/><rect x="186" y="160" width="22" height="${top - 150}" rx="11" fill="${haut}" ${O}/>`;
    };
    const haende = `<ellipse cx="103" cy="214" rx="17" ry="20" fill="${haut}" ${O}/><ellipse cx="197" cy="214" rx="17" ry="20" fill="${haut}" ${O}/>`;
    const kurz = 'M120 140 L180 140 Q198 144 204 158 L210 178 L190 182 L190 206 L110 206 L110 182 L90 178 L96 158 Q102 144 120 140Z';
    const lang = 'M120 140 L180 140 Q198 144 204 158 L210 200 L190 202 L190 206 L110 206 L110 202 L90 200 L96 158 Q102 144 120 140Z';
    switch (art) {
      case 'longsleeve': return haende + p(lang, m) + `<path d="M110 176 v30 M190 176 v30" stroke="${d}" stroke-width="3"/>`;
      case 'hoodie': return haende + `<path d="M118 142 Q150 128 182 142 Q166 156 150 154 Q134 156 118 142Z" fill="${d}" ${O}/>` + p(lang, m) + `<path d="M124 186 h52 v14 q-26 6 -52 0Z" fill="${d}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M142 146 v18 M158 146 v18" stroke="${h}" stroke-width="3" stroke-linecap="round"/>`;
      case 'trainingsjacke': return haende + p(lang, m) + `<path d="M150 144 v62" stroke="${h === '#FFFFFF' ? '#ADADAD' : h}" stroke-width="3"/><path d="M98 160 L94 198 M202 160 L206 198" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M134 140 L150 152 L166 140" fill="none" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
      case 'streifen': {
        const id = 'st' + ++nr;
        const unter = `<rect x="92" y="160" width="22" height="50" rx="11" fill="#E4E1E6" ${O}/><rect x="186" y="160" width="22" height="50" rx="11" fill="#E4E1E6" ${O}/>`;
        return unter + haende + `<clipPath id="${id}"><path d="${kurz}"/></clipPath><path d="${kurz}" fill="${h}"/><g clip-path="url(#${id})">${[150, 162, 174, 186, 198].map((y) => `<rect x="80" y="${y}" width="140" height="6" fill="${m}"/>`).join('')}</g>` + p(kurz, 'none') + `<path d="M150 144 L144 152 L150 196 L156 152Z" fill="${T}"/>`;
      }
      case 'hemd': return arme(false) + haende + p(kurz, m) + `<path d="M150 146 v60" stroke="${d}" stroke-width="3"/><circle cx="150" cy="166" r="2" fill="${d}"/><circle cx="150" cy="182" r="2" fill="${d}"/><path d="M132 140 L150 154 L146 140 M168 140 L150 154 L154 140" fill="${h}" ${O3}/>`;
      default: return arme(false) + haende + p(kurz, m) + `<path d="M138 141 Q150 148 162 141" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    }
  }
  function hose(art, s, haut) {
    const [, m, d] = s;
    const guertel = `<rect x="110" y="200" width="80" height="10" rx="3" fill="${T}"/><rect x="144" y="201" width="12" height="8" rx="1.5" fill="none" stroke="#C9C9C9" stroke-width="2"/>`;
    if (art === 'shorts') return `<rect x="114" y="226" width="26" height="34" rx="10" fill="${haut}" ${O}/><rect x="160" y="226" width="26" height="34" rx="10" fill="${haut}" ${O}/>` + p('M110 206 L190 206 L196 238 L154 238 L150 222 L146 238 L104 238Z', m) + guertel;
    const beine = p('M110 206 L190 206 L198 264 L154 264 L150 228 L146 264 L102 264Z', m) + `<path d="M124 220 q4 20 -2 40 M176 220 q-4 20 2 40" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    const taschen = art === 'cargo' ? `<rect x="100" y="232" width="18" height="18" rx="3" fill="${d}" ${O3}/><rect x="182" y="232" width="18" height="18" rx="3" fill="${d}" ${O3}/>` : '';
    return beine + taschen + guertel;
  }
  function schuhe(art, s) {
    const [h, m, d] = s;
    const schuh = (x, spiegel) => {
      const g = spiegel ? `transform="translate(${300} 0) scale(-1 1)"` : '';
      if (art === 'boots') return `<g ${g}><path d="M104 248 L140 248 L142 266 Q154 268 152 278 L100 278 Q96 262 104 248Z" fill="${m === '#FFFFFF' ? '#A87150' : d}" ${O}/><rect x="98" y="274" width="56" height="8" rx="3" fill="${T}"/></g>`;
      const kappe = art === 'chucks' ? `<path d="M128 262 Q146 258 150 270 L128 272Z" fill="#fff" ${O3}/><path d="M112 256 l10 4 M116 252 l10 4" stroke="${T}" stroke-width="2.5"/>` : `<path d="M110 258 q10 -6 22 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
      return `<g ${g}><path d="M102 262 Q100 248 114 248 L136 248 Q152 252 152 268 L152 272 L98 272Z" fill="${m}" ${O}/>${kappe}<rect x="96" y="268" width="58" height="11" rx="5" fill="#fff" ${O}/></g>`;
    };
    return schuh(0, false) + schuh(0, true);
  }
  function extra(art) {
    switch (art) {
      case 'brille': return `<rect x="107" y="107" width="34" height="26" rx="7" fill="rgba(255,255,255,.25)" stroke="${T}" stroke-width="6"/><rect x="159" y="107" width="34" height="26" rx="7" fill="rgba(255,255,255,.25)" stroke="${T}" stroke-width="6"/><path d="M141 117 h18 M107 114 L94 110 M193 114 L206 110" stroke="${T}" stroke-width="5"/>`;
      case 'sonnenbrille': return `<rect x="105" y="108" width="38" height="24" rx="8" fill="${T}"/><rect x="157" y="108" width="38" height="24" rx="8" fill="${T}"/><path d="M143 116 h14 M105 114 L94 110 M195 114 L206 110" stroke="${T}" stroke-width="5"/><path d="M112 114 l10 0 M164 114 l10 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`;
      case 'cap': return p('M88 92 Q88 34 150 32 Q212 34 212 92Z', '#E5484D') + p('M84 92 Q150 82 216 92 Q216 104 150 100 Q84 104 84 92Z', '#B8323A') + `<circle cx="150" cy="34" r="4" fill="#B8323A" ${O3}/>`;
      case 'beanie': return p('M88 96 Q86 30 150 28 Q214 30 212 96Z', '#4CAF50') + `<rect x="84" y="80" width="132" height="20" rx="8" fill="#2E7D32" ${O}/><circle cx="150" cy="24" r="12" fill="#9BE07E" ${O}/>`;
      case 'kopfhoerer': return `<path d="M88 112 Q86 30 150 30 Q214 30 212 112" fill="none" stroke="${T}" stroke-width="9" stroke-linecap="round"/><rect x="76" y="98" width="20" height="32" rx="9" fill="#B37BA4" ${O}/><rect x="204" y="98" width="20" height="32" rx="9" fill="#B37BA4" ${O}/>`;
      case 'kette': return `<path d="M128 142 Q150 176 172 142" fill="none" stroke="#DDB35E" stroke-width="4" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="150" cy="166" r="5" fill="#DDB35E" ${O3}/>`;
      default: return '';
    }
  }

  function gueltig(a) { const o = {}; for (const k of Object.keys(OPT)) o[k] = a && OPT[k].includes(a[k]) ? a[k] : OPT[k][0]; return o; }
  function zufall() {
    const o = {}, w = (k) => OPT[k][Math.floor(Math.random() * OPT[k].length)];
    for (const k of Object.keys(OPT)) o[k] = w(k);
    if (Math.random() < 0.5) o.mund = 'keiner';
    if (Math.random() < 0.55) o.extra = 'keins';
    if (Math.random() < 0.6) o.augen = 'punkt';
    return o;
  }
  let nr = 0;
  // opts.rund: Profilbild (nur Kopf, runder Ausschnitt in dieser Hintergrundfarbe); opts.schatten
  function filzFilter(id, stark) {
    return `<filter id="${id}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="welle"/>
<feDisplacementMap in="SourceGraphic" in2="welle" scale="${stark ? 2.4 : 1.5}" xChannelSelector="R" yChannelSelector="G" result="rand"/>
<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="fein"/>
<feColorMatrix in="fein" type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.24  0 0 0 0 0.24  0 0 0 0.45 -0.2" result="fasern"/>
<feComposite in="fasern" in2="rand" operator="in" result="fasernIn"/>
<feGaussianBlur in="rand" stdDeviation="1.4" result="weich"/><feOffset in="weich" dx="0.8" dy="2.2" result="s1"/>
<feColorMatrix in="s1" type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 0.22 0" result="schatten"/>
<feMerge><feMergeNode in="schatten"/><feMergeNode in="rand"/><feMergeNode in="fasernIn"/></feMerge></filter>`;
  }
  function mensch(a, size = 200, opts = {}) {
    a = gueltig(a);
    const filz = !opts.flach && size >= 90;
    O = filz ? KANTE : KLEIN; O3 = filz ? KANTE3 : KLEIN;
    const fid = 'fz' + ++nr, defs = filz ? `<defs>${filzFilter(fid, size >= 160)}</defs>` : '', fg = filz ? ` filter="url(#${fid})"` : '';
    const haut = HAUT[a.haut], hf = HAAR[a.haarfarbe];
    const [hinten, vorne] = frisur(a.frisur, hf);
    const oben = ['cap', 'beanie'].includes(a.extra);
    const kopf = `${hinten}<circle cx="92" cy="118" r="13" fill="${haut}" ${O}/><circle cx="208" cy="118" r="13" fill="${haut}" ${O}/>
<rect x="92" y="50" width="116" height="98" rx="48" fill="${haut}" ${O}/>
${augen(a.augen)}${mund(a.mund)}${oben ? '' : vorne}${extra(a.extra)}`;
    const koerper = `${hose(a.hose, STOFF[a.hosenfarbe], haut)}${schuhe(a.schuhe, STOFF[a.schuhfarbe])}${oberteil(a.oberteil, STOFF[a.oberteilfarbe], haut)}`;
    let stiche = '';
    if (filz) {
      O = STICH; O3 = STICH3;
      const [h2, v2] = frisur(a.frisur, hf);
      const k2 = `${h2}<circle cx="92" cy="118" r="13" fill="none" ${O}/><circle cx="208" cy="118" r="13" fill="none" ${O}/><rect x="92" y="50" width="116" height="98" rx="48" fill="none" ${O}/>${oben ? '' : v2}`;
      const b2 = `${hose(a.hose, STOFF[a.hosenfarbe], haut)}${schuhe(a.schuhe, STOFF[a.schuhfarbe])}${oberteil(a.oberteil, STOFF[a.oberteilfarbe], haut)}`;
      // nur Linien mit Stich-Garn behalten, Flächen weglassen
      stiche = (b2 + k2).replace(/fill="(?!none)[^"]*"/g, 'fill="none"').replace(/<(path|rect|circle|ellipse)\b(?![^>]*stroke-dasharray)[^>]*>/g, '');
      O = KANTE; O3 = KANTE3;
    }
    if (opts.rund) {
      const id = 'mk' + ++nr;
      return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><clipPath id="${id}"><circle cx="150" cy="150" r="150"/></clipPath><g clip-path="url(#${id})"><rect width="300" height="300" fill="${opts.rund}"/><g transform="translate(-150 -46) scale(2)"><g${fg}>${koerper}${kopf}</g>${stiche}</g></g>${defs}</svg>`;
    }
    const schatten = opts.schatten === false ? '' : '<ellipse cx="150" cy="282" rx="60" ry="7" fill="rgba(60,60,60,.12)"/>';
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${schatten}<g${fg}>${koerper}${kopf}</g>${stiche}</svg>`;
  }
  window.MENSCH = { OPT, NAMEN, GRUPPEN, FARBTEILE, KOPFTEILE, HAUT, HAAR, STOFF, mensch, gueltig, zufall };
})();
