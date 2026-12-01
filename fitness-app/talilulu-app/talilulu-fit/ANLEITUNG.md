# Talilulu (Fitness) auf deinem iPhone testen

Alles kostenlos. Du brauchst: dein MacBook, dein iPhone mit **Expo Go**, beide im **selben WLAN**.

## Einmalig: Node.js installieren
1. Öffne https://nodejs.org und lade die **LTS**-Version für macOS herunter.
2. Installieren (einfach durchklicken).

## Jedes Mal: App starten
1. Entpacke `talilulu-app.zip` (Doppelklick), z. B. in den Ordner „Downloads“.
2. Öffne das Programm **Terminal** (Cmd + Leertaste, „Terminal“ tippen, Enter).
3. Tippe `cd ` (mit Leerzeichen danach), ziehe den Ordner `talilulu-fit` ins Terminal-Fenster und drücke Enter.
4. Nur beim ersten Mal: `npm install` eingeben, Enter, warten (1–2 Minuten).
5. Dann: `npx expo start` eingeben, Enter.
6. Ein **QR-Code** erscheint. Öffne auf dem iPhone die **Kamera**, halte sie auf den QR-Code und tippe auf „In Expo Go öffnen“.

Fertig, die App läuft auf deinem Handy. Änderungen am Code erscheinen sofort.

## Wenn etwas nicht klappt
- **„command not found: npm“** → Node.js ist nicht installiert (Schritt oben).
- **QR-Code lädt nicht** → Handy und Mac im selben WLAN? Sonst `npx expo start --tunnel` probieren.
- **Fehler wegen Version** → Expo Go im App Store aktualisieren.

## Was die App kann (Test-Version 1)
- Ziele wählen, jeden Tag 3 Aufgaben, Streak, Wetter, Ruhetage (2 pro Woche)
- Teddy-Feier mit Vibration, wenn alle 3 geschafft sind
- „Nächster Tag ›“ oben rechts springt zum Testen einen Tag weiter
- Alles wird nur auf deinem Handy gespeichert
