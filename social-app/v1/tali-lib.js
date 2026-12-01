// Talis: Talilulus Charaktere. Eine Form für alle (Geister-Bohne), aus Grundformen,
// ohne Umrisse, jede Farbe in drei Stufen (hell, mittel, dunkel), nie echtes Schwarz.
(function () {
  const T = '#3C3C3C', G = '#6B6B6B';
  const FARBEN = {
    mauve: ['#E9C3DE', '#B37BA4', '#8F5F84'],
    rosa: ['#FFC9E0', '#FF7EB6', '#D9558F'],
    lila: ['#DCCDF5', '#9F7AE0', '#7653B8'],
    himmel: ['#A6E6F8', '#14BDEB', '#0E8FB3'],
    mint: ['#C2F0DC', '#4CCB98', '#2E9E72'],
    pfirsich: ['#FFDCC4', '#FF9F6B', '#D9773F'],
    sonne: ['#FFF0B3', '#FFD23F', '#D6A800'],
    wolke: ['#FFFFFF', '#E4DEEA', '#B9B0C6'],
  };
  const OPT = {
    farbe: Object.keys(FARBEN),
    augen: ['punkt', 'gross', 'froh', 'stern', 'muede', 'zwinker'],
    mund: ['laecheln', 'offen', 'katze', 'gerade', 'zunge'],
    kopf: ['keins', 'tolle', 'schleife', 'cap', 'muetze', 'krone', 'stern', 'ohren', 'kopfhoerer'],
    brille: ['keine', 'rund', 'sonne'],
  };
  const NAMEN = { farbe: 'Farbe', augen: 'Augen', mund: 'Mund', kopf: 'Kopf', brille: 'Brille' };
  const K = (n) => FARBEN[n];
  const BODY = 'M18 94 V50 a32 32 0 0 1 64 0 V94 q-8 -9 -16 0 q-8 -9 -16 0 q-8 -9 -16 0 q-8 -9 -16 0Z';
  let zaehler = 0;

  function sternForm(cx, cy, R, farbe, rr = 0.45) {
    const p = [];
    for (let i = 0; i < 10; i++) { const a = ((90 + i * 36) * Math.PI) / 180, r = i % 2 ? R * rr : R; p.push((cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1)); }
    return `<polygon points="${p.join(' ')}" fill="${farbe}" stroke="${farbe}" stroke-width="${(R * 0.25).toFixed(1)}" stroke-linejoin="round"/>`;
  }
  const augenTeil = {
    punkt: () => `<ellipse cx="40" cy="50" rx="4.5" ry="6" fill="${T}"/><ellipse cx="60" cy="50" rx="4.5" ry="6" fill="${T}"/><circle cx="41.6" cy="47.6" r="1.7" fill="#fff"/><circle cx="61.6" cy="47.6" r="1.7" fill="#fff"/>`,
    gross: () => `<circle cx="39" cy="50" r="7.5" fill="${T}"/><circle cx="61" cy="50" r="7.5" fill="${T}"/><circle cx="41.5" cy="47" r="2.6" fill="#fff"/><circle cx="63.5" cy="47" r="2.6" fill="#fff"/><circle cx="37" cy="53" r="1.2" fill="#fff"/><circle cx="59" cy="53" r="1.2" fill="#fff"/>`,
    froh: () => `<path d="M34.5 52 q5.5 -7 11 0 M54.5 52 q5.5 -7 11 0" stroke="${T}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    stern: () => sternForm(40, 50, 6.5, T) + sternForm(60, 50, 6.5, T),
    muede: () => `<path d="M34.5 50 q5.5 5 11 0 M54.5 50 q5.5 5 11 0" stroke="${T}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    zwinker: () => `<path d="M34.5 52 q5.5 -7 11 0" stroke="${T}" stroke-width="3.6" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="50" rx="4.5" ry="6" fill="${T}"/><circle cx="61.6" cy="47.6" r="1.7" fill="#fff"/>`,
  };
  const mundTeil = {
    laecheln: () => `<path d="M44 61 q6 6 12 0" stroke="${T}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    offen: () => `<path d="M43.5 60 q6.5 10 13 0Z" fill="${T}" stroke="${T}" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="50" cy="65" rx="3.2" ry="1.8" fill="${K('rosa')[1]}"/>`,
    katze: () => `<path d="M42 60.5 q4 4.5 8 0 q4 4.5 8 0" stroke="${T}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    gerade: () => `<path d="M45 62 h10" stroke="${T}" stroke-width="3.2" stroke-linecap="round"/>`,
    zunge: () => `<path d="M44 60 q6 6 12 0" stroke="${T}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M50.5 62.5 h4.5 v2.5 a2.25 2.25 0 0 1 -4.5 0Z" fill="${K('rosa')[1]}"/>`,
  };
  // hinten = hinter dem Körper, vorne = davor
  const kopfTeil = {
    keins: () => ['', ''],
    tolle: (f) => ['', `<path d="M48 19 q-6 -9 3 -14 q-2 6 4 9 q-2 3 -7 5Z" fill="${f[2]}"/>`],
    schleife: () => { const r = K('rosa'); return ['', `<path d="M68 21 L57 13 Q55 22 60 27Z M68 21 L79 13 Q81 22 76 27Z" fill="${r[1]}" stroke="${r[1]}" stroke-width="2" stroke-linejoin="round"/><circle cx="68" cy="21" r="4.2" fill="${r[2]}"/>`]; },
    cap: () => { const b = K('himmel'); return ['', `<path d="M20 38 Q21 14 50 14 Q79 14 80 38Z" fill="${b[1]}"/><path d="M50 33 H88 Q92 33 91 37 Q90 40 85 40 H50Z" fill="${b[2]}"/><circle cx="50" cy="15" r="3" fill="${b[2]}"/>`]; },
    muetze: () => { const o = K('pfirsich'); return ['', `<path d="M19 42 Q19 12 50 12 Q81 12 81 42Z" fill="${o[1]}"/><rect x="16" y="35" width="68" height="10" rx="5" fill="${o[2]}"/><circle cx="50" cy="10" r="6.5" fill="${o[0]}"/>`]; },
    krone: () => { const s = K('sonne'); return ['', `<path d="M34 24 V9 L42 16 L50 5 L58 16 L66 9 V24Z" fill="${s[1]}" stroke="${s[1]}" stroke-width="2" stroke-linejoin="round"/><rect x="33" y="20" width="34" height="6" rx="3" fill="${s[2]}"/>`]; },
    stern: (f) => ['', `<path d="M50 19 V9" stroke="${f[2]}" stroke-width="3" stroke-linecap="round"/>` + sternForm(50, 6, 6.5, K('sonne')[1])],
    ohren: (f) => [`<ellipse cx="29" cy="24" rx="8" ry="15" fill="${f[1]}" transform="rotate(-22 29 24)"/><ellipse cx="29" cy="25" rx="4" ry="9" fill="${f[0]}" transform="rotate(-22 29 25)"/><ellipse cx="71" cy="24" rx="8" ry="15" fill="${f[1]}" transform="rotate(22 71 24)"/><ellipse cx="71" cy="25" rx="4" ry="9" fill="${f[0]}" transform="rotate(22 71 25)"/>`, ''],
    kopfhoerer: () => { const r = K('lila'); return ['', `<path d="M19 50 Q19 13 50 13 Q81 13 81 50" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="11" y="42" width="12" height="19" rx="6" fill="${r[1]}"/><rect x="77" y="42" width="12" height="19" rx="6" fill="${r[1]}"/>`]; },
  };
  const brilleTeil = {
    keine: () => '',
    rund: () => `<circle cx="40" cy="50" r="9" fill="rgba(255,255,255,.28)" stroke="${T}" stroke-width="2.4"/><circle cx="60" cy="50" r="9" fill="rgba(255,255,255,.28)" stroke="${T}" stroke-width="2.4"/><path d="M49 49 q1 -2 2 0" stroke="${T}" stroke-width="2.4" fill="none"/>`,
    sonne: () => `<rect x="29" y="43" width="20" height="13" rx="6" fill="${T}"/><rect x="51" y="43" width="20" height="13" rx="6" fill="${T}"/><rect x="47" y="46" width="6" height="3" rx="1.5" fill="${T}"/><path d="M33 47 l5 0 M55 47 l5 0" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>`,
  };

  function gueltig(a) {
    const o = {};
    for (const k of Object.keys(OPT)) o[k] = a && OPT[k].includes(a[k]) ? a[k] : OPT[k][0];
    return o;
  }
  function zufall() {
    const o = {};
    for (const k of Object.keys(OPT)) o[k] = OPT[k][Math.floor(Math.random() * OPT[k].length)];
    if (Math.random() < 0.5) o.brille = 'keine';
    return o;
  }
  // Gibt einen SVG-Text zurück. opts.schatten: Bodenschatten, opts.rund: runder Hintergrund (Profilbild)
  function tali(a, size = 100, opts = {}) {
    a = gueltig(a);
    const f = FARBEN[a.farbe], id = 'tl' + ++zaehler;
    const [hinten, vorne] = kopfTeil[a.kopf](f);
    const kreis = opts.rund ? `<clipPath id="${id}k"><circle cx="50" cy="50" r="50"/></clipPath><circle cx="50" cy="50" r="50" fill="${opts.rund}"/>` : '';
    const zoom = opts.rund ? `clip-path="url(#${id}k)"><g transform="translate(-9 2) scale(1.18)"` : '><g';
    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${kreis}<g ${zoom}>
${opts.schatten !== false && !opts.rund ? '<ellipse cx="50" cy="97" rx="27" ry="3" fill="rgba(60,60,60,.09)"/>' : ''}
${hinten}
<clipPath id="${id}"><path d="${BODY}"/></clipPath>
<path d="${BODY}" fill="${f[1]}"/>
<g clip-path="url(#${id})"><ellipse cx="88" cy="64" rx="22" ry="48" fill="${f[2]}"/><ellipse cx="33" cy="33" rx="6.5" ry="10" fill="${f[0]}" transform="rotate(-28 33 33)"/></g>
<ellipse cx="30" cy="61" rx="6" ry="3.8" fill="#FF8FB8" fill-opacity=".55"/><ellipse cx="70" cy="61" rx="6" ry="3.8" fill="#FF8FB8" fill-opacity=".55"/>
${augenTeil[a.augen]()}${mundTeil[a.mund]()}${brilleTeil[a.brille]()}${vorne}</g></g></svg>`;
  }
  // Logo: umgedrehter Stern, obere Spitzen verbunden
  function logoStern(size, farbe = '#B37BA4', bruecke = farbe) {
    const R = 74, cx = 100, cy = 104, pts = [];
    for (let i = 0; i < 10; i++) { const a = ((90 + i * 36) * Math.PI) / 180, r = i % 2 ? R * 0.42 : R; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r].map((v) => v.toFixed(1))); }
    const sw = R * 0.16;
    return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true"><polygon points="${pts[4]} ${pts[5]} ${pts[6]}" fill="${bruecke}" stroke="${bruecke}" stroke-width="${sw}" stroke-linejoin="round"/><polygon points="${pts.join(' ')}" fill="${farbe}" stroke="${farbe}" stroke-width="${sw}" stroke-linejoin="round"/></svg>`;
  }
  // Maskottchen: Geister-Stern mit Gesicht
  function maskottchen(size, laune = 'froh') {
    const g = {
      froh: `<ellipse cx="86" cy="98" rx="7" ry="10" fill="${T}"/><ellipse cx="114" cy="98" rx="7" ry="10" fill="${T}"/><circle cx="88" cy="94" r="2.6" fill="#fff"/><circle cx="116" cy="94" r="2.6" fill="#fff"/><path d="M92 114 q8 8 16 0" stroke="${T}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
      jubel: `<path d="M78 100 q8 -10 16 0 M106 100 q8 -10 16 0" stroke="${T}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 110 q10 14 20 0Z" fill="${T}"/>`,
      wow: `<circle cx="86" cy="98" r="9" fill="${T}"/><circle cx="114" cy="98" r="9" fill="${T}"/><circle cx="89" cy="94" r="3" fill="#fff"/><circle cx="117" cy="94" r="3" fill="#fff"/><ellipse cx="100" cy="117" rx="5" ry="6" fill="${T}"/>`,
    }[laune];
    return logoStern(size, '#B37BA4', '#D99AC5').replace('</svg>', `<ellipse cx="75" cy="112" rx="9" ry="6" fill="#D99AC5"/><ellipse cx="125" cy="112" rx="9" ry="6" fill="#D99AC5"/>${g}</svg>`);
  }
  window.TALI = { FARBEN, OPT, NAMEN, tali, gueltig, zufall, logoStern, maskottchen };
})();
