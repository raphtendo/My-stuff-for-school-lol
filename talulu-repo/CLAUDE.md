# CLAUDE.md – Talulu

## Zuerst lesen
1. **`PROJEKTSTAND.md` immer zuerst lesen**, bevor du irgendetwas änderst.
2. Danach bei Design- oder Marken-Fragen `docs/TALULU-MASTER-PROMPT.md` und die Merkliste in `docs/MERKLISTE-UND-VERLAUF.md`.
3. **Am Ende jeder Arbeit `PROJEKTSTAND.md` aktualisieren:** was fertig ist, was kaputt ist, nächste Schritte, offene Fragen, Datum.

## Was die App ist
Talulu ist eine Social-Media-App für Schüler und Gen Z: echte Momente schnell snappen, TikTok-artiger fairer Feed mit Kategorien statt Hashtags, eigener simpler Cartoon-Avatar, Freunde per Username. Gründer: Raphael (Raphi), 17.

## Wie wir mit Raphi arbeiten
- Antworte auf **Deutsch, einfach und direkt**.
- **Alles, was Raphi einmal entschieden hat, gilt weiter.** Ändere nie etwas, das er mag (vor allem den Avatar), ohne vorher zu fragen. Zeig erst eine Vorschau.
- **Ehrlich widersprechen:** Wenn ein Wunsch gegen Recht, Jugendschutz, Kosten, Psychologie (z. B. Hick's Law) oder die Design-Regeln geht, kurz sagen warum und eine Alternative vorschlagen. Er entscheidet.
- Seine Zeichnungen (`docs/zeichnungen/`) so genau wie möglich umsetzen.
- Ergebnisse immer mit Bild oder Link zeigen. Alles testen und ehrlich sagen, was nicht getestet werden konnte.

## Technik
- Prototyp = **zwei Dateien**: `app/index.html` (komplette App: HTML, CSS, JS, ohne Framework) und `app/avatar-lib.js` (Avatar-Zeichnung, stellt `window.MENSCH` bereit).
- Läuft als **claude.ai-Artifact** mit Laufzeit-Fähigkeiten:
  - `db` (gemeinsame Datenbank) und `user` (Nutzer-ID).
  - Zugriff im Code über `await window.claude.use('db')` und `await window.claude.use('user')`.
- Datenbank-Sammlungen: `profile`, `posts`, `fotos/{uid}/b/{postId}`, `stimmen`, `kommentare`, `gesendet`, `meldungen/{uid}/m`. Jeder schreibt nur in seinen eigenen Bereich.
- Fotos: JPEG-Data-URL, 600×1066, max. ~200 KB pro Dokument (Limit 256 KiB).

## Starten
- **Lokal ansehen:** `app/index.html` im Browser öffnen (gleicher Ordner wie `avatar-lib.js`). Ohne claude.ai läuft ein Vorschau-Modus, Speichern geht dann nicht.
- **Lokal testen mit Server:** im Ordner `app/` z. B. `python3 -m http.server 8000`, dann `http://localhost:8000` öffnen.
- **Veröffentlichen (Claude Code):** mit dem Artifact-Tool `app/index.html` veröffentlichen, `files: {"avatar-lib.js": "app/avatar-lib.js"}`. Bestehender Link: https://claude.ai/artifact/QX9cJocjVLJ11C1qExJXkW (als `url` übergeben, damit der Link bleibt). Die Datenbank-Regeln bleiben gespeichert. Bei einer neuen Veröffentlichung diese `capabilities` angeben:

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

- **Testen:** mit Playwright eine Test-Datenbank simulieren (`window.claude` vorher per `addInitScript` ersetzen), Ablauf: Avatar → Name → Posten → Feed (Upvote, Doppeltipp, Kommentar, Senden) → Entdecken → Freunde → Profil. Screenshots bei 390 px Breite, keine Konsolen-Fehler.

## Code-Regeln
- **Design:**
  - Weiß und clean wie Instagram/TikTok.
  - Farben nur aus der Palette in `PROJEKTSTAND.md`: Mauve #B37BA4 als Marke, #9B5F8C für Knöpfe mit Text, Gold #C9A24A nur als Akzent.
  - **Nie echtes Schwarz**, dunkelster Ton ist Tusche #3C3C3C.
- **Schrift:** Systemschrift für die Oberfläche, Fließtext 16 px, höchstens 3 Schriftstärken.
- **Logo:**
  - Umgedrehter Fünfzack über `logo()` und `LOGO_STIL` in `index.html` (`'gefuellt'` = v2 ausgefüllt, `'umriss'` = v2, `'cartoon'` = v3).
  - Nur fünfzackige Sterne.
- **Avatar:**
  - Form nach „AVATAR LIKE THIS!“: Kreis-Kopf, Punktaugen, T-Shirt, schwebende Hände und Füße, dünne Tusche-Linie.
  - Keine realistischen Augen, kein Filz-Look, keine Änderung ohne Rückfrage.
- **Bedienung:**
  - Tippflächen ≥ 44 pt.
  - Ein Hauptknopf pro Bildschirm.
  - Text-Kontrast ≥ 4,5 : 1.
  - `prefers-reduced-motion` respektieren.
- **Jugendschutz:**
  - Momente standardmäßig „Nur Freunde“.
  - Kein endloser Feed.
  - Melden, Blockieren und Löschen immer erreichbar.
  - Nur Upvotes öffentlich.
- **Sicherheit:**
  - Alle Nutzertexte mit `esc()` ausgeben, nie als HTML.
  - Datenbank-Schreibzugriffe nur über `schreibe()` (eine Schreibaktion pro Dokument gleichzeitig).
- **Sprache im Code:** deutsche Namen wie im bestehenden Code (`zeichnen`, `posten`, `profilSpeichern` …), kurze Kommentare auf Deutsch.
- **Texte in der App:** Du-Form, kurz, freundlich, keine Angst-Sprache.
- **Nach jeder Änderung:**
  1. testen
  2. Screenshot zeigen
  3. `PROJEKTSTAND.md` aktualisieren
  4. committen
