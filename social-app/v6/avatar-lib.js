// Talulu-Avatar nach der Zeichnung „AVATAR LIKE THIS!“: runder Kopf mit Haaren, austauschbares Gesicht,
// T-Shirt, schwebende runde Hände und schwebende ovale Füße. Dünne Linie in Tusche (#3C3C3C, nie Schwarz), flache Farben.
(function () {
  const T = '#3C3C3C';
  const L = `stroke="${T}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;
  const HAUT = { h1: '#FBE3D3', h2: '#F5D0B5', h3: '#E6B08A', h4: '#C98A5A', h5: '#9C6340', h6: '#6E4329' };
  const HAAR = { braun: '#7A4B26', dunkel: '#3C3C3C', blond: '#E2BC6A', rot: '#C9622A', hellbraun: '#B98A55', mauve: '#B37BA4', blau: '#3B8FD9', rosa: '#F2A1C0' };
  const STOFF = { weiss: '#FFFFFF', tusche: '#4A4A4A', mauve: '#B37BA4', gold: '#C9A24A', himmel: '#4AA8E0', rot: '#E5484D', gruen: '#4CAF50', gelb: '#FFD23F', beige: '#D6C3A3', rosa: '#F2A1C0' };
  const WANGEN = { keine: null, rosa: '#F59AB0' };
  const OPT = {
    haut: Object.keys(HAUT),
    gesicht: ['punkte', 'striche', 'froh', 'nachdenklich', 'zwinker', 'staunen', 'muede'],
    wangen: Object.keys(WANGEN),
    frisur: ['zacken', 'locken', 'kurz', 'pony', 'lang', 'dutt', 'glatze'],
    haarfarbe: Object.keys(HAAR),
    shirt: ['tshirt', 'pulli', 'hoodie', 'raglan', 'streifen'],
    farbe1: ['weiss', 'mauve', 'tusche', 'gold', 'himmel', 'rot', 'gruen', 'gelb', 'beige', 'rosa'],
    farbe2: ['tusche', 'weiss', 'mauve', 'gold', 'himmel', 'rot', 'gruen', 'gelb', 'beige', 'rosa'],
    motiv: ['keins', 'stern', 'blitz', 'herz', 'smiley'],
    schuhfarbe: ['tusche', 'weiss', 'mauve', 'rot', 'himmel', 'gold'],
    extra: ['keins', 'brille', 'sonnenbrille', 'cap', 'muetze', 'kopfhoerer', 'schleife'],
  };
  const NAMEN = { haut: 'Haut', gesicht: 'Gesicht', wangen: 'Bäckchen', frisur: 'Frisur', haarfarbe: 'Haarfarbe', shirt: 'Shirt', farbe1: 'Farbe', farbe2: 'Zweitfarbe', motiv: 'Motiv', schuhfarbe: 'Schuhe', extra: 'Extra' };
  const GRUPPEN = [
    { name: 'Gesicht', teile: ['haut', 'gesicht', 'wangen'] },
    { name: 'Haare', teile: ['frisur', 'haarfarbe'] },
    { name: 'Outfit', teile: ['shirt', 'farbe1', 'farbe2', 'motiv', 'schuhfarbe'] },
    { name: 'Extras', teile: ['extra'] },
  ];
  const FARBTEILE = { haut: HAUT, haarfarbe: HAAR, farbe1: STOFF, farbe2: STOFF, schuhfarbe: STOFF, wangen: { keine: '#FFFFFF', rosa: '#F59AB0' } };
  const KOPFTEILE = ['haut', 'gesicht', 'wangen', 'frisur', 'haarfarbe', 'extra'];
  const P = (d, f) => `<path d="${d}" fill="${f}" ${L}/>`;
  const KX = 150, KY = 98, KR = 60; // Kopf
  let nr = 0;

  function zacken(cx, cy, r, a0, a1, n, tief) {
    const pts = [];
    for (let i = 0; i <= n * 2; i++) { const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180, f = i % 2 ? 1 - tief : 1; pts.push((i ? 'L' : 'M') + (cx + Math.cos(a) * r * f).toFixed(1) + ' ' + (cy + Math.sin(a) * r * f).toFixed(1)); }
    return pts.join(' ');
  }
  function locken(cx, cy, rx, ry, a0, a1, n) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180, b = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180, m = (a + b) / 2;
      d += (i ? '' : `M${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)} `) + `Q${(cx + Math.cos(m) * rx * 1.16).toFixed(1)} ${(cy + Math.sin(m) * ry * 1.16).toFixed(1)} ${(cx + Math.cos(b) * rx).toFixed(1)} ${(cy + Math.sin(b) * ry).toFixed(1)} `;
    }
    return d;
  }
  // [hinter dem Kopf, vor dem Kopf]
  function haare(art, f) {
    switch (art) {
      case 'zacken': return ['', P(zacken(KX, KY + 4, KR + 12, 192, 348, 7, 0.28) + ` L${KX + 56} ${KY - 4} Q${KX} ${KY - 34} ${KX - 56} ${KY - 4} Z`, f)];
      case 'locken': return [P(locken(KX, KY + 4, KR + 10, KR + 14, 150, 390, 12) + 'Z', f), P(`M${KX - 58} ${KY - 4} Q${KX - 52} ${KY - 64} ${KX} ${KY - 64} Q${KX + 52} ${KY - 64} ${KX + 58} ${KY - 4} Q${KX + 30} ${KY - 30} ${KX} ${KY - 28} Q${KX - 30} ${KY - 30} ${KX - 58} ${KY - 4}Z`, f)];
      case 'kurz': return ['', P(`M${KX - 60} ${KY - 2} Q${KX - 58} ${KY - 64} ${KX} ${KY - 64} Q${KX + 58} ${KY - 64} ${KX + 60} ${KY - 2} Q${KX + 30} ${KY - 26} ${KX} ${KY - 26} Q${KX - 30} ${KY - 26} ${KX - 60} ${KY - 2}Z`, f)];
      case 'pony': return ['', P(`M${KX - 61} ${KY + 6} Q${KX - 60} ${KY - 66} ${KX} ${KY - 66} Q${KX + 60} ${KY - 66} ${KX + 61} ${KY + 2} L${KX + 48} ${KY - 14} L${KX + 30} ${KY - 4} L${KX + 18} ${KY - 22} L${KX} ${KY - 6} L${KX - 18} ${KY - 24} L${KX - 34} ${KY - 2} L${KX - 48} ${KY - 16}Z`, f)];
      case 'lang': return [P(`M${KX - 66} ${KY} Q${KX - 66} ${KY - 70} ${KX} ${KY - 70} Q${KX + 66} ${KY - 70} ${KX + 66} ${KY} L${KX + 70} ${KY + 88} Q${KX + 52} ${KY + 98} ${KX + 40} ${KY + 86} L${KX - 40} ${KY + 86} Q${KX - 52} ${KY + 98} ${KX - 70} ${KY + 88}Z`, f),
        P(`M${KX - 60} ${KY} Q${KX - 58} ${KY - 64} ${KX} ${KY - 64} Q${KX + 58} ${KY - 64} ${KX + 60} ${KY} Q${KX + 40} ${KY - 30} ${KX + 4} ${KY - 34} L${KX} ${KY - 50} L${KX - 4} ${KY - 34} Q${KX - 40} ${KY - 30} ${KX - 60} ${KY}Z`, f)];
      case 'dutt': return [`<circle cx="${KX}" cy="${KY - 70}" r="20" fill="${f}" ${L}/>`, P(`M${KX - 60} ${KY - 4} Q${KX - 58} ${KY - 62} ${KX} ${KY - 62} Q${KX + 58} ${KY - 62} ${KX + 60} ${KY - 4} Q${KX + 30} ${KY - 30} ${KX} ${KY - 30} Q${KX - 30} ${KY - 30} ${KX - 60} ${KY - 4}Z`, f)];
      default: return ['', ''];
    }
  }
  function gesicht(art) {
    const Y = KY + 12, xs = [KX - 22, KX + 22];
    switch (art) {
      case 'striche': return xs.map((x) => `<path d="M${x} ${Y - 9} v16" stroke="${T}" stroke-width="5.5" stroke-linecap="round"/>`).join('');
      case 'froh': return xs.map((x) => `<path d="M${x - 9} ${Y + 4} q9 -12 18 0" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`).join('');
      case 'nachdenklich': return [KX - 22, KX, KX + 22].map((x) => `<circle cx="${x}" cy="${Y}" r="5" fill="${T}"/>`).join('');
      case 'zwinker': return `<path d="M${xs[0] - 9} ${Y + 3} q9 -11 18 0" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${xs[1]}" cy="${Y}" rx="6" ry="8" fill="${T}"/>`;
      case 'staunen': return xs.map((x) => `<ellipse cx="${x}" cy="${Y - 2}" rx="6" ry="8" fill="${T}"/>`).join('') + `<ellipse cx="${KX}" cy="${Y + 24}" rx="6" ry="7" fill="${T}"/>`;
      case 'muede': return xs.map((x) => `<path d="M${x - 9} ${Y} h18" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`).join('');
      default: return xs.map((x) => `<ellipse cx="${x}" cy="${Y}" rx="6.5" ry="8.5" fill="${T}"/>`).join('');
    }
  }
  function motiv(art, farbe) {
    const g = ['#FFFFFF', '#FFD23F', '#D6C3A3', '#F2A1C0', '#C9A24A'].includes(farbe) ? T : '#FFFFFF', y = 206;
    switch (art) {
      case 'stern': { const p = []; for (let i = 0; i < 10; i++) { const a = ((90 + i * 36) * Math.PI) / 180, r = i % 2 ? 6 : 13; p.push((150 + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${g}" stroke="${g}" stroke-width="2" stroke-linejoin="round"/>`; }
      case 'blitz': return `<path d="M152 ${y - 14} l-10 16 h9 l-6 14 l16 -20 h-9 l6 -10Z" fill="${g}"/>`;
      case 'herz': return `<path d="M150 ${y + 12} C134 ${y + 1} 134 ${y - 12} 143 ${y - 12} C147 ${y - 12} 150 ${y - 8} 150 ${y - 6} C150 ${y - 8} 153 ${y - 12} 157 ${y - 12} C166 ${y - 12} 166 ${y + 1} 150 ${y + 12}Z" fill="#E5487A"/>`;
      case 'smiley': return `<circle cx="150" cy="${y}" r="12" fill="#FFD23F" stroke="${T}" stroke-width="2"/><circle cx="146" cy="${y - 3}" r="1.8" fill="${T}"/><circle cx="154" cy="${y - 3}" r="1.8" fill="${T}"/><path d="M145 ${y + 4} q5 5 10 0" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`;
      default: return '';
    }
  }
  function shirt(art, f1, f2) {
    const kurz = 'M120 166 L180 166 Q196 168 206 182 L214 198 L192 210 L186 200 L186 240 L114 240 L114 200 L108 210 L86 198 L94 182 Q104 168 120 166Z';
    const lang = 'M120 166 L180 166 Q196 168 206 182 L222 224 L200 232 L186 204 L186 240 L114 240 L114 204 L100 232 L78 224 L94 182 Q104 168 120 166Z';
    const kragen = `<path d="M136 167 Q150 178 164 167" fill="none" ${L}/>`;
    switch (art) {
      case 'pulli': return P(lang, f1) + kragen;
      case 'hoodie': return `<path d="M118 172 Q150 146 182 172 Q166 186 150 184 Q134 186 118 172Z" fill="${f2}" ${L}/>` + P(lang, f1) + P('M126 214 h48 v14 q-24 6 -48 0Z', f2) + `<path d="M142 176 v16 M158 176 v16" ${L}/>`;
      case 'raglan': { const id = 'rg' + ++nr; return P(kurz, f1) + `<clipPath id="${id}"><path d="${kurz}"/></clipPath><path d="M86 160 L136 166 Q150 186 164 166 L214 160 L214 214 L186 204 L176 182 Q150 200 124 182 L114 204 L86 214Z" fill="${f2}" clip-path="url(#${id})"/>` + `<path d="${kurz}" fill="none" ${L}/>` + kragen; }
      case 'streifen': { const id = 'st' + ++nr; return P(kurz, f1) + `<clipPath id="${id}"><path d="${kurz}"/></clipPath><g clip-path="url(#${id})">${[184, 202, 220].map((y) => `<rect x="80" y="${y}" width="140" height="8" fill="${f2}"/>`).join('')}</g><path d="${kurz}" fill="none" ${L}/>` + kragen; }
      default: return P(kurz, f1) + kragen;
    }
  }
  function extra(art) {
    const Y = KY + 12;
    switch (art) {
      case 'brille': return `<circle cx="${KX - 22}" cy="${Y}" r="15" fill="rgba(255,255,255,.25)" ${L}/><circle cx="${KX + 22}" cy="${Y}" r="15" fill="rgba(255,255,255,.25)" ${L}/><path d="M${KX - 7} ${Y} h14" ${L}/>`;
      case 'sonnenbrille': return `<rect x="${KX - 40}" y="${Y - 11}" width="34" height="22" rx="9" fill="${T}"/><rect x="${KX + 6}" y="${Y - 11}" width="34" height="22" rx="9" fill="${T}"/><path d="M${KX - 6} ${Y - 4} h12" ${L}/><path d="M${KX - 33} ${Y - 5} h10 M${KX + 13} ${Y - 5} h10" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`;
      case 'cap': return P(`M${KX - 60} ${KY - 8} Q${KX - 60} ${KY - 70} ${KX} ${KY - 70} Q${KX + 60} ${KY - 70} ${KX + 60} ${KY - 8}Z`, '#E5484D') + P(`M${KX - 64} ${KY - 8} Q${KX} ${KY - 20} ${KX + 74} ${KY - 8} Q${KX + 74} ${KY + 2} ${KX} ${KY - 2} Q${KX - 64} ${KY + 2} ${KX - 64} ${KY - 8}Z`, '#B8323A');
      case 'muetze': return P(`M${KX - 62} ${KY - 4} Q${KX - 62} ${KY - 74} ${KX} ${KY - 74} Q${KX + 62} ${KY - 74} ${KX + 62} ${KY - 4}Z`, '#4CAF50') + `<rect x="${KX - 66}" y="${KY - 24}" width="132" height="22" rx="10" fill="#3E9443" ${L}/><circle cx="${KX}" cy="${KY - 78}" r="12" fill="#C9F0B4" ${L}/>`;
      case 'kopfhoerer': return `<path d="M${KX - 64} ${KY + 10} Q${KX - 66} ${KY - 70} ${KX} ${KY - 70} Q${KX + 66} ${KY - 70} ${KX + 64} ${KY + 10}" fill="none" stroke="${T}" stroke-width="8" stroke-linecap="round"/><rect x="${KX - 78}" y="${KY - 6}" width="22" height="34" rx="10" fill="#B37BA4" ${L}/><rect x="${KX + 56}" y="${KY - 6}" width="22" height="34" rx="10" fill="#B37BA4" ${L}/>`;
      case 'schleife': return P(`M${KX + 34} ${KY - 50} L${KX + 14} ${KY - 62} Q${KX + 10} ${KY - 44} ${KX + 18} ${KY - 36}Z M${KX + 34} ${KY - 50} L${KX + 54} ${KY - 62} Q${KX + 58} ${KY - 44} ${KX + 50} ${KY - 36}Z`, '#F2A1C0') + `<circle cx="${KX + 34}" cy="${KY - 50}" r="6" fill="#E5487A" ${L}/>`;
      default: return '';
    }
  }

  function gueltig(a) { const o = {}; for (const k of Object.keys(OPT)) o[k] = a && OPT[k].includes(a[k]) ? a[k] : OPT[k][0]; return o; }
  function zufall() {
    const o = {}, w = (k) => OPT[k][Math.floor(Math.random() * OPT[k].length)];
    for (const k of Object.keys(OPT)) o[k] = w(k);
    if (Math.random() < 0.5) o.gesicht = 'punkte';
    if (Math.random() < 0.6) o.extra = 'keins';
    if (Math.random() < 0.5) o.motiv = 'keins';
    if (o.farbe1 === o.farbe2) o.farbe2 = o.farbe1 === 'tusche' ? 'weiss' : 'tusche';
    return o;
  }
  // opts.rund: Profilbild (nur Kopf); opts.schatten: false ohne Bodenschatten
  function mensch(a, size = 200, opts = {}) {
    a = gueltig(a);
    const haut = HAUT[a.haut], hf = HAAR[a.haarfarbe], [hinten, vorne] = haare(a.frisur, hf);
    const oben = ['cap', 'muetze'].includes(a.extra), wange = WANGEN[a.wangen];
    const kopf = `${oben ? '' : hinten}<circle cx="${KX}" cy="${KY}" r="${KR}" fill="${haut}" ${L}/>
${wange ? `<ellipse cx="${KX - 38}" cy="${KY + 30}" rx="9" ry="6" fill="${wange}" opacity=".8"/><ellipse cx="${KX + 38}" cy="${KY + 30}" rx="9" ry="6" fill="${wange}" opacity=".8"/>` : ''}
${gesicht(a.gesicht)}${oben ? '' : vorne}${extra(a.extra)}`;
    const schuh = STOFF[a.schuhfarbe];
    const koerper = `<ellipse cx="126" cy="266" rx="22" ry="11" fill="${schuh}" ${L}/><ellipse cx="174" cy="266" rx="22" ry="11" fill="${schuh}" ${L}/>
${shirt(a.shirt, STOFF[a.farbe1], STOFF[a.farbe2])}${motiv(a.motiv, STOFF[a.farbe1])}
<circle cx="${a.shirt === 'tshirt' || a.shirt === 'raglan' || a.shirt === 'streifen' ? 74 : 66}" cy="${a.shirt === 'tshirt' || a.shirt === 'raglan' || a.shirt === 'streifen' ? 216 : 240}" r="13" fill="${haut}" ${L}/><circle cx="${a.shirt === 'tshirt' || a.shirt === 'raglan' || a.shirt === 'streifen' ? 226 : 234}" cy="${a.shirt === 'tshirt' || a.shirt === 'raglan' || a.shirt === 'streifen' ? 216 : 240}" r="13" fill="${haut}" ${L}/>`;
    if (opts.rund) {
      const id = 'ak' + ++nr;
      return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><clipPath id="${id}"><circle cx="150" cy="150" r="150"/></clipPath><g clip-path="url(#${id})"><rect width="300" height="300" fill="${opts.rund}"/><g transform="translate(-105 -42) scale(1.7)">${koerper}${kopf}</g></g></svg>`;
    }
    const schatten = opts.schatten === false ? '' : '<ellipse cx="150" cy="286" rx="62" ry="6" fill="rgba(60,60,60,.1)"/>';
    return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${schatten}${koerper}${kopf}</svg>`;
  }
  window.MENSCH = { OPT, NAMEN, GRUPPEN, FARBTEILE, KOPFTEILE, HAUT, HAAR, STOFF, mensch, gueltig, zufall };
})();
