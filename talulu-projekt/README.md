# Talulu

**Live in the moment(s).** Talulu ist eine Social-Media-App für Schüler und Gen Z: Momente schnell snappen, in einem fairen Feed wie bei TikTok teilen (jeder neue Post hat die gleiche Chance, kein geheimer Algorithmus) und mit einem eigenen, simplen Cartoon-Avatar Freunde verbinden.

Dieses Repo enthält den klickbaren Prototyp (Version 6).

## Starten

Du brauchst Node.js (LTS) von https://nodejs.org.

```bash
npm install
npm run dev
```

Dann im Browser http://localhost:5173 öffnen. Alles wird lokal im Browser gespeichert. Zum Zurücksetzen in der Browser-Konsole `talulu.datenLoeschen()` eingeben.

Auf dem iPhone im gleichen WLAN: `npm run dev -- --host` und die angezeigte Netzwerk-Adresse in Safari öffnen.

## Weitere Befehle

```bash
npm run build    # fertige Version nach dist/
npm run preview  # gebaute Version ansehen
```

## Wichtige Dateien

- `index.html`: die App
- `public/avatar-lib.js`: die Avatare
- `public/lokale-db.js`: lokale Datenbank für die Entwicklung
- `PROJEKTSTAND.md`: aktueller Stand, Entscheidungen, nächste Schritte (zuerst lesen)
- `CLAUDE.md`: Regeln für die Arbeit mit Claude
- `docs/`: Master-Prompt, Merkliste, Recherchen, Original-Zeichnungen
