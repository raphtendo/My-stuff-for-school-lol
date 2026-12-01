# Plan: Foto-Scanner-App mit Abo (nach dem Video „CoinSnap nachbauen“, Jason Lee, 24.04.2026)

**Wichtig:** Das Video konnte ich nicht ansehen (YouTube ist in meiner Umgebung gesperrt). Grundlage sind Beschreibung und Kapitel des Videos plus allgemeines Wissen über solche Apps.

## Was das Video zeigt (laut Beschreibung)
- **CoinSnap** soll ca. **500.000 $ im Monat** mit einer einzigen Funktion verdienen: Foto einer Münze machen, App sagt, was es ist und was sie wert ist. (Zahl aus dem Video bzw. Sensor-Tower-Schätzung, nicht geprüft.)
- **Geschäftsmodell:** Abo mit Paywall (meist Gratis-Test, dann Wochen- oder Jahresabo).
- **Werkzeuge:**
  - Claude Code baut die App.
  - Die Claude API erkennt das Foto.
  - React Native + Expo (wie unsere Fitness-App).
  - Dribbble als Design-Vorlage.
- **Ablauf im Video:** Geschäftsmodell → Werkzeuge → Claude-Code-Einrichtung → App bauen → Funktionen → auf dem Handy testen → im App Store veröffentlichen.
- **Exit:** Apps kann man auf Acquire.com oder Flippa verkaufen.

## Warum das Modell funktioniert
1. **Ein Problem, ein Knopf:** „Was ist das und was ist es wert?“ Das versteht jeder in 1 Sekunde (Sales-Guide: Menschen kaufen Ergebnisse).
2. **Kein Netzwerkeffekt nötig:** Anders als bei Talilulu braucht die App keine anderen Nutzer. Der erste Nutzer hat sofort den vollen Nutzen.
3. **Die Paywall kommt im Moment des größten Werts:** direkt nach dem ersten Scan (Sales-Guide: Abos).
4. **Sammler zahlen gern:** Münzen, Karten, Sneaker, Vintage-Sachen.

## Ehrlich: Was du wissen musst
- **Es gibt schon viele Kopien.** CoinSnap hat Konkurrenz, und der Trick ist bekannt. Wir brauchen eine Nische, die noch nicht voll ist, oder einen klar besseren Auftritt.
- **Kosten pro Scan:** Jede Bilderkennung über die Claude API kostet ein paar Cent. Ohne Paywall und Limit kann das teuer werden.
- **Der API-Schlüssel darf nicht in die App:** Man braucht einen kleinen Server (z. B. Cloudflare Worker) dazwischen, sonst klaut jemand den Schlüssel.
- **Du bist 17:** Für Apple Developer (99 $/Jahr), Abo-Einnahmen und das Anthropic-API-Konto braucht es meist 18 Jahre. Lösung: über ein Konto deiner Eltern, und Steuern/Gewerbe mit ihnen klären.
- **Fokus:** Das wäre dein drittes App-Projekt neben Talilulu und Fitness. Mein Rat: Diese App ist der **schnellste Weg zu echtem Geld**, weil sie keine Nutzer-Masse braucht. Sie kann Talilulu finanzieren. Du entscheidest.

## Step by Step
1. **Nische wählen (heute, 15 Minuten).** Meine 3 Vorschläge:
   - **Sneaker-Scanner:** Foto → Modell, Erscheinungsjahr, Wiederverkaufswert, Echtheits-Hinweise. Passt zu deiner Marke Raphi's und zu deiner Zielgruppe.
   - **Vintage-Kleidung-Scanner:** Foto vom Etikett oder Teil → Marke, Jahrzehnt, Wert auf Vinted/eBay.
   - **Sammelkarten-Scanner** (Pokémon, Fußball): riesiger Markt, aber schon viel Konkurrenz.
2. **Markt-Check (ich):** Konkurrenz im App Store, Preise, Bewertungen, Lücken. Wo meckern Nutzer? Genau das machen wir besser.
3. **Klickbarer Prototyp (ich, in dieser Session möglich):** Expo-App mit Kamera → Ergebnis-Karte (Name, Wert, Infos) → Verlauf/Sammlung → Paywall. Zuerst mit Beispiel-Antworten, ohne echte KI. Testen auf deinem iPhone über Expo Go, wie bei der Fitness-App.
4. **Echte Erkennung (du + Eltern, dann ich):**
   1. Anthropic-API-Konto erstellen (über deine Eltern).
   2. Kleinen Server einrichten, der den Schlüssel versteckt.
   3. Ich verbinde App und Server.
5. **Abo einbauen:** RevenueCat (übliches Werkzeug für Abos in Expo-Apps), 3 Gratis-Scans, dann ein Wochen- und ein Jahresabo daneben (Sales-Guide).
6. **Apple Developer Account (Eltern, 99 $/Jahr).** Dann Test mit Freunden über TestFlight.
7. **App-Store-Auftritt:** Name, Icon (Style-Blueprint), 5 Screenshots mit Ergebnis-Überschrift, Suchbegriffe.
8. **Marketing auf TikTok:** Videos „Ich scanne Sneaker auf dem Flohmarkt, was sind sie wert?“, dazu die Gründer-Story „Ich bin 17 und habe diese App gebaut“.
9. **Zahlen jede Woche:** Downloads, Scans, Testphase → Abo (Ziel 3–5 %), Kosten pro Scan.
10. **Exit (später):** Sobald die App monatlich stabil verdient, kann man sie auf Acquire.com oder Flippa verkaufen. Üblich ist ein Vielfaches des Jahresgewinns.
