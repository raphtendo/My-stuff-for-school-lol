# GTA-6-Abhak-Karten

So entstehen die zoombaren Karten (z. B. „Leonida Shopping-Tour“): alle Orte einer Sorte auf einer großen Karte, nummeriert als Route von Süd nach Nord und zum Abhaken.

## Woher die Daten kommen

- **Orte** (Name, Kategorie, genaue Koordinaten, Beschreibung): von der GTABase-Karte, https://www.gtabase.com/de/gta-6/karte/
  Die Daten stehen in einer JavaScript-Datei der Seite als `window.GTAB_MARKERS_DATA`, mit einer einfachen Buchstaben-Vertauschung verschlüsselt. Der Schlüssel steht in `map.js` und im Skript.
- **Kartenbild**: die Kacheln von gtadb.org (Lizenz CC BY 4.0, also mit Quellenangabe benutzbar), über GTABase geladen.

## Ablauf

1. Netzwerk: `www.gtabase.com` muss im Cloud-Environment erlaubt sein.
2. `python3 gta6_karte.py daten`
   Lädt alle Orte und zeigt pro Kategorie, wie viele es gibt. Daneben steht die Zahl von GTABase, damit man sieht, ob alles da ist.
3. Eine Config-Datei anlegen, z. B. `klamotten.json`. Darin stehen Titel, Speichername, Kategorien mit deutschem Namen und Farbe, und welche Kategorien am Anfang aus sind.
4. `python3 gta6_karte.py karte --config klamotten.json --out ausgabe/klamotten`
   - Kacheln: Zoom 0–4 für die ganze Karte, Zoom 5 nur rund um die Orte (`detail_radius`).
   - Je 4×4 Kacheln werden zu einer 1024er-Kachel zusammengesetzt, damit es unter 511 Dateien bleibt.
   - `vorlage.html` wird mit den Daten gefüllt.
5. Als Artifact veröffentlichen: `index.html` plus alle `tiles/...` als Dateien. Pro Veröffentlichung gehen höchstens 255 Dateien, also in zwei Runden (erst Zoom 0–4, dann Zoom 5).
   Capabilities: `db` und `user`, damit die Häkchen im eigenen Konto gespeichert werden.

## Webseite (Netlify) mit Straßen-Route

```
python3 gta6_karte.py karte --config klamotten.json --out ausgabe/klamotten
python3 gta6_karte.py web   --config klamotten.json --von ausgabe/klamotten --out ausgabe/web
python3 strassen.py         --config klamotten.json --out ausgabe/web
cd ausgabe/web && zip -qr ../seite.zip .
```
- `web`: Original-Kacheln (Zoom 0–5 komplett, Zoom 6 um die Orte), Google-Tags aus `seo`, Dateien aus `extra_ordner` (z. B. Google-Bestätigung).
- `strassen.py`: liest Straßen (weiß) und Autobahnen (gelb) aus den Zoom-4-Kacheln, sucht die schnellsten Wege (ohne Fahrtrichtung) und speichert `strassen.json`. Braucht `pip install numpy scipy`.

## Was die Seite kann

- Große Karte zum Zoomen. Die Route geht vom südlichsten Ort immer zum nächsten bis ganz in den Norden (Luftlinie, nächster Nachbar plus 2-opt).
- Oben steht „Nächster Stopp“ mit den Knöpfen „Zeigen“ und „Erledigt ✓“. „Erledigt“ springt gleich zum nächsten Ort.
- Umschalter „Route | Frei“ und „Luftlinie | Straße“. Ganze Strecke grau, Stück zum nächsten Laden pink.
- Kategorien lassen sich an- und ausschalten, dann wird die Route neu berechnet.
- Erledigte Orte werden grau und können ausgeblendet werden.

## Kategorie-Namen für die nächsten Karten

Mit `daten` werden alle Namen angezeigt. Für Autos zum Beispiel:
`standout-vehicle`, `vehicle-spawn`, `vehicle-request`, `vehicle-rental`, `vehicle-mod-shop`, `pay-n-spray`.

## Fertige Karten

- Klamotten: https://claude.ai/artifact/9ZHqrSmfHg2Awe6YibsMMm (Config: `klamotten.json`)

## Wünsche für später (vom Besitzer)

- Falls ein Bezahl-Abo kommt: **selbst gebaut** (z. B. PayPal-Abo-API + Netlify Functions), **ohne laufende Extra-Kosten** für Dienste wie Memberstack oder Patreon.
- Die Ortsdaten von GTABase nicht verkaufen. Bezahlinhalte nur aus eigenen Inhalten.
