// Übungs-Bibliothek + Geräte-Bilder (flach, rund, ohne Umrisse, drei Farbstufen, kein Schwarz)
import { C } from './farben';

export const MUSKELN = [
  { id: 'brust', name: 'Brust', farbe: 'pink' },
  { id: 'ruecken', name: 'Rücken', farbe: 'blau' },
  { id: 'schultern', name: 'Schultern', farbe: 'lila' },
  { id: 'arme', name: 'Arme', farbe: 'orange' },
  { id: 'beine', name: 'Beine', farbe: 'gruen' },
  { id: 'po', name: 'Po', farbe: 'pink' },
  { id: 'bauch', name: 'Bauch', farbe: 'gelb' },
  { id: 'cardio', name: 'Cardio', farbe: 'blau' },
];

export const GERAETE = {
  maschine: 'Maschine', kh: 'Kurzhantel', lh: 'Langhantel', kabel: 'Kabelzug',
  kg: 'Körpergewicht', kb: 'Kettlebell', band: 'Band', cardio: 'Cardio-Gerät',
};

const U = (name, muskel, geraet, zeit = false) => ({ id: (muskel + '-' + name).toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-'), name, muskel, geraet, zeit });
export const UEBUNGEN = [
  U('Bankdrücken', 'brust', 'lh'), U('Schrägbankdrücken', 'brust', 'lh'), U('Kurzhantel-Bankdrücken', 'brust', 'kh'),
  U('Schrägbank mit Kurzhanteln', 'brust', 'kh'), U('Fliegende', 'brust', 'kh'), U('Brustpresse', 'brust', 'maschine'),
  U('Butterfly', 'brust', 'maschine'), U('Kabel-Crossover', 'brust', 'kabel'), U('Liegestütze', 'brust', 'kg'), U('Dips', 'brust', 'kg'),
  U('Klimmzüge', 'ruecken', 'kg'), U('Latzug', 'ruecken', 'kabel'), U('Rudern am Kabel', 'ruecken', 'kabel'),
  U('Langhantelrudern', 'ruecken', 'lh'), U('Einarmiges Kurzhantelrudern', 'ruecken', 'kh'), U('T-Bar-Rudern', 'ruecken', 'lh'),
  U('Kreuzheben', 'ruecken', 'lh'), U('Rudern an der Maschine', 'ruecken', 'maschine'), U('Face Pulls', 'ruecken', 'kabel'),
  U('Hyperextensions', 'ruecken', 'kg'),
  U('Schulterdrücken', 'schultern', 'kh'), U('Military Press', 'schultern', 'lh'), U('Schulterpresse', 'schultern', 'maschine'),
  U('Seitheben', 'schultern', 'kh'), U('Seitheben am Kabel', 'schultern', 'kabel'), U('Frontheben', 'schultern', 'kh'),
  U('Reverse Butterfly', 'schultern', 'maschine'), U('Arnold Press', 'schultern', 'kh'),
  U('Bizepscurls', 'arme', 'kh'), U('Langhantelcurls', 'arme', 'lh'), U('Hammercurls', 'arme', 'kh'), U('Curls am Kabel', 'arme', 'kabel'),
  U('Trizepsdrücken am Kabel', 'arme', 'kabel'), U('French Press', 'arme', 'lh'), U('Trizeps über Kopf', 'arme', 'kh'),
  U('Bizepsmaschine', 'arme', 'maschine'), U('Bank-Dips', 'arme', 'kg'),
  U('Kniebeugen', 'beine', 'lh'), U('Goblet Squat', 'beine', 'kh'), U('Beinpresse', 'beine', 'maschine'),
  U('Beinstrecker', 'beine', 'maschine'), U('Beinbeuger', 'beine', 'maschine'), U('Ausfallschritte', 'beine', 'kh'),
  U('Bulgarian Split Squat', 'beine', 'kh'), U('Rumänisches Kreuzheben', 'beine', 'lh'), U('Wadenheben', 'beine', 'maschine'),
  U('Kniebeugen ohne Gewicht', 'beine', 'kg'),
  U('Hip Thrust', 'po', 'lh'), U('Glute Bridge', 'po', 'kg'), U('Abduktoren-Maschine', 'po', 'maschine'),
  U('Kickbacks am Kabel', 'po', 'kabel'), U('Kettlebell Swing', 'po', 'kb'), U('Seitschritte mit Band', 'po', 'band'),
  U('Crunches', 'bauch', 'kg'), U('Plank', 'bauch', 'kg', true), U('Beinheben hängend', 'bauch', 'kg'),
  U('Russian Twist', 'bauch', 'kh'), U('Kabel-Crunch', 'bauch', 'kabel'), U('Bauchmaschine', 'bauch', 'maschine'),
  U('Mountain Climbers', 'bauch', 'kg', true),
  U('Laufband', 'cardio', 'cardio', true), U('Fahrrad', 'cardio', 'cardio', true), U('Crosstrainer', 'cardio', 'cardio', true),
  U('Rudergerät', 'cardio', 'cardio', true), U('Seilspringen', 'cardio', 'cardio', true), U('Treppensteiger', 'cardio', 'cardio', true),
];
export const uebung = (id) => UEBUNGEN.find((u) => u.id === id);
export const muskel = (id) => MUSKELN.find((m) => m.id === id);

// Vorlagen, damit niemand bei null anfangen muss (Hick's Law)
const pick = (...names) => names.map((n) => ({ uid: UEBUNGEN.find((u) => u.name === n).id, saetze: 3, wdh: UEBUNGEN.find((u) => u.name === n).zeit ? 30 : 10, gewicht: 0 }));
export const VORLAGEN = [
  { name: 'Push', farbe: 'pink', uebungen: pick('Bankdrücken', 'Schulterdrücken', 'Butterfly', 'Seitheben', 'Trizepsdrücken am Kabel') },
  { name: 'Pull', farbe: 'blau', uebungen: pick('Latzug', 'Rudern am Kabel', 'Face Pulls', 'Bizepscurls', 'Hammercurls') },
  { name: 'Beine', farbe: 'gruen', uebungen: pick('Kniebeugen', 'Beinpresse', 'Beinbeuger', 'Hip Thrust', 'Wadenheben') },
  { name: 'Ganzkörper', farbe: 'orange', uebungen: pick('Goblet Squat', 'Liegestütze', 'Rudern am Kabel', 'Schulterdrücken', 'Plank') },
];

// ---------- Bilder ----------
// Jede Übung bekommt eine Gerät-Zeichnung aus Grundformen (keine Umrisse, drei Farbstufen, kein Schwarz).
// Teile: basis (steht still), beweg (bewegt sich), gegen (Gewichtsblock fährt hoch), oben (liegt vorne drüber).
// art: y = hoch/runter, x = vor/zurück, d = schräg, r = schwingen, dreh = drehen, lauf = Laufband-Streifen
const T = C.tusche, G = C.graphit, B = C.bleistift, HAUT = C.braunH2;
const BILD_VON = {
  'Bankdrücken': 'bank_lh', 'Schrägbankdrücken': 'bank_lh',
  'Kurzhantel-Bankdrücken': 'bank_kh', 'Schrägbank mit Kurzhanteln': 'bank_kh', 'Fliegende': 'bank_kh',
  'Kabel-Crossover': 'kabel_oben', 'Latzug': 'kabel_oben', 'Face Pulls': 'kabel_oben', 'Trizepsdrücken am Kabel': 'kabel_oben', 'Kabel-Crunch': 'kabel_oben',
  'Rudern am Kabel': 'kabel_unten', 'Seitheben am Kabel': 'kabel_unten', 'Curls am Kabel': 'kabel_unten', 'Kickbacks am Kabel': 'kabel_unten',
  'Dips': 'stehend', 'Bank-Dips': 'stehend', 'Kniebeugen ohne Gewicht': 'stehend',
  'Klimmzüge': 'stange', 'Beinheben hängend': 'stange',
  'Kniebeugen': 'lh_stand', 'Military Press': 'lh_stand',
  'Beinpresse': 'beinpresse', 'Beinstrecker': 'beinmaschine', 'Beinbeuger': 'beinmaschine', 'Wadenheben': 'beinmaschine',
  'Laufband': 'laufband', 'Fahrrad': 'fahrrad', 'Crosstrainer': 'crosstrainer', 'Rudergerät': 'rudergeraet', 'Seilspringen': 'seil', 'Treppensteiger': 'treppe',
};
const STANDARD = { maschine: 'presse', kabel: 'kabel_oben', lh: 'lh_boden', kh: 'kh', kg: 'matte', kb: 'kb', band: 'band', cardio: 'laufband' };
export const bildArt = (u) => BILD_VON[u.name] || STANDARD[u.geraet];

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
const k = (cx, cy, rr, f) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${f}"/>`;

// Gewichtsblock mit Seil und Rolle (für Maschinen und Kabelzug)
function stapel(x, f, fd) {
  return {
    basis: r(x, 14, 24, 68, B, 5) + r(x + 5, 16, 2, 64, G) + r(x + 17, 16, 2, 64, G) + [58, 64, 70, 76].map((y, i) => r(x + 2, y, 20, 5, i % 2 ? fd : f, 2)).join(''),
    gegen: r(x + 11, -20, 2, 54, T) + [34, 40, 46, 52].map((y, i) => r(x + 2, y, 20, 5, i % 2 ? fd : f, 2)).join('') + r(x + 10, 44, 4, 6, G, 2),
    oben: r(x - 2, 4, 28, 6, G, 3) + k(x + 12, 12, 5, B) + k(x + 12, 12, 2, G),
  };
}
const boden = (f) => r(6, 82, 108, 4, f, 2, 'opacity="0.35"');
function figur(x, y, f, fd) { // stehende Figur aus Grundformen, Füße bei y
  return k(x, y - 50, 8, HAUT) + r(x - 10, y - 41, 20, 24, f, 9) + r(x - 9, y - 19, 7, 19, fd, 3.5) + r(x + 2, y - 19, 7, 19, fd, 3.5);
}

function teile(art, f, fd, fh) {
  const S = (x) => stapel(x, f, fd);
  switch (art) {
    case 'bank_lh': return {
      basis: r(22, 14, 7, 68, G, 3) + r(91, 14, 7, 68, G, 3) + r(17, 30, 14, 5, B, 2) + r(89, 30, 14, 5, B, 2) + r(40, 66, 6, 16, G) + r(74, 66, 6, 16, G) + r(30, 58, 60, 9, f, 4.5) + r(32, 64, 56, 3, fd, 1.5),
      beweg: r(6, 31, 108, 5, G, 2.5) + r(12, 20, 9, 27, fd, 4) + r(22, 24, 6, 19, f, 3) + r(99, 20, 9, 27, fd, 4) + r(92, 24, 6, 19, f, 3),
      art: 'y', amp: 15 };
    case 'bank_kh': { const kh = (x) => r(x, 37, 20, 4, G, 2) + r(x - 5, 31, 7, 16, f, 3) + r(x + 18, 31, 7, 16, f, 3);
      return { basis: r(40, 66, 6, 16, G) + r(74, 66, 6, 16, G) + r(26, 58, 68, 9, fd, 4.5) + r(28, 58, 64, 5, f, 2.5),
        beweg: kh(28) + kh(72), art: 'y', amp: 14 }; }
    case 'presse': { const s = S(88);
      return { basis: s.basis + r(70, 10, 8, 72, G, 3) + r(24, 56, 34, 9, f, 4.5) + r(48, 22, 10, 38, f, 5) + r(36, 64, 6, 18, G) + r(20, 78, 60, 5, G, 2.5),
        beweg: r(36, -10, 2, 46, T) + r(10, 36, 32, 6, fd, 3) + k(12, 39, 5, f), gegen: s.gegen,
        oben: s.oben + r(28, 4, 52, 7, G, 3) + k(37, 14, 5, B) + k(37, 14, 2, G), art: 'x', amp: -9, gAmp: 12 }; }
    case 'kabel_oben': { const s = S(86);
      return { basis: s.basis + r(74, 6, 8, 76, G, 3) + r(64, 78, 50, 5, G, 2.5),
        beweg: r(29, -10, 2, 54, T) + r(14, 44, 32, 6, fd, 3) + k(15, 47, 4, f) + k(45, 47, 4, f),
        gegen: s.gegen, oben: s.oben + r(18, 4, 64, 7, G, 3) + k(30, 14, 6, B) + k(30, 14, 2, G), art: 'y', amp: 14, gAmp: 12 }; }
    case 'kabel_unten': { const s = S(86);
      return { basis: s.basis + r(64, 78, 50, 5, G, 2.5),
        beweg: r(22, 67, 58, 2, T) + r(14, 58, 8, 20, fd, 4),
        gegen: s.gegen, oben: s.oben + r(74, 6, 8, 76, G, 3) + k(74, 68, 6, B) + k(74, 68, 2, G), art: 'x', amp: -14, gAmp: 12 }; }
    case 'lh_stand': return {
      basis: boden(f) + r(20, 10, 7, 72, G, 3) + r(93, 10, 7, 72, G, 3) + r(20, 8, 80, 6, G, 3) + r(14, 60, 18, 4, B, 2) + r(88, 60, 18, 4, B, 2),
      beweg: r(6, 33, 108, 5, G, 2.5) + r(12, 22, 9, 27, fd, 4) + r(22, 26, 6, 19, f, 3) + r(99, 22, 9, 27, fd, 4) + r(92, 26, 6, 19, f, 3),
      art: 'y', amp: 16 };
    case 'lh_boden': return {
      basis: boden(f),
      beweg: r(4, 59, 112, 5, G, 2.5) + k(24, 61, 20, fd) + k(24, 61, 13, f) + k(24, 61, 3, G) + k(96, 61, 20, fd) + k(96, 61, 13, f) + k(96, 61, 3, G),
      art: 'y', amp: -18 };
    case 'kh': { const kh = (x) => r(x, 51, 26, 6, G, 3) + r(x - 8, 42, 11, 24, f, 4) + r(x + 23, 42, 11, 24, f, 4) + r(x - 6, 46, 4, 16, fd, 2) + r(x + 28, 46, 4, 16, fd, 2);
      return { basis: r(8, 74, 104, 6, G, 3) + r(14, 78, 6, 6, G) + r(100, 78, 6, 6, G), beweg: kh(18) + kh(76), art: 'y', amp: -14 }; }
    case 'kb': return {
      basis: boden(f), beweg: `<path d="M46 40 Q46 20 60 20 Q74 20 74 40" stroke="${G}" stroke-width="8" fill="none"/>` + k(60, 58, 22, f) + r(46, 46, 10, 6, fh, 3) + r(42, 76, 36, 6, fd, 3),
      art: 'y', amp: -12 };
    case 'band': return {
      basis: '', beweg: `<path d="M24 45 C24 18 96 18 96 45 C96 72 24 72 24 45Z" stroke="${f}" stroke-width="10" fill="none"/><path d="M32 40 C34 28 86 28 88 40" stroke="${fd}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      art: 'p', amp: 0.14, ox: 60, oy: 45 };
    case 'stange': return {
      basis: boden(f) + r(12, 8, 7, 76, G, 3) + r(101, 8, 7, 76, G, 3),
      beweg: r(47, 6, 6, 40, HAUT, 3) + r(67, 6, 6, 40, HAUT, 3) + k(60, 40, 8, HAUT) + r(50, 48, 20, 22, f, 9) + r(51, 68, 7, 16, fd, 3.5) + r(62, 68, 7, 16, fd, 3.5),
      oben: r(12, 8, 96, 6, B, 3), art: 'y', amp: -10 };
    case 'stehend': return {
      basis: boden(f) + r(51, 64, 7, 19, fd, 3.5) + r(62, 64, 7, 19, fd, 3.5),
      beweg: k(60, 32, 8, HAUT) + r(50, 41, 20, 26, f, 9) + r(40, 44, 10, 6, HAUT, 3) + r(70, 44, 10, 6, HAUT, 3),
      art: 'y', amp: 9 };
    case 'matte': return {
      basis: r(8, 76, 104, 6, f, 3) + r(36, 58, 6, 20, HAUT, 3),
      beweg: k(30, 50, 8, HAUT) + r(38, 50, 50, 12, fd, 6, 'transform="rotate(10 60 56)"'),
      art: 'y', amp: 7 };
    case 'beinpresse': return {
      basis: r(8, 78, 104, 6, G, 3) + `<path d="M20 74 L98 22" stroke="${G}" stroke-width="6" stroke-linecap="round"/>` + r(12, 52, 30, 10, f, 5, 'transform="rotate(-20 27 57)"') + r(10, 34, 10, 26, f, 5, 'transform="rotate(-25 15 47)"') + r(24, 62, 6, 18, G),
      beweg: r(70, 24, 11, 36, fd, 4, 'transform="rotate(-34 75 42)"') + k(88, 36, 10, f) + k(88, 36, 4, fd),
      art: 'd', amp: 13 };
    case 'beinmaschine': { const s = S(88);
      return { basis: s.basis + r(30, 50, 40, 9, f, 4.5) + r(60, 18, 10, 38, f, 5) + r(46, 58, 6, 24, G) + r(20, 78, 62, 5, G, 2.5),
        beweg: r(28, 54, 6, 24, G, 3) + r(18, 70, 26, 10, fd, 5), gegen: s.gegen, oben: s.oben + k(31, 55, 5, G),
        art: 'r', amp: -40, ox: 31, oy: 55, gAmp: 12 }; }
    case 'laufband': return {
      basis: r(10, 66, 100, 12, G, 6) + r(14, 62, 92, 8, T, 4) + r(90, 20, 6, 46, G, 3) + r(80, 12, 28, 13, f, 5) + r(84, 16, 12, 4, fh, 2) + r(58, 30, 36, 5, B, 2.5),
      beweg: [24, 38, 52, 66, 80, 94].map((x) => r(x, 64, 6, 4, C.graphit, 2)).join(''),
      art: 'lauf', amp: -14 };
    case 'fahrrad': return {
      basis: r(18, 78, 84, 6, G, 3) + `<path d="M34 80 L48 38 L84 44 L92 80" stroke="${G}" stroke-width="7" fill="none" stroke-linejoin="round"/>` + r(36, 28, 24, 8, f, 4) + r(78, 30, 18, 7, fd, 3.5) + k(88, 62, 13, fd) + k(88, 62, 6, f),
      beweg: r(57, 46, 6, 28, G, 3) + r(52, 44, 14, 5, fd, 2.5) + r(54, 71, 14, 5, fd, 2.5) + k(60, 60, 5, B),
      art: 'dreh', ox: 60, oy: 60 };
    case 'crosstrainer': return {
      basis: r(14, 78, 92, 6, G, 3) + k(26, 62, 14, fd) + k(26, 62, 6, f) + r(84, 22, 7, 58, G, 3) + r(76, 14, 24, 11, f, 5) + `<path d="M30 68 L84 72" stroke="${B}" stroke-width="5" stroke-linecap="round"/>` + r(44, 66, 18, 6, fd, 3),
      beweg: r(68, 10, 6, 56, fd, 3) + r(64, 8, 14, 6, f, 3),
      art: 'r', amp: 16, ox: 71, oy: 64 };
    case 'rudergeraet': return {
      basis: r(8, 66, 98, 6, G, 3) + r(14, 70, 6, 12, G) + r(90, 70, 6, 12, G) + k(98, 56, 15, fd) + k(98, 56, 8, f) + r(76, 50, 7, 16, B, 3) + r(64, 55, 36, 2, T),
      beweg: r(26, 57, 22, 9, f, 4.5) + r(56, 48, 6, 14, fd, 3) + r(58, 55, 8, 2, T),
      art: 'x', amp: 16 };
    case 'seil': return {
      basis: boden(f),
      beweg: figur(60, 76, f, fd) + `<path d="M40 40 Q20 70 60 84 Q100 70 80 40" stroke="${fd}" stroke-width="3" fill="none"/>`,
      art: 'y', amp: -8 };
    case 'treppe': return {
      basis: r(10, 78, 100, 6, G, 3) + r(86, 14, 7, 66, G, 3) + r(76, 10, 24, 10, f, 5),
      beweg: [0, 1, 2, 3].map((i) => r(18 + i * 14, 66 - i * 12, 52 - i * 14, 10, i % 2 ? fd : f, 3)).join(''),
      art: 'y', amp: 5 };
    default: return { basis: '', art: 'y', amp: 0 };
  }
}

export function bildTeile(u) {
  const m = muskel(u.muskel) || MUSKELN[0];
  const f = C[m.farbe], fd = C[m.farbe + 'D'], fh = C[m.farbe + 'H'];
  const t = teile(bildArt(u), f, fd, fh);
  const svg = (inhalt) => (inhalt ? `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">${inhalt}</svg>` : null);
  return {
    ...t,
    hinter: svg(`<rect width="120" height="90" rx="18" fill="${fh}"/>` + t.basis),
    bewegSvg: svg(t.beweg), gegenSvg: svg(t.gegen), obenSvg: svg(t.oben),
    alle: `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="90" rx="18" fill="${fh}"/>${t.basis}${t.beweg || ''}${t.gegen || ''}${t.oben || ''}</svg>`,
  };
}
