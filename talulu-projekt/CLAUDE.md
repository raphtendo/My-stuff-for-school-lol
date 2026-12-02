# CLAUDE.md – Talulu

## Wichtigste Regel
**Lies immer zuerst PROJEKTSTAND.md und aktualisiere sie am Ende jeder Arbeit.**
Danach bei Design- oder Marken-Fragen `docs/TALULU-MASTER-PROMPT.md` und die Merkliste in `docs/MERKLISTE-UND-VERLAUF.md`.

## Was die App ist
Talulu ist eine Social-Media-App für Schüler und Gen Z: echte Momente schnell snappen (Pausenhof, Klassenfahrt, letzter Schultag), TikTok-artiger fairer Feed mit Kategorien statt Hashtags, eigener simpler Cartoon-Avatar, Freunde per Username. Gründer: Raphael (Raphi), 17.

## Wie wir mit Raphi arbeiten
- Antworte auf **Deutsch, einfach und direkt**.
- **Alles, was Raphi einmal entschieden hat, gilt weiter.** Ändere nie etwas, das er mag (vor allem den Avatar), ohne vorher zu fragen. Zeig erst eine Vorschau.
- **Ehrlich widersprechen:** Wenn ein Wunsch gegen Recht, Jugendschutz, Kosten, Psychologie (z. B. Hick's Law) oder die Design-Regeln geht, kurz sagen warum und eine Alternative vorschlagen. Er entscheidet.
- Seine Zeichnungen (`docs/zeichnungen/`) so genau wie möglich umsetzen.
- Ergebnisse immer mit Bild oder Link zeigen. Alles testen und ehrlich sagen, was nicht getestet werden konnte.

## Technik
- **Vite** (Dev-Server und Build), reines **HTML, CSS und JavaScript**, kein Framework, keine weiteren Abhängigkeiten.
- `index.html`: die komplette App (Oberfläche, Styles, Logik in einem `<script>`).
- `public/avatar-lib.js`: zeichnet die Avatare als SVG, stellt `window.MENSCH` bereit.
- `public/lokale-db.js`: lokale Ersatz-Datenbank. Stellt `window.claude.use('db')` und `window.claude.use('user')` bereit und speichert im localStorage. Auf claude.ai schaltet sie sich automatisch ab, dort liefert die Artifact-Umgebung die echte gemeinsame Datenbank.
- Datenbank-Sammlungen: `profile`, `posts`, `fotos/{uid}/b/{postId}`, `stimmen`, `kommentare`, `gesendet`, `meldungen/{uid}/m`. Jeder Nutzer schreibt nur in seinen eigenen Bereich.
- Fotos: JPEG-Data-URL, 600×1066, max. ~200 KB pro Dokument.

## Installieren und starten
Voraussetzung: Node.js (LTS, ab Version 18) von https://nodejs.org.

```bash
npm install      # einmalig, installiert Vite
npm run dev      # startet die App auf http://localhost:5173
npm run build    # baut die fertige Version nach dist/
npm run preview  # zeigt die gebaute Version an
```

- Lokal gibt es einen Nutzer, alles wird im Browser gespeichert. Daten löschen: Browser-Konsole öffnen, `talulu.datenLoeschen()` eingeben.
- Auf dem iPhone testen: `npm run dev -- --host`, dann die angezeigte Netzwerk-Adresse im Safari des iPhones öffnen (gleiches WLAN).

## Auf claude.ai veröffentlichen (mehrere echte Nutzer)
- Mit Claude Code und dem Artifact-Tool `index.html` veröffentlichen, dazu `files: {"avatar-lib.js": "public/avatar-lib.js"}`. `lokale-db.js` wird dort nicht gebraucht, die Seite lädt sie aber ohne Schaden mit, wenn sie dabei ist.
- Bestehender Link (als `url` übergeben, damit er bleibt): https://claude.ai/artifact/QX9cJocjVLJ11C1qExJXkW
- Datenbank-Regeln, wenn neu angegeben werden muss:

```json
{"db":{"rules":[
 {"path":"profile","read":"view","write":"owner"},{"path":"profile/{self}","write":"interact"},
 {"path":"posts","read":"view","write":"owner"},{"path":"posts/{self}","write":"interact"},
 {"path":"fotos","read":"view","write":"owner"},{"path":"fotos/{self}","write":"interact"},
 {"path":"stimmen","read":"view","write":"owner"},{"path":"stimmen/{self}","write":"interact"},
 {"path":"kommentare","read":"view","write":"owner"},{"path":"kommentare/{self}","write":"interact"},
 {"path":"gesendet","read":"view","write":"owner"},{"path":"gesendet/{self}","write":"interact"},
 {"path":"meldungen","read":"admin","write":"admin"},{"path":"meldungen/{self}","read":"interact","write":"interact"}
]},"user":{}}
```

## Testen
- Mit Playwright: `npm run dev` starten, dann den Ablauf durchklicken: Avatar → Name → Posten → Feed (Upvote, Doppeltipp, Kommentar, Senden) → Entdecken → Freunde → Profil.
- Für Mehrspieler-Tests `window.claude` per `addInitScript` durch eine Test-Datenbank mit einem zweiten Nutzer ersetzen.
- Screenshots bei 390 px Breite, keine Fehler in der Konsole.

## Code-Regeln
- **Design:**
  - Weiß und clean wie Instagram/TikTok.
  - Farben nur aus der Palette in `PROJEKTSTAND.md`: Mauve #B37BA4 als Marke, #9B5F8C für Knöpfe mit Text, Gold #C9A24A nur als Akzent.
  - **Nie echtes Schwarz:** der dunkelste Ton ist Tusche #3C3C3C.
- **Schrift:** Systemschrift für die Oberfläche, Fließtext 16 px, höchstens 3 Schriftstärken.
- **Logo:**
  - Der umgedrehte Fünfzack kommt aus `logo()` und `LOGO_STIL` in `index.html`.
  - `'gefuellt'` = v2 ausgefüllt, `'umriss'` = v2, `'cartoon'` = v3.
  - Nur fünfzackige Sterne.
- **Avatar:**
  - Form nach „AVATAR LIKE THIS!“: Kreis-Kopf, Punktaugen, T-Shirt, schwebende Hände und Füße, dünne Tusche-Linie.
  - Keine realistischen Augen, kein Filz-Look, keine Änderung ohne Rückfrage.
- **Bedienung:**
  - Tippflächen mindestens 44 pt.
  - Ein Hauptknopf pro Bildschirm.
  - Text-Kontrast mindestens 4,5 : 1.
  - `prefers-reduced-motion` respektieren.
- **Jugendschutz:**
  - Momente standardmäßig „Nur Freunde“.
  - Kein endloser Feed.
  - Melden, Blockieren und Löschen immer erreichbar.
  - Nur Upvotes öffentlich.
- **Sicherheit:**
  - Alle Nutzertexte mit `esc()` ausgeben, nie als HTML.
  - Datenbank-Schreibzugriffe nur über `schreibe()` (eine Schreibaktion pro Dokument gleichzeitig).
  - **Keine Passwörter, Tokens oder API-Schlüssel** im Code oder im Repo. Geheimnisse nur in `.env` (steht in `.gitignore`).
- **Sprache im Code:** deutsche Namen wie im bestehenden Code (`zeichnen`, `posten`, `profilSpeichern` …), kurze Kommentare auf Deutsch.
- **Texte in der App:** Du-Form, kurz, freundlich, keine Angst-Sprache.
- **Nach jeder Änderung:**
  1. Testen.
  2. Screenshot zeigen.
  3. `PROJEKTSTAND.md` aktualisieren.
  4. Committen.
