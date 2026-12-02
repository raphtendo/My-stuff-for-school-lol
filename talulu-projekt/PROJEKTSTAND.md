# PROJEKTSTAND – Talulu

Stand: 02.12.2026 · Prototyp-Version 6 · Gründer: Raphael (Raphi), 17, Schüler

> Diese Datei ist die wichtigste im Repo. Jeder neue Chat liest sie zuerst und aktualisiert sie am Ende jeder Arbeit.

---

## 1. App-Name und Idee in 3 Sätzen

**Talulu** (vorher „Talilulu“) ist eine Social-Media-App für Schüler und Gen Z, in der man echte Momente schnell snappt: Pausenhof, Klassenfahrt, letzter Schultag. Die Momente landen in einem TikTok-artigen Vollbild-Feed, der fair sortiert ist (jeder neue Post hat die gleiche Chance, kein geheimer Algorithmus) und statt Hashtags bis zu 5 Kategorien nutzt. Jeder hat einen eigenen, simplen Cartoon-Avatar, Freunde verbindet man per Username, und das Leitbild lautet „Live in the moment(s)“.

**Name-Story:** „Ta(li)“ = Indonesisch/Malaiisch für Seil, Band, Verbindung (die Nutzer). „lulu“ von „delulu“ (Tagträumer = der Gründer). Satz: „Ich war delulu. Jetzt verbindet mein Traum Menschen.“

## 2. Zielgruppe und wichtigste Funktionen

**Zielgruppe:** Schüler und Gen Z (ca. 13–20) in Deutschland/EU. Start an der eigenen Schule, nur mit Einladung.

**Kern-Moment:** In der Schule holt man schnell das Handy raus, um Erinnerungen festzuhalten. Genau dafür ist Talulu.

**Wichtigste Funktionen:**
1. **Snapshots:** Foto aufnehmen oder wählen (9:16), Look-Filter, bis zu 5 Kategorien, Beschreibung, Sichtbarkeit „Nur Freunde“ (Standard) oder „Für alle“.
2. **Feed wie TikTok:** vertikal wischen. Rechts Upvote, Downvote, Kommentare, Merken, Senden. Unten links Lupe → Beschreibung im unteren linken Viertel. Doppeltippen = Upvote. Oben „Freunde | Für dich“.
3. **Fairer Feed:** offene Hot-Formel (Reddit-Stil), natürliches Ende („Du hast alles gesehen“).
4. **Freunde-Feed mit Sperre:** Momente von heute sieht man erst, wenn man selbst heute gesnappt hat (BeReal-Prinzip).
5. **Avatar-Baukasten:** simpler Cartoon-Mensch (siehe Entscheidungen), Vorlagen, Zufall, Rückgängig.
6. **Entdecken:** Suche + Kategorien + Raster.
7. **Freunde:** per Username adden, Anfragen, an mich gesendete Momente.
8. **Profil:** ganze Figur, Zahlen, Bio, Streak, Memories, Gespeichert, bei Freunden beide Figuren nebeneinander.
9. **Sicherheit:** Melden, Blockieren, Löschen, Alters-Häkchen.

## 3. Alle getroffenen Entscheidungen

### Name und Marke
- Name: **Talulu** (seit 02.12.2026). „Talu“ ist durchgestrichen, nicht verwenden.
- Leitsätze (englisch): „Live in the moment(s)“, „The only social media you'll ever need“, „What BeReal could've been“.

### Logo (vom Gründer fest gemerkt)
- Umgedrehter Fünfzack (eine Spitze unten, zwei oben).
- **v2 (Umriss) = exaktes Logo** („EXACT LOGO!“ auf Blatt 2).
- **Gefüllt = v2-Umriss ausgefüllt.** Aktuell in der App (`LOGO_STIL = 'gefuellt'` in `app/index.html`).
- **Cartoon = Cartoon-Stern von Blatt 4 (Logo v3)**, wenn Cartoon-Look gebraucht wird.
- **Vintage = gepunkteter Stern im Rahmen mit Schnörkeln (Logo v5)**, erst bei einem späteren Vintage-Update.
- App-Icon: Stern weiß in abgerundetem Quadrat, Hintergrund Mauve.
- Zweitlogo: „T“ im Dreieck („second logo!“), „Ta“ als Monogramm.
- Textlogo v1: „Talulu“ im flachen Oval.

