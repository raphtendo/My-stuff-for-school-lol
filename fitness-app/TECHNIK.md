# Technik: Wie Duolingo gebaut ist → wie wir es kostenlos nachbauen

## 1. Duolingo (recherchiert)
| Teil | Duolingo | Beleg |
|---|---|---|
| Server (Backend) | **Python + JVM-Sprachen** (Scala/Java/Kotlin), von einem großen Programm zu vielen kleinen Diensten („Microservices“) umgebaut | Duolingo-Engineering-Blog |
| Cloud | **AWS** (Amazon), Datenbanken u. a. DynamoDB, PostgreSQL, Redis | Fall-Studien, Tech-Stack-Seiten (nicht offiziell) |
| Android-App | komplett **Kotlin**, MVVM-Architektur, Jetpack-Bibliotheken | Google Android Developers |
| iOS-App | Swift (nur Sekundärquellen) | – |
| Animationen | **Rive** (Figuren, Mundbewegungen) | eigene frühere Recherche (`DUOLINGO-RECHERCHE.md`) |
| Benachrichtigungen | KI-Algorithmus „**Sleeping, Recovering Bandit**“ (Yancey & Settles, KDD 2020) wählt aus vielen Textvorlagen die beste, für Millionen Erinnerungen am Tag | Forschungs-Paper + Duolingo-Blog |
| Ligen | Wöchentliche Rangliste mit **ca. 30 Leuten**, zufällig zusammengewürfelt, nach XP der Woche sortiert. Die Besten steigen auf, die Letzten steigen ab. 10 Stufen (Bronze → Diamant) | Fan-Guides (genaue Grenzen variieren) |

**Wie der Benachrichtigungs-Algorithmus funktioniert (vereinfacht):**
- Es gibt viele Textvorlagen („Hi, it's Duo…“, „Don't let your streak fade…“).
- Für jeden Nutzer wird bei jeder Erinnerung **eine Vorlage ausgewählt**. Gemessen wird: Kommt die Person innerhalb von 2 Stunden zurück?
- **„Bandit“:** Wie ein Spieler an mehreren Spielautomaten probiert er alle aus und nimmt dann öfter die, die am besten wirken.
- **„Recovering“:** Eine Vorlage wirkt schlechter, wenn man sie gerade erst gesehen hat. Je länger her, desto besser wirkt sie wieder. Darum wird abgewechselt.
- **„Sleeping“:** Manche Vorlagen passen nicht immer (z. B. „Dein 30-Tage-Streak!“ nur bei 30 Tagen) und werden dann übersprungen.
- **Zeitpunkt:** 24 Stunden nach der letzten Nutzung (aus dem TED-Talk).

## 2. Talilulu: dasselbe Prinzip, kostenlos
Duolingo hat hunderte Entwickler. Wir sind einer. Darum: **eine Codebasis, fertige Gratis-Dienste, erst Server, wenn nötig.**

| Teil | Wir nehmen | Kosten |
|---|---|---|
| App (iPhone + Android) | **Expo / React Native mit TypeScript**: eine Codebasis statt Kotlin + Swift | gratis |
| Testen am Handy | **Expo Go** | gratis |
| App-Store-Builds | EAS Build (Gratis-Kontingent pro Monat) | gratis |
| Teddy-Animationen | **Rive** (wie Duolingo), Gratis-Plan | gratis |
| Daten (Phase 1) | **nur auf dem Handy** (SQLite/AsyncStorage). Kein Server, DSGVO-freundlich | gratis |
| Erinnerungen (Phase 1) | **lokale Benachrichtigungen** mit `expo-notifications`, ganz ohne Server | gratis |
| Server (Phase 2: Liga, Freunde) | **Supabase**: Datenbank, Login, kleine Funktionen. Gratis bis ca. 50.000 aktive Nutzer/Monat, 500 MB Datenbank | gratis |
| Push vom Server (Phase 2) | Expo Push Service / Firebase Cloud Messaging | gratis |
| Abo | **RevenueCat** (gratis bis zu einer Umsatzgrenze) + App-Store-Abos | gratis bis Umsatz |
| Werbung (später) | Google AdMob | gratis, bringt Geld |
| Statistik | z. B. PostHog (hat einen Gratis-Plan) | gratis |
| **Fix** | Apple Developer 99 $/Jahr, Google Play 25 $ einmalig | ca. 125 $ im ersten Jahr |

