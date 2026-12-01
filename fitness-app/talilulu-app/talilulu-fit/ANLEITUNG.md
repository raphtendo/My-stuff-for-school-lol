# Talilulu Fitness auf deinem iPhone testen

Alles kostenlos. Du brauchst: dein MacBook, dein iPhone mit **Expo Go**, beide im **selben WLAN**.

## Einmalig: Node.js installieren
1. Öffne https://nodejs.org und lade die **LTS**-Version für macOS herunter.
2. Installieren (einfach durchklicken).

## Jedes Mal: App starten
1. Entpacke `talilulu-app.zip` (Doppelklick), z. B. in „Downloads“.
2. Öffne **Terminal** (Cmd + Leertaste, „Terminal“, Enter).
3. Tippe `cd ` (mit Leerzeichen), ziehe den Ordner `talilulu-fit` ins Fenster, Enter.
4. Nur beim ersten Mal: `npm install`, Enter, warten (1–2 Minuten).
5. Dann: `npx expo start`, Enter.
6. QR-Code mit der iPhone-**Kamera** scannen → „In Expo Go öffnen“.

## Wenn etwas nicht klappt
- **„command not found: npm“** → Node.js fehlt (Schritt oben).
- **QR-Code lädt nicht** → selbes WLAN? Sonst `npx expo start --tunnel`.
- **Fehler wegen Version** → Expo Go im App Store aktualisieren.

## Was die App kann (Version 2.1)
- Eigenen Charakter bauen (Haut, Haare, Augen, Mund, Oberteil, Extras) + Name
- Plan: Trainingstage (Push, Pull, Beine … oder eigener Name), Wochentage wählen
- 67 Übungen mit Bild (Maschine, Kurzhantel, Langhantel, Kabel, Körpergewicht, Kettlebell, Band, Cardio), Filter nach Muskel + Suche
- Pro Übung: Sätze, Wiederholungen (oder Sekunden), Gewicht
- Vorlagen für Push / Pull / Beine / Ganzkörper
- Workout wie Duolingo: Fortschrittsbalken, Satz für Satz, 60 s Pause (überspringbar), Feier mit deinem Charakter
- Animierte Gerät-Bilder (Gewichtsblock fährt hoch, Kabel zieht, Pedale drehen)
- Eigene Soundeffekte (abschaltbar unter „Ich“), Musik läuft weiter
- Konfetti, hochzählende Zahlen, Lob-Banner nach jedem Satz
- Streak, Wochenübersicht, Statistik
- „Nächster Tag ›“ oben rechts springt zum Testen einen Tag weiter
- Alles wird nur auf deinem Handy gespeichert