### Farben
| Name | Wert | Wofür |
|---|---|---|
| Weiß | #FFFFFF | Hintergrund (~90 %) |
| Nebel | #F6F4F7 | Felder, Karten |
| Linie | #E8E4E9 | Trennlinien |
| Tusche | #3C3C3C | Text, Umrisse (nie echtes Schwarz) |
| Graphit | #6B6B6B | Zweiter Text |
| Logo-Mauve | #B37BA4 | Logo, aktiver Upvote |
| Aktions-Mauve | #9B5F8C | Knöpfe mit Text (4,8 : 1) |
| Mauve hell | #F3E6EF | Auswahl, Hintergründe |
| Gold | #C9A24A | Akzente: Ornamente, Feier, Streak (entschieden: Mauve Haupt + Gold Akzent) |
| Gold dunkel | #8C6B1F | Gold für Text |
| Signal-Pink | #E5487A | Benachrichtigungs-Punkte |
| Feed-Nacht | #1F1D21 | Hinter Fotos |
Faustregel 90/8/2 (neutral/Marke/Signal).

### Schriften
- Oberfläche: Systemschrift (`-apple-system, SF Pro, Segoe UI, Roboto, Helvetica, Arial`), wie Instagram/TikTok.
- Schriftzug „Talulu“: runde Schrift bzw. später nach Raphis Handschrift gezeichnet (offen).
- Fließtext 16 px, höchstens 3 Schriftstärken.

### Avatar (aktuell, v6)
- Nach Zeichnung „AVATAR LIKE THIS!“ (Blatt 2): großer runder Kopf, Haare oben (Zacken als Standard), Gesicht austauschbar (Punkte, Striche, froh, nachdenklich, zwinkern, staunen, müde), T-Shirt, **schwebende runde Hände, schwebende ovale Füße, keine Arme/Beine**.
- Dünne Linie in Tusche, flache Farben, Schatten mittig.
- Anpassbar: Haut (6), Gesicht (7), Bäckchen, Frisur (7), Haarfarbe (8), Shirt (5), Farbe 1+2, Motiv (5), Schuhfarbe (6), Extra (7).
- **Was der Gründer NICHT will:** realistische Iris-Augen (gruselig), Filz-Look auf dem Charakter, komplett flache Figuren ohne Linien (v3), zu „cute“ Geister-Figuren (v1). Ein separates Filz-Avatar-Konzept existiert als Idee (nicht in der App).

### Design-Regeln
- Weiß und clean wie Instagram/TikTok, Mauve als Marke, Gold nur als Akzent.
- Untere Leiste (Gründer-Zeichnung, **noch nicht umgesetzt**): schwebende Pille, mittig, nur 3 Punkte: Feed links (Hauptfarbe), großer Stern-Knopf für Snapshots in der Mitte, Profil rechts.
- Klammer-Gimmick (**noch nicht umgesetzt**): Büroklammer als Zeichen für Teilen und Verbinden („anklammern“, „verklammert“).
- Ornamente (Schnörkel, Spiralen, Zacken, Sterne) in Gold, sparsam, nur bei Feiern. Nur fünfzackige Sterne (sechszackig = Davidstern, Missverständnis-Gefahr).
- Animationen: Comic-Explosionen (Zacken), fliegendes Stern-Maskottchen mit Gefühlen, Kreis-Wellen beim Tippen, Blasen, Doppeltipp-Stern, „Gepostet!“-Explosion. „Bewegung reduzieren“ wird respektiert.
- Tippflächen ≥ 44 pt, ein Hauptknopf pro Bildschirm, Kontrast Text ≥ 4,5 : 1.

