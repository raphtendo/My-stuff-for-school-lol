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

// ---------- Bilder (SVG-Text für SvgXml) ----------
const T = C.tusche, G = C.graphit, B = C.bleistift, R = C.radiergummi;
export function geraetBild(geraet, muskelId, w = 120) {
  const m = muskel(muskelId) || MUSKELN[0];
  const f = C[m.farbe], fd = C[m.farbe + 'D'], fh = C[m.farbe + 'H'];
  const bg = `<rect width="120" height="90" rx="18" fill="${fh}"/>`;
  const art = {
    maschine: `<rect x="70" y="14" width="10" height="64" rx="5" fill="${G}"/><rect x="74" y="26" width="28" height="44" rx="6" fill="${B}"/>${[30, 38, 46, 54, 62].map((y) => `<rect x="76" y="${y}" width="24" height="5" rx="2.5" fill="${f}"/>`).join('')}<rect x="24" y="52" width="38" height="10" rx="5" fill="${fd}"/><rect x="30" y="30" width="10" height="24" rx="5" fill="${fd}"/><rect x="40" y="62" width="6" height="16" rx="3" fill="${G}"/>`,
    kh: `<rect x="34" y="40" width="52" height="10" rx="5" fill="${G}"/><rect x="20" y="28" width="18" height="34" rx="7" fill="${f}"/><rect x="82" y="28" width="18" height="34" rx="7" fill="${f}"/><rect x="24" y="32" width="6" height="26" rx="3" fill="${fd}"/><rect x="90" y="32" width="6" height="26" rx="3" fill="${fd}"/>`,
    lh: `<rect x="8" y="42" width="104" height="7" rx="3.5" fill="${G}"/><rect x="18" y="20" width="12" height="50" rx="5" fill="${f}"/><rect x="31" y="27" width="8" height="36" rx="4" fill="${fd}"/><rect x="90" y="20" width="12" height="50" rx="5" fill="${f}"/><rect x="81" y="27" width="8" height="36" rx="4" fill="${fd}"/>`,
    kabel: `<rect x="72" y="10" width="12" height="70" rx="6" fill="${G}"/><circle cx="78" cy="18" r="7" fill="${B}"/><path d="M78 18 Q50 22 40 54" stroke="${T}" stroke-width="3" fill="none"/><rect x="26" y="52" width="30" height="9" rx="4.5" fill="${f}"/><rect x="88" y="34" width="20" height="36" rx="5" fill="${fd}"/>`,
    kg: `<circle cx="60" cy="24" r="11" fill="${f}"/><path d="M60 36 Q40 40 40 60 L80 60 Q80 40 60 36Z" fill="${f}"/><rect x="42" y="58" width="12" height="22" rx="6" fill="${fd}"/><rect x="66" y="58" width="12" height="22" rx="6" fill="${fd}"/><path d="M42 44 L24 58 M78 44 L96 58" stroke="${fd}" stroke-width="9" stroke-linecap="round"/>`,
    kb: `<path d="M44 34 Q44 12 60 12 Q76 12 76 34" stroke="${G}" stroke-width="9" fill="none"/><circle cx="60" cy="54" r="24" fill="${f}"/><ellipse cx="52" cy="46" rx="7" ry="4" fill="${fh}" transform="rotate(-25 52 46)"/><rect x="40" y="74" width="40" height="6" rx="3" fill="${fd}"/>`,
    band: `<path d="M24 45 C24 20 96 20 96 45 C96 70 24 70 24 45Z" stroke="${f}" stroke-width="10" fill="none"/><path d="M30 45 C30 28 90 28 90 45" stroke="${fd}" stroke-width="3" fill="none"/>`,
    cardio: `<path d="M60 74 C30 56 22 40 32 28 C40 18 54 22 60 32 C66 22 80 18 88 28 C98 40 90 56 60 74Z" fill="${f}"/><path d="M30 46 H48 L54 36 L62 56 L68 46 H90" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  }[geraet];
  return `<svg viewBox="0 0 120 90" width="${w}" height="${w * 0.75}">${bg}${art}</svg>`;
}
