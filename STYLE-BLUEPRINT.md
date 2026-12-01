# Style-Blueprint für alle unsere Apps

Festgelegt am 30.11.2026. Gilt für **jede** App, die wir bauen (Artify, Talilulu und alle neuen).
Vorbild: Duolingos Design-System (siehe `design-wissen/Duolingo-Design-Guide.pdf`). Wir übernehmen die **Regeln**, nicht Duolingos Farben, Schriften oder Figuren.

## 1. Farben
- **Wenige Grundfarben:** eine Markenfarbe + Grau + Weiß. Alles andere sind sparsame Signalfarben.
- **Niemals echtes Schwarz (#000000).** Das dunkelste ist ein sehr dunkles Grau („Tusche“ #3C3C3C), auch für Text, Icons und Augen. (Duolingo: „Eel“ #4B4B4B, wir eine Stufe dunkler.)
- **Jede Farbe in drei Stufen: hell, mittel, dunkel.**
  - mittel = Fläche (Knopf, Körper einer Figur)
  - dunkel = harte Kante unter Knöpfen und Karten, Flügel/Schattenseite, kleiner farbiger Text
  - hell = Glanz, Bauch/Brust einer Figur, Hinweis-Flächen
- **Graustufen-Leiter:** Tusche #3C3C3C · Graphit #6B6B6B · Bleistift #ADADAD · Radiergummi #E5E5E5 · Papier #F7F7F7 · Leinwand #FFFFFF
- **Feste Bedeutungen:** Markenfarbe = Marke + Haupt-Aktion; Blau = Info; Grün = Erfolg; Gold/Gelb = Belohnung/Pro; dunkle Markenfarbe = Fehler.
- **Viel Weiß** (ca. 55–60 %), Markenfarbe ca. 10 %.
- **Kontrast nach WCAG:** normaler Text ≥ 4,5 : 1, große fette Schrift ≥ 3 : 1. Immer nachrechnen.
- Keine Verläufe.

## 2. Schrift (wie Duolingo: Feather Bold + DIN Next Rounded)
- **Überschriften, Logo, Zahlen:** Fredoka (600, Zahlen 700) als runde, dicke Schrift.
- **Text, Menüs, Knöpfe:** Nunito (700 Text, 800 Hinweise, 900 Knöpfe in GROSSBUCHSTABEN).
- Nie beide Schriften im selben Satz. Fließtext ≥ 14 px, Zeilenabstand ca. 140 %.
- Große, fette Zahlen sind ein Gestaltungselement (Streaks, Likes, XP).

## 3. Figuren / Maskottchen (wie Duo)
- Gebaut aus **Grundformen**: Kreise, abgerundete Rechtecke, Halbkreise, abgerundete Dreiecke. Nichts Spitzes.
- **Wenige Teile:** ca. 10–15 Formen pro Figur.
- **Drei Farbstufen** an jeder Figur (mittel Körper, dunkel Flügel/Schattenseite, hell Bauch/Glanz).
- **Keine Umrisse, keine Verläufe, keine weichen Schlagschatten.** Nur ein flacher, ovaler Bodenschatten.
- **Gefühle über Augen**, Augenbrauen und Haltung. Augen in Tusche mit weißem Glanzpunkt.
- Animation mit **Rive** (State Machine: Leerlauf, Freude, Traurig, Spricht …). Bewegungen kurz (unter 1,5–2 s), überspringbar, Trickfilm-Regeln (Ausholen, Strecken, Stauchen, Nachschwingen).

## 4. Illustration
- Flach, rund, wenige Formen, eine große Figur pro Bildschirm.
- Tiefe nur durch die dunkle Stufe derselben Farbe.
- Kleine Extras (Sterne, Funken, Herzen) als Akzente.

## 5. UI
- **3D-Knöpfe:** Fläche (mittel) + harte Unterkante 4–6 px (dunkel). Beim Tippen verschwindet die Kante, der Knopf sinkt.
- Ecken 12–16 px, große Tippflächen, **eine Haupt-Aktion pro Bildschirm** (unten).
- Weiße Knöpfe/Karten: Rand + Kante in Radiergummi.
- Tiefe nie über weiche Schatten.

## 6. Sprache
- Kurz, freundlich, Du-Form, nie gemein. Das Maskottchen spricht.
- Benachrichtigungen sparsam, abschaltbar.

## Pro App festgelegt
| App | Markenfarbe (hell / mittel / dunkel) | Maskottchen |
|---|---|---|
| Artify | Karmin #FF969E / #FF2D3D / #D81726 | roter Singvogel (Nachtigall-Form), App-Icon = Vogel-Auge oben links |
| Talilulu Fitness | siehe `fitness-app/` | eigener Charakter |
| Talilulu (Social) | **Ausnahme ab v2 (Gründer-Entscheid 01.12.2026):** weiß wie Instagram/TikTok, Systemschrift, Mauve #B37BA4 nur als Akzent, Figuren mit Umrissen in Tusche | Menschen-Figuren (großer Kopf, Punktaugen) |