### Funktionen und Jugendschutz
- Öffentlich nur Upvotes sichtbar, Downvotes ändern nur die Reihenfolge.
- Momente standardmäßig „Nur Freunde“.
- Kein endloser Feed (EU-DSA-Befund gegen TikTok, Feb. 2026).
- Hinweis beim Snappen: „Frag kurz, bevor du andere postest.“
- Chat, Videos, Bahnhof/Treffpunkt: bewusst noch nicht (brauchen Server + Moderation).

### Preise / Geld
- **Noch nichts entschieden.** Ideen: Avatar-Kleidung kaufen (wie Bitmoji/Zepeto), später Werbung + kleines Abo. Grund-Avatar immer gratis. Keine Lootboxen, keine FOMO-Countdowns.

### Technik (aktueller Prototyp)
- **Vite-Projekt** (`npm install`, `npm run dev`), reines HTML/CSS/JavaScript ohne Framework.
- `index.html`: komplette App (HTML, CSS, Logik). `public/avatar-lib.js`: Avatar-Zeichnung (`window.MENSCH`). `public/lokale-db.js`: lokale Ersatz-Datenbank.
- **Zwei Betriebsarten:**
  1. **Lokal (`npm run dev`):** `public/lokale-db.js` stellt `window.claude` mit Datenbank und Nutzer bereit und speichert alles im localStorage des Browsers. Ein Nutzer („lokal-ich“). Daten löschen: in der Browser-Konsole `talulu.datenLoeschen()`.
  2. **Auf claude.ai als Artifact:** echte gemeinsame Datenbank für mehrere Nutzer (`window.claude.use('db')`, `window.claude.use('user')`). `lokale-db.js` schaltet sich dort automatisch ab.
- Datenbank-Regeln (Artifact): Jeder schreibt nur in seinen eigenen Bereich (`{self}`-Regeln). Sammlungen: `profile`, `posts`, `fotos/{uid}/b/{postId}`, `stimmen`, `kommentare`, `gesendet`, `meldungen/{uid}/m`.
- Fotos als JPEG-Data-URL (600×1066, max. ~200 KB) in eigenen Dokumenten. Lokal begrenzt der localStorage (~5 MB) die Zahl der Fotos.
- Live-Link (Artifact): https://claude.ai/artifact/QX9cJocjVLJ11C1qExJXkW (privat, Teilen über das Share-Menü, Freunde brauchen „mitmachen“-Recht und ein claude.ai-Konto).
- Keine Passwörter, keine API-Schlüssel im Code.

## 4. Was im Prototyp fertig ist und funktioniert (v6, getestet im Browser mit Test-Datenbank und mit `npm run dev`)
- Willkommen mit Blasen und Maskottchen, neuer Avatar-Baukasten (4 Reiter, 7 Vorlagen, Zufall, Rückgängig).
- Username, Bio, Alters-Häkchen, Feuerwerk + fliegendes Maskottchen zur Begrüßung.
- Snapshot: Foto 9:16, 6 Looks (Normal, Vintage, Film, S/W, Lulu, Kühl), Kategorien, Sichtbarkeit, Ladekreis.
- Feed wie TikTok mit allen Aktionen, Doppeltipp-Upvote, Beschreibung per Lupe, Kommentare, Senden an Freunde, Freunde-Sperre, natürliches Ende.
- Entdecken mit Suche und Kategorien, Freunde adden/annehmen, Punkt bei Neuigkeiten.
- Profil mit Figur, Zahlen, Memories, Gespeichert, Freundes-Profil mit beiden Figuren.
- Melden, Blockieren, Löschen. Gefüllter v2-Stern als Logo, Name Talulu überall.

