# Talilulu: Konzept der Fitness-App (Name vorläufig)

> **Leitsatz:** Simpel, produktiv, hilfreich. Leicht zu nutzen, nicht kompliziert. Jede Funktion muss diesen Satz bestehen.

Slogan-Idee: **„The only health app you need“**

> Recherche zu Animation, Art-Style und System von Duolingo: siehe `DUOLINGO-RECHERCHE.md`.

## Grundidee
- Wie Duolingo, nur für Fitness und sich wohlfühlen: spielerisch, jeden Tag kleine Aufgaben, Streaks, ein Maskottchen.
- Stil: rund, abgerundet, bunt, mit Glanz und Spiegelungen. Inspiriert von Duolingo, **aber nicht kopiert** (keine Eule, nicht deren Grün, nicht deren Schrift).
- Ton: **positiv und chillig**, nie streng. Keine Kalorien-Pflicht, Pizza ist okay. Tipps statt Vorschriften (genug Schlaf, genug Protein, bewegen).

## Maskottchen
- Idee: **Eichhörnchen**, braunes Design (noch nicht endgültig).
- Wird mit der Zeit **besser aussehend und muskulöser**, je mehr man dranbleibt.

## Start: Fragebogen
- Ziele (mehrere möglich): Muskeln aufbauen, Fett verlieren, mehr bewegen, besser aussehen, besser schlafen …
- **Wie viel Zeit pro Woche?** Daraus ergibt sich die Zahl der Workouts (z. B. 2× oder 4× Gym pro Woche).
- Daraus baut die App ein **System** (kein persönlicher Coach-Plan), ähnlich wie ein Duolingo-Kurs.

## Jeden Tag
- Tagesaufgaben, jede **Kategorie mit eigener Farbe**, z. B. Gym = gelb, Aussehen = lila, Schlaf, Essen, Schritte …
- Antippen → abhaken → **Erfolgs-Animation** („Geschafft!“).
- Kurze **Guides** pro Ziel, z. B. „das machst du für dein Gesicht“, „das machst du für deinen Schlaf“.

## Wetter-Startbildschirm
- Beim Öffnen eine **Wetter-Animation**: gutes Wetter, wenn man regelmäßig da ist und die Aufgaben macht. Wird langsam besser.
- Wird nie richtig „böse“ (positiv bleiben). Schlaf, Essen und Aufgaben fließen ein.

## Tabs unten
- **Heute** (Aufgaben, Wetter, Maskottchen)
- **Schlaf**: Einschlafen und Aufwachen eintragen. Kalender aus kleinen Kästchen, erst Woche, dann Monat, dann Jahr. Farbe grün / gelb / orange / rot je nach Schlafdauer.
- **Essen**: eintragen, was man isst, locker, kein Kalorienzwang (Protein-Hinweis okay).
- (weitere später)

## Daten
- Alles **nur auf dem Handy** speichern (DSGVO, Gesundheitsdaten).

## Geld (später)
- Erst Nutzer sammeln: Ziel **1.000–10.000**.
- Dann **Abo** mit Stufen (z. B. Basis, Mittel mit mehr Funktionen und ohne Werbung, Premium). Die meisten sollen das mittlere nehmen.
- **Werbung erst ganz zum Schluss** und möglichst wenig.
- Abos über RevenueCat (kostenlos bis zu einem bestimmten Umsatz).

## Technik
- **Expo / React Native**: eine Codebasis für iPhone und Android.
- Testen über **Expo Go** am eigenen Handy, App-Store-Build über Expo in der Cloud.
- Apple Developer Account (99 $/Jahr) und Google Play (25 € einmalig) über die Eltern, erst wenn der Prototyp überzeugt.

## Marketing
- Social Media wie Duolingo, Videos mit dem Maskottchen.
- Besitzer ist selbst in der Gym-Szene aktiv und benutzt die App selbst.

## Nächster Schritt
Klickbarer Prototyp als Expo-App:
1. Fragebogen (Ziele, Zeit pro Woche)
2. Heute-Bildschirm mit Wetter, Maskottchen-Platzhalter und farbigen Aufgaben zum Abhaken + Animation + Streak
3. Schlaf-Tab mit Farbkästchen-Kalender
4. Einfaches Essen-Tab

## Design (Ergänzung)
- Farben: **Braun + Orange** als Basis, **Pink** für die antippbaren Punkte.
- **Tages-Pfad wie bei Duolingo**, aber nach **oben** gehend (man scrollt nach oben). Jeder Tag ist ein pinker Kreis.
- Stil: **flach und clean**, aber mit **Glanz-Effekt**: klar sichtbare Ränder, ein heller Glanzstreifen, etwas Tiefe. Nicht Frutiger Aero, sondern flache Farbflächen mit Glossy-Wirkung.
- Animationen so flüssig wie bei Duolingo.
- **Nur ein Maskottchen.** Keine Juwelen/Währung erstmal (vielleicht später).
- **Weniger Belohnungs-Spam** als Duolingo: lieber 1–2 Belohnungen, die wirklich etwas bringen. Nicht alles perfekt machen müssen.

## Abo-Ideen (später)
- Basis: günstig, ohne Werbung
- Pro (monatlich), Pro (jährlich)
- Lebenslang (~120 €)
- Familie
- Achtung: Rabatte nur echt anzeigen (in der EU sind erfundene „Sale“-Preise verboten).

## Maskottchen: jetzt Teddybär (statt Eichhörnchen)
- Stil wie der Duolingo-Vogel: klar, rund, große weiße Augen, kräftige flache Farben mit dunklerer Schattenseite. Muskeln deutlich sichtbar (Bizeps, Brust, Sixpack).
- Braun, hellbrauner/beiger Bauch, süße Augen, immer leicht animiert (atmet, blinzelt, wippt), wie ein Lebewesen, das man pflegt.
- Für alle Altersgruppen süß. Nie beleidigend: „pummelig“ heißt knuffig, nicht dick gemacht.

## Anmeldung (Reihenfolge)
1. Ziele wählen
2. Teddy benennen
3. Werte angeben: **Alter**, Größe, Gewicht, Körperbau (schlank / normal / eher kräftig). Das Alter hilft, Pläne passend zu machen (z. B. für Jugendliche keine harten Diät-Tipps).
4. Teddy wird daraus erzeugt, danach „Anpassen“-Knopf zum Feintunen

## Teddy-Körper
- Drei Werte, jeweils in 3 Stufen (im Hintergrund berechnet): **Größe** (klein/mittel/groß), **Gewicht** im Verhältnis zur Größe (leichter/normal/schwerer), **Körperfett** (wenig/normal/mehr, aus Selbsteinschätzung).
- Später zusätzlich **Muskeln**, die mit Training wachsen.
- Der Teddy verändert sich über die Zeit, wenn man fitter wird.
- Pro-Version (später): Fotos zum Aktualisieren, damit der Teddy realistischer wird.

## Vorsicht beim Körper-Thema
- Gewicht und Körperbau **freiwillig** („möchte ich nicht angeben“ immer möglich), besonders wegen Kindern und Jugendlichen.
- Zahlen nicht groß anzeigen, kein Vergleich mit anderen.
- Der Teddy wird vor allem durch **Gewohnheiten** fitter (dranbleiben, Training, Schlaf), nicht nur durch die Waage.

## Offen
- Teddy-Design überarbeiten (aktueller Entwurf gefällt noch nicht).
