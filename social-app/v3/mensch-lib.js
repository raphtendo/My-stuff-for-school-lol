// Talilulu-Menschen v3: flach wie Duolingo/Bitmoji-Comic. Keine Umrisse, Tiefe nur durch eine dunklere
// Stufe derselben Farbe. Große weiße Augen mit Iris, Pupille und Glanzpunkt. Nie echtes Schwarz (Tusche #3C3C3C).
(function () {
  const T = '#3C3C3C';
  const mischen = (hex, f) => { // f < 0 dunkler, f > 0 heller
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const z = f < 0 ? 0 : 255, a = Math.abs(f);
    r = Math.round(r + (z - r) * a); g = Math.round(g + (z - g) * a); b = Math.round(b + (z - b) * a);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  };
  const stufen = (m) => [mischen(m, 0.35), m, mischen(m, -0.18)]; // hell, mittel, dunkel
  const HAUT = { h1: '#FBE3D3', h2: '#F5D0B5', h3: '#E6B08A', h4: '#C98A5A', h5: '#9C6340', h6: '#6E4329' };
  const HAAR = { dunkel: '#3C3C3C', braun: '#7A4B26', hellbraun: '#B98A55', blond: '#E2BC6A', rot: '#C9622A', mauve: '#B37BA4', blau: '#14A8D8', weiss: '#E9E6EC' };
  const AUGENFARBE = { braun: '#6B4226', dunkel: '#3C3C3C', blau: '#3B8FD9', gruen: '#3FA35B', grau: '#7D8A99', hasel: '#A6763B' };
  const STOFF = {
    weiss: '#F1EEF2', tusche: '#4A4A4A', mauve: '#B37BA4', himmel: '#14BDEB', rot: '#E5484D', gruen: '#4CAF50',
    gelb: '#FFC93C', beige: '#D6C3A3', denim: '#3D5591', braun: '#6E4329', grau: '#9A9A9A', oliv: '#6F7A45', rosa: '#FF8DB8',
  };
  const OPT = {
    haut: Object.keys(HAUT),
    augen: ['punkt', 'kuller', 'gross', 'froh', 'muede', 'zwinker'],
    brauen: ['keine', 'normal', 'gebogen', 'dick'],
    mund: ['keiner', 'laecheln', 'grinsen', 'neutral', 'staunen'],
    frisur: ['wuschel', 'emo', 'kurz', 'locken', 'mittelscheitel', 'spikes', 'lang', 'dutt', 'glatze'],
    haarfarbe: Object.keys(HAAR),
    oberteil: ['tshirt', 'longsleeve', 'hoodie', 'trainingsjacke', 'streifen', 'hemd'],
    oberteilfarbe: ['mauve', 'weiss', 'tusche', 'himmel', 'rot', 'gruen', 'gelb', 'beige', 'rosa'],
    hose: ['baggy', 'cargo', 'shorts'],
    hosenfarbe: ['denim', 'tusche', 'braun', 'beige', 'grau', 'oliv'],
    schuhe: ['sneaker', 'chucks', 'boots'],
    schuhfarbe: ['weiss', 'rot', 'tusche', 'mauve', 'himmel', 'gelb'],
    extra: ['keins', 'brille', 'sonnenbrille', 'cap', 'beanie', 'kopfhoerer', 'kette'],
  };
  const NAMEN = { haut: 'Haut', augen: 'Augen', augenfarbe: 'Augenfarbe', brauen: 'Augenbrauen', mund: 'Mund', frisur: 'Frisur', haarfarbe: 'Haarfarbe', oberteil: 'Oberteil', oberteilfarbe: 'Oberteil-Farbe', hose: 'Hose', hosenfarbe: 'Hosen-Farbe', schuhe: 'Schuhe', schuhfarbe: 'Schuh-Farbe', extra: 'Extra' };
  const GRUPPEN = [
    { name: 'Gesicht', teile: ['haut', 'augen', 'brauen', 'mund'] },
    { name: 'Haare', teile: ['frisur', 'haarfarbe'] },
    { name: 'Outfit', teile: ['oberteil', 'oberteilfarbe', 'hose', 'hosenfarbe', 'schuhe', 'schuhfarbe'] },
    { name: 'Extras', teile: ['extra'] },
  ];
  const FARBTEILE = { haut: HAUT, haarfarbe: HAAR, oberteilfarbe: STOFF, hosenfarbe: STOFF, schuhfarbe: STOFF };
  const KOPFTEILE = ['haut', 'augen', 'brauen', 'mund', 'frisur', 'haarfarbe', 'extra'];

  let nr = 0;
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
  function locken(cx, cy, rx, ry, a0, a1, n) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180, b = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180, m = (a + b) / 2;
      const x1 = cx + Math.cos(a) * rx, y1 = cy + Math.sin(a) * ry, x2 = cx + Math.cos(b) * rx, y2 = cy + Math.sin(b) * ry;
      d += (i ? '' : `M${x1.toFixed(1)} ${y1.toFixed(1)} `) + `Q${(cx + Math.cos(m) * rx * 1.15).toFixed(1)} ${(cy + Math.sin(m) * ry * 1.15).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    return d;
  }
  function zacken(cx, cy, rx, ry, a0, a1, n, tief) {
    const pts = [];
    for (let i = 0; i <= n * 2; i++) { const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180, f = i % 2 ? 1 - tief : 1; pts.push((i ? 'L' : 'M') + (cx + Math.cos(a) * rx * f).toFixed(1) + ' ' + (cy + Math.sin(a) * ry * f).toFixed(1)); }
    return pts.join(' ');
  }

  // Frisur: [hinter dem Kopf, vor dem Kopf]
  function frisur(art, farbe) {
    const [h, m, d] = stufen(farbe);
    const glanz = (dd) => `<path d="${dd}" fill="none" stroke="${h}" stroke-width="5" stroke-linecap="round"/>`;
    const fuelle = `<ellipse cx="150" cy="96" rx="66" ry="50" fill="${d}"/>`;
    switch (art) {
      case 'wuschel': return [fuelle, P(zacken(150, 90, 70, 56, 178, 362, 13, 0.15) + ' L206 98 Q196 72 176 82 Q164 68 150 80 Q136 68 124 82 Q104 72 94 98Z', m) + glanz('M120 52 q12 -8 22 -4')];
      case 'emo': return [fuelle, P('M84 118 Q78 40 150 28 Q224 32 216 114 L208 94 L198 82 L190 98 L178 80 L164 100 L150 82 L134 106 L122 88 L106 114 L98 98 Z', m) + glanz('M118 46 Q150 34 184 48')];
      case 'kurz': return ['', P('M92 96 Q90 40 150 38 Q210 40 208 96 Q200 76 182 72 Q150 64 118 72 Q100 76 92 96Z', m) + glanz('M126 52 q24 -8 48 0')];
      case 'locken': return [fuelle, P(locken(150, 86, 76, 60, 170, 370, 11) + ' L208 100 Q194 74 150 72 Q106 74 92 100Z', m) + `<circle cx="126" cy="52" r="6" fill="${h}"/><circle cx="174" cy="48" r="5" fill="${h}"/>`];
      case 'mittelscheitel': return [fuelle, P('M88 114 Q82 42 150 36 Q218 42 212 114 Q206 88 186 78 Q166 74 152 82 L150 64 L148 82 Q134 74 114 78 Q94 88 88 114Z', m) + glanz('M118 50 q14 -6 24 -4 M162 48 q14 0 22 6')];
      case 'spikes': return [fuelle, P(zacken(150, 94, 70, 66, 182, 358, 7, 0.34) + ' L206 96 Q186 76 150 78 Q114 76 94 96Z', m) + glanz('M134 56 l6 -12 M162 54 l4 -12')];
      case 'lang': return [P('M86 98 Q80 40 150 34 Q220 40 214 98 L220 190 Q204 200 190 190 L190 122 L110 122 L110 190 Q96 200 80 190Z', d),
        P('M90 106 Q84 42 150 36 Q216 42 210 106 Q200 80 180 74 Q164 72 152 80 L150 62 L148 80 Q136 72 120 74 Q100 80 90 106Z', m) + glanz('M120 50 q14 -8 26 -4 M160 46 q14 0 24 8')];
      case 'dutt': return [`<circle cx="150" cy="32" r="21" fill="${m}"/><circle cx="144" cy="26" r="6" fill="${h}"/>`, P('M92 98 Q90 42 150 40 Q210 42 208 98 Q196 74 150 70 Q104 74 92 98Z', m) + glanz('M122 54 q28 -12 56 0')];
      default: return ['', ''];
    }
  }

  function augen(art, iris, brauen, haar, hautD) {
    const Y = 116, xs = [124, 176];
    const braue = { normal: (x) => `<path d="M${x - 12} ${Y - 20} q12 -6 24 0" fill="none" stroke="${haar}" stroke-width="5" stroke-linecap="round"/>`, gebogen: (x) => `<path d="M${x - 12} ${Y - 18} q12 -12 24 -2" fill="none" stroke="${haar}" stroke-width="4.5" stroke-linecap="round"/>`, dick: (x) => `<path d="M${x - 13} ${Y - 19} q13 -7 26 0" fill="none" stroke="${haar}" stroke-width="8" stroke-linecap="round"/>`, keine: () => '' }[brauen] || (() => '');
    const punkt = (x) => `<ellipse cx="${x}" cy="${Y}" rx="5.5" ry="7" fill="${T}"/><circle cx="${x + 2}" cy="${Y - 3}" r="1.9" fill="#fff"/>`;
    let inhalt = '';
    switch (art) {
      case 'kuller': inhalt = xs.map((x) => `<ellipse cx="${x}" cy="${Y}" rx="10" ry="12" fill="#fff"/><circle cx="${x + 1}" cy="${Y + 3}" r="6.5" fill="${T}"/><circle cx="${x + 3}" cy="${Y}" r="2.2" fill="#fff"/>`).join(''); break;
      case 'gross': inhalt = xs.map((x) => `<circle cx="${x}" cy="${Y}" r="9" fill="${T}"/><circle cx="${x + 3}" cy="${Y - 3}" r="3" fill="#fff"/><circle cx="${x - 3}" cy="${Y + 4}" r="1.4" fill="#fff"/>`).join(''); break;
      case 'froh': inhalt = xs.map((x) => `<path d="M${x - 8} ${Y + 3} q8 -10 16 0" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round"/>`).join(''); break;
      case 'muede': inhalt = xs.map((x) => `<path d="M${x - 8} ${Y - 1} h16 q0 9 -8 9 q-8 0 -8 -9Z" fill="${T}"/>`).join(''); break;
      case 'zwinker': inhalt = `<path d="M${xs[0] - 8} ${Y + 2} q8 -9 16 0" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round"/>` + punkt(xs[1]); break;
      default: inhalt = xs.map(punkt).join('');
    }
    return inhalt + xs.map((x) => braue(x)).join('');
  }
  function mund(art) {
    const MR = '#7A2E3B';
    switch (art) {
      case 'grinsen': return `<path d="M137 140 h26 q0 15 -13 15 q-13 0 -13 -15Z" fill="${MR}"/><path d="M139 140 h22 v4 h-22Z" fill="#fff"/><ellipse cx="150" cy="151" rx="6" ry="3" fill="#F07A8E"/>`;
      case 'neutral': return `<path d="M143 145 h14" stroke="${MR}" stroke-width="4" stroke-linecap="round"/>`;
      case 'staunen': return `<ellipse cx="150" cy="146" rx="6" ry="7.5" fill="${MR}"/>`;
      case 'keiner': return '';
      default: return `<path d="M140 141 q10 9 20 0" fill="none" stroke="${MR}" stroke-width="4.5" stroke-linecap="round"/>`;
    }
  }

  function oberteil(art, farbe, haut, hautD) {
    const [h, m, d] = stufen(farbe);
    const id = 'ob' + ++nr;
    const haende = `<ellipse cx="103" cy="214" rx="17" ry="20" fill="${haut}"/><ellipse cx="197" cy="214" rx="17" ry="20" fill="${haut}"/>`;
    const arme = (laenge, f) => `<rect x="92" y="160" width="22" height="${laenge}" rx="11" fill="${f}"/><rect x="186" y="160" width="22" height="${laenge}" rx="11" fill="${f}"/>`;
    const kurz = 'M120 140 L180 140 Q198 144 204 158 L210 178 L190 182 L190 206 L110 206 L110 182 L90 178 L96 158 Q102 144 120 140Z';
    const lang = 'M120 140 L180 140 Q198 144 204 158 L210 200 L190 202 L190 206 L110 206 L110 202 L90 200 L96 158 Q102 144 120 140Z';
    const koerper = (form, fill) => `<clipPath id="${id}"><path d="${form}"/></clipPath><path d="${form}" fill="${fill}"/><g clip-path="url(#${id})">`;
    const zu = '</g>';
    switch (art) {
      case 'longsleeve': return haende + koerper(lang, m) + zu;
      case 'hoodie': return haende + `<path d="M116 144 Q150 126 184 144 Q166 158 150 156 Q134 158 116 144Z" fill="${d}"/>` + koerper(lang, m) + `<path d="M124 186 h52 v14 q-26 6 -52 0Z" fill="${d}"/>` + zu + `<path d="M142 148 v18 M158 148 v18" stroke="${h}" stroke-width="3.5" stroke-linecap="round"/>`;
      case 'trainingsjacke': return haende + koerper(lang, m) + `<path d="M150 144 v62" stroke="${farbe === '#F1EEF2' ? '#C9C5CC' : h}" stroke-width="3"/><path d="M98 160 L93 200 M202 160 L207 200" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>` + zu + `<path d="M134 141 L150 152 L166 141" fill="none" stroke="${d}" stroke-width="4" stroke-linejoin="round"/>`;
      case 'streifen': { const [, ms, ds] = stufen(farbe); return arme(50, '#E9E6EC') + haende + koerper(kurz, '#F1EEF2') + [150, 162, 174, 186, 198].map((y) => `<rect x="80" y="${y}" width="140" height="6" fill="${ms}"/>`).join('') + zu + `<path d="M150 144 L143 153 L150 198 L157 153Z" fill="${T}"/><path d="M150 142 L144 148 L156 148Z" fill="${ds}"/>`; }
      case 'hemd': return arme(22, haut) + haende + koerper(kurz, m) + `<path d="M150 146 v60" stroke="${d}" stroke-width="3"/><circle cx="150" cy="168" r="2.5" fill="${d}"/><circle cx="150" cy="184" r="2.5" fill="${d}"/>` + zu + `<path d="M130 139 L150 155 L146 139Z M170 139 L150 155 L154 139Z" fill="${h}"/>`;
      default: return arme(22, haut) + haende + koerper(kurz, m) + zu + `<path d="M136 141 Q150 150 164 141" fill="none" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`;
    }
  }
  function hose(art, farbe, haut, hautD) {
    const [, m, d] = stufen(farbe);
    const guertel = `<rect x="110" y="200" width="80" height="10" rx="3" fill="#4A4A4A"/><rect x="143" y="201" width="14" height="8" rx="2" fill="#C9C9C9"/>`;
    if (art === 'shorts') return `<rect x="114" y="226" width="26" height="34" rx="10" fill="${haut}"/><rect x="160" y="226" width="26" height="34" rx="10" fill="${haut}"/>` + P('M110 206 L190 206 L196 238 L154 238 L150 222 L146 238 L104 238Z', m) + guertel;
    const beine = P('M110 206 L190 206 L198 264 L154 264 L150 228 L146 264 L102 264Z', m) + `<path d="M150 230 V262" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    const taschen = art === 'cargo' ? `<rect x="100" y="232" width="18" height="18" rx="3" fill="${d}"/><rect x="182" y="232" width="18" height="18" rx="3" fill="${stufen(farbe)[2]}"/>` : '';
    return beine + taschen + guertel;
  }
  function schuhe(art, farbe) {
    const [h, m, d] = stufen(farbe);
    const eins = (spiegel) => {
      const g = spiegel ? 'transform="translate(300 0) scale(-1 1)"' : '';
      if (art === 'boots') { const b = farbe === '#F1EEF2' ? '#A87150' : m; return `<g ${g}><path d="M104 246 L140 246 L142 264 Q156 266 154 278 L100 278 Q96 262 104 246Z" fill="${b}"/><rect x="98" y="272" width="58" height="9" rx="4" fill="#4A4A4A"/></g>`; }
      const kappe = art === 'chucks' ? `<path d="M130 260 Q148 258 152 270 L130 272Z" fill="#fff"/><path d="M114 254 l10 3 M118 250 l10 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : `<path d="M110 258 q10 -6 22 0" fill="none" stroke="${farbe === '#F1EEF2' ? '#D9D4DD' : h}" stroke-width="4.5" stroke-linecap="round"/>`;
      return `<g ${g}><path d="M102 262 Q100 248 114 248 L136 248 Q152 252 152 268 L152 272 L98 272Z" fill="${m}"/>${kappe}<rect x="96" y="268" width="58" height="11" rx="5" fill="${farbe === '#F1EEF2' ? '#D9D4DD' : '#FFFFFF'}"/></g>`;
    };
    return eins(false) + eins(true);
  }
  function extra(art) {
    switch (art) {
      case 'brille': return `<rect x="107" y="102" width="34" height="28" rx="9" fill="rgba(255,255,255,.18)" stroke="#4A4A4A" stroke-width="5"/><rect x="159" y="102" width="34" height="28" rx="9" fill="rgba(255,255,255,.18)" stroke="#4A4A4A" stroke-width="5"/><path d="M141 114 h18" stroke="#4A4A4A" stroke-width="5"/>`;
      case 'sonnenbrille': return `<rect x="104" y="104" width="40" height="26" rx="10" fill="#3C3C3C"/><rect x="156" y="104" width="40" height="26" rx="10" fill="#3C3C3C"/><path d="M144 112 h12" stroke="#3C3C3C" stroke-width="5"/><path d="M112 111 l12 0 M164 111 l12 0" stroke="#fff" stroke-opacity=".45" stroke-width="3.5" stroke-linecap="round"/>`;
      case 'cap': return P('M88 94 Q88 34 150 32 Q212 34 212 94Z', '#E5484D') + P('M150 32 Q212 34 212 94 L178 94 Q180 50 150 32Z', '#C73A40') + P('M84 92 Q150 82 216 92 Q216 104 150 100 Q84 104 84 92Z', '#B8323A');
      case 'beanie': return P('M88 98 Q86 30 150 28 Q214 30 212 98Z', '#4CAF50') + `<rect x="84" y="80" width="132" height="22" rx="10" fill="#3E9443"/><circle cx="150" cy="24" r="13" fill="#9BE07E"/>`;
      case 'kopfhoerer': return `<path d="M88 114 Q86 30 150 30 Q214 30 212 114" fill="none" stroke="#4A4A4A" stroke-width="9" stroke-linecap="round"/><rect x="76" y="98" width="22" height="34" rx="10" fill="#B37BA4"/><rect x="202" y="98" width="22" height="34" rx="10" fill="#9B5F8C"/>`;
      case 'kette': return `<path d="M128 142 Q150 176 172 142" fill="none" stroke="#E2BC6A" stroke-width="4" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="150" cy="166" r="6" fill="#E2BC6A"/>`;
      default: return '';
    }
  }

  function gueltig(a) { const o = {}; for (const k of Object.keys(OPT)) o[k] = a && OPT[k].includes(a[k]) ? a[k] : OPT[k][0]; return o; }
  function zufall() {
    const o = {}, w = (k) => OPT[k][Math.floor(Math.random() * OPT[k].length)];
    for (const k of Object.keys(OPT)) o[k] = w(k);
    if (Math.random() < 0.6) o.extra = 'keins';
    if (Math.random() < 0.55) o.augen = 'punkt';
    if (Math.random() < 0.55) o.mund = 'keiner';
    if (Math.random() < 0.6) o.brauen = 'keine';
    return o;
  }
  function mensch(a, size = 200, opts = {}) {
    a = gueltig(a);
    const haut = HAUT[a.haut], hautD = mischen(haut, -0.12), haar = HAAR[a.haarfarbe];
    const [hinten, vorne] = frisur(a.frisur, haar);
    const oben = ['cap', 'beanie'].includes(a.extra);
    const kid = 'kk' + ++nr;
    const KOPF = 'M140 50 H160 Q208 50 208 98 Q208 148 160 148 H140 Q92 148 92 98 Q92 50 140 50Z';
    const kopf = `${oben ? '' : hinten}
<circle cx="92" cy="114" r="13" fill="${haut}"/><circle cx="208" cy="114" r="13" fill="${haut}"/><circle cx="208" cy="114" r="6" fill="${hautD}"/><circle cx="92" cy="114" r="6" fill="${hautD}"/>
<clipPath id="${kid}"><path d="${KOPF}"/></clipPath><path d="${KOPF}" fill="${haut}"/>
${augen(a.augen, null, a.brauen, stufen(haar)[2], hautD)}${mund(a.mund)}${oben ? '' : vorne}${extra(a.extra)}`;
    const koerper = `${hose(a.hose, STOFF[a.hosenfarbe], haut, hautD)}${schuhe(a.schuhe, STOFF[a.schuhfarbe])}${oberteil(a.oberteil, STOFF[a.oberteilfarbe], haut, hautD)}`;
    if (opts.rund) {
      const id = 'mk' + ++nr;
      return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><clipPath id="${id}"><circle cx="150" cy="150" r="150"/></clipPath><g clip-path="url(#${id})"><rect width="300" height="300" fill="${opts.rund}"/><g transform="translate(-150 -44) scale(2)">${koerper}${kopf}</g></g></svg>`;
    }
    const schatten = opts.schatten === false ? '' : '<ellipse cx="150" cy="281" rx="58" ry="6" fill="rgba(60,60,60,.1)"/>';
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${schatten}${koerper}${kopf}</svg>`;
  }
  window.MENSCH = { OPT, NAMEN, GRUPPEN, FARBTEILE, KOPFTEILE, HAUT, HAAR, STOFF, AUGENFARBE, mensch, gueltig, zufall, stufen };
})();