## 5. Was noch fehlt oder kaputt ist
- **Untere Leiste** ist noch die alte 5-Punkte-Leiste, nicht die schwebende Pille mit 3 Punkten.
- **Klammer-Gimmick** fehlt (Senden heißt noch „Senden“, Freundschaft noch ohne Klammer-Animation).
- **Gold-Akzente und Schnörkel** sind noch nicht eingebaut.
- Maskottchen nutzt den Stern, aber noch nicht den Cartoon-Stern v3.
- Nicht auf einem echten iPhone getestet; Mehrspieler nur mit Test-Datenbank simuliert.
- Downvote zeigt „Down“ statt Zahl (gewollt), Profil-Zahlen sind öffentlich (offen).
- Avatare aus Version 1–5 werden auf Standardwerte zurückgesetzt (alte Option-Namen).
- Keine echte App (nur Web-Artifact), kein eigener Server, keine Push-Mitteilungen.
- Domains talulu.com/.de/.app und Marke „Talulu“ noch nicht geprüft.
- Lokal (`npm run dev`) gibt es nur einen Nutzer; Freunde/Mehrspieler lassen sich nur auf claude.ai testen.

## 6. Die nächsten 5 konkreten Schritte
1. **Untere Leiste neu:** schwebende Pille, Feed links, großer Stern-Snap-Knopf Mitte, Profil rechts; Entdecken (Lupe) und Freunde (mit Punkt) oben in den Feed bzw. die Kopfzeile verschieben.
2. **Klammer-Gimmick:** „Anklammern an“ statt „Senden an“, fliegende Klammer-Animation, „Verklammert!“ bei neuer Freundschaft, Klammer zwischen den Figuren im Freundes-Profil.
3. **Gold-Akzente + Schnörkel:** goldene Ornamente auf Willkommen und bei Feiern, Streak in Gold-dunkel, Maskottchen im Cartoon-Stern (v3).
4. **Test mit 5–10 Freunden** eine Woche lang (Link teilen mit Mitmach-Recht), messen: Wer postet nach 1, 3, 7 Tagen noch?
5. **Domain und Marke prüfen** (talulu.com/.de/.app, DPMA, EUIPO), danach Entscheidung echte App (Expo + Server).

## 7. Offene Fragen (Gründer entscheidet)
1. Haupt-Stern gefüllt (aktuell) oder Umriss?
2. Entdecken/Freunde oben im Feed (Vorschlag) oder anders?
3. Freundes-Zahl „Klammern“ nennen?
4. Schriftzug: runde Schrift jetzt oder gleich nach Raphis Handschrift zeichnen?
5. Gold-Ton #C9A24A oder wärmeres Messing #B8923A?
6. Profil-Zahlen nur für den Besitzer sichtbar (Jugendschutz-Empfehlung)?
7. Streak mit Pausentag ohne Verlust?
8. Zweitlogo „T im Dreieck“ als Wasserzeichen auf geteilten Bildern?
9. Wann kommt das Vintage-Update (gepunkteter Stern v5)?
10. Geldmodell: zuerst Avatar-Kleidung, Werbung oder Abo?

## 8. Wichtige Dateien im Repo
- `index.html` – kompletter Prototyp (UI, Logik, Datenbank-Anbindung).
- `public/avatar-lib.js` – Avatar-Zeichnung (`window.MENSCH`).
- `public/lokale-db.js` – lokale Ersatz-Datenbank für `npm run dev`.
- `package.json`, `vite.config.js` – Start und Build.
- `docs/TALULU-MASTER-PROMPT.md` (+ PDF, 21 Seiten) – alle Regeln, klein geschrieben.
- `docs/MERKLISTE-UND-VERLAUF.md` – Ideen-Verlauf und Merkliste aller Gründer-Wünsche.
- `docs/recherche/` – Design-Bericht, Recherchen, Exit-Strategie.
- `docs/zeichnungen/` – die Original-Zeichnungen des Gründers (Logo, Leiste, Avatar, Ziele).

## 9. Ziele des Gründers (Blatt 3)
100.000 Downloads im ersten Monat · 17 Mio. in 2–3 Monaten · 121 Mio. nach 6 Monaten · Verkauf für 400 Mio. $ bis 3,13 Mrd. $. Zwischenziele: 10 Tester → 100 an der Schule → 1.000 an 3 Schulen → 10.000 in der Stadt. Käufer achten auf Bindung (Tag 1/7/30) und DAU/MAU (Ziel 40–50 %).