## 3. Benachrichtigungen bei uns
**Phase 1 (auf dem Handy, kein Server):**
1. Nach jeder erledigten Aufgabe: alte Erinnerung löschen und eine neue planen, **genau 24 h später**.
2. Zusätzlich Erinnerungen für Tag 2 bis 6 vorplanen (falls die App nicht geöffnet wird). An Tag 7 kommt die **letzte Nachricht** („Meine Erinnerungen helfen wohl nicht…“), danach nichts mehr.
3. Text-Auswahl als **Mini-Bandit auf dem Handy**: jede Vorlage hat ein Gewicht. Wer nach einer Vorlage zurückkommt, erhöht ihr Gewicht. Kürzlich benutzte Vorlagen werden gesperrt („recovering“). Vorlagen, die gerade nicht passen, werden übersprungen („sleeping“).

```ts
// Vereinfachte Talilulu-Version von Duolingos Bandit
type Vorlage = { id: string; text: (s: Stand) => string; passt: (s: Stand) => boolean };
function waehle(vorlagen: Vorlage[], s: Stand, stats: Record<string,{gesendet:number; zurueck:number; zuletzt:number}>) {
  const jetzt = Date.now();
  const kandidaten = vorlagen.filter(v => v.passt(s));                       // "sleeping"
  const punkte = kandidaten.map(v => {
    const st = stats[v.id] ?? { gesendet: 0, zurueck: 0, zuletzt: 0 };
    const erfolg = (st.zurueck + 1) / (st.gesendet + 2);                      // Erfolgsquote mit Startwert
    const tage = (jetzt - st.zuletzt) / 864e5;
    const erholt = Math.min(1, tage / 7);                                     // "recovering": nach 7 Tagen wieder voll
    return Math.exp(5 * erfolg * erholt);                                     // Softmax-Gewicht
  });
  let r = Math.random() * punkte.reduce((a, b) => a + b, 0);
  for (let i = 0; i < kandidaten.length; i++) if ((r -= punkte[i]) <= 0) return kandidaten[i];
  return kandidaten[0];
}
```

**Phase 2 (mit Server):** Die Statistik aller Nutzer zusammen auf Supabase sammeln. Dann lernt der Bandit viel schneller, welche Teddy-Texte wirklich Leute zurückholen. Eine Supabase-Funktion verschickt die Pushes einmal pro Stunde über den Expo Push Service.

**KI-Texte?** Wir brauchen kein teures Sprachmodell pro Nachricht. Wir schreiben einmal ca. 50 gute Teddy-Texte, eventuell mit Claude als Hilfe, und der Bandit entscheidet. Das ist genau das, was Duolingo macht, und kostet nichts.

## 4. Liga bei uns (Phase 2, Supabase)
- Tabellen: `nutzer`, `liga_gruppe (woche, stufe)`, `liga_mitglied (gruppe, nutzer, xp)`.
- Wer in der Woche die erste Aufgabe macht, kommt in eine noch nicht volle Gruppe (max. 30) seiner Stufe.
- Jede erledigte Aufgabe: `xp + 10` in der Datenbank. Der Server prüft eine Obergrenze pro Tag, damit niemand schummelt.
- **Montag 0 Uhr** (Supabase-Zeitplan `pg_cron`): Top 7 steigen auf, die letzten 5 steigen ab (nicht in Bronze), neue Gruppen werden gebildet.
- Stufen: Bronze, Silber, Gold, Platin, Diamant (erst 5, nicht 10).
- Nur Punkte zählen, **niemals Gewicht oder Körper**.

## 5. Reihenfolge
1. ✅ Klickbarer Web-Prototyp (`prototyp/index.html`)
2. Expo-App mit Phase 1 (alles lokal, lokale Erinnerungen, Teddy in Rive)
3. TestFlight / interner Test mit Freunden aus dem Gym
4. Supabase für Liga + Freunde, Push vom Server
5. RevenueCat + Plus, später AdMob

## Quellen
- Duolingo-Engineering-Blog (Python/JVM, Microservices): https://blog.duolingo.com/improving-the-duolingo-experience-with-request-tracing/
- Golden Path / Microservices: https://leaddev.com/technical-direction/updatable-repos-duolingos-journey-to-a-golden-path
- Tech-Stack-Übersicht (Sekundärquelle): https://www.uniqueside.io/tech-stack/duolingo
- AWS: https://renovacloud.com/en/how-duolingo-reduces-aws-compute-costs-by-60/
- Android/Kotlin: https://developer.android.com/stories/apps/duolingo-kotlin · https://developer.android.com/stories/apps/duolingo-excellence
- Benachrichtigungs-Paper: https://research.duolingo.com/papers/yancey.kdd20.pdf
- Duolingo-Blog zur KI hinter Duo: https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/
- Ligen: https://duoplanet.com/duolingo-leagues-the-essential-guide-everything-you-need-to-know/ · https://duolingo.deconstructoroffun.com/mechanics/leagues
- Supabase-Gratis-Grenzen: https://dev.to/mahdi_benrhouma_fe1c6005/supabase-free-tier-limits-in-2026-what-you-actually-get-and-when-you-will-hit-them-4mhe
