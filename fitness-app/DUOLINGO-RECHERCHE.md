# Duolingo-Recherche für Talilulu

Stand: 29.11.2026. Gesammelt aus Duolingos eigenem Blog und aus Analysen anderer (Design-Blogs, Fallstudien, einer Uni-Arbeit).
**Wichtig:** Das meiste kommt **nicht** von Duolingo selbst. Genaue Zahlen (Millisekunden, Hex-Farben, Prozent) sind deshalb **nicht bestätigt**. Sie taugen als Richtwerte, aber nicht als Fakten.

Ziel: verstehen, **warum** Duolingo funktioniert, und die **Prinzipien** für Talilulu nutzen. **Nicht** kopieren: kein Grün, keine Eule, nicht ihre Schrift, nicht ihre Figuren. Das ist ihre Marke.

---

## 1. Animation

### So macht Duolingo es (Quelle: Duolingo-Blog)
- Die Figuren laufen in **Rive**, einem Tool für interaktive Animationen. Es funktioniert auf iOS, Android und im Web, und die Dateien bleiben klein.
- Herzstück ist eine **State Machine** (Zustandsmaschine): Die Figur hat Zustände wie *idle*, *freuen*, *traurig*, *sprechen*, und zwischen ihnen wird **weich überblendet**. Die App sagt nur „jetzt: freuen“, und Rive macht den Rest.
- **Zwei Ebenen gleichzeitig:** eine State Machine für **Körper und Posen**, eine zweite nur für den **Mund**. Beide laufen parallel.
- **Visemes** (Mundformen passend zu Lauten): Der Ton steuert den Mund, damit Sprechen synchron aussieht.
- Laut Dritten bestehen die Figuren aus **verschachtelten Artboards mit Knochen (Rig)**, und es gibt 20+ Mundformen pro Figur. Das ist nicht von Duolingo bestätigt.

### Begriffe
| Begriff | Bedeutung |
|---|---|
| **Rive** | Tool und Laufzeit für interaktive Vektor-Animationen (Alternative: Lottie, nur abspielen, kaum Logik) |
| **State Machine** | Logik, welcher Animations-Zustand gerade läuft und wie gewechselt wird |
| **Idle-Animation** | Ruhe-Animation: atmen, blinzeln, wippen. Lässt die Figur „lebendig“ wirken |
| **Blend / Transition** | weicher Übergang zwischen zwei Animationen |
| **Rig / Bones** | „Skelett“ der Figur, damit sich Teile natürlich bewegen |
| **Viseme** | Mundform für einen Laut |
| **Overshoot / Squash & Stretch** | Bewegung schießt kurz über das Ziel hinaus bzw. wird gestaucht und gedehnt. Wirkt verspielt und weich |
| **Micro-Interaction** | kleine Reaktion auf eine Aktion (Knopf drücken, Haken setzen) |

### Für Talilulu
- Teddy in **Rive** bauen, mit State Machine: `idle` (atmen, blinzeln) · `freuen` · `stolz` · `müde` · `jubeln` · `winken`.
- **Körper-Werte als Eingaben** in die State Machine: Fett, Muskeln, Größe als Zahlen von 0 bis 1. Dann kann sich der Teddy **stufenlos** verändern. Das passt zu unserem Teddy-Konzept.
- Expo/React Native unterstützt Rive (`rive-react-native`).

---

## 2. Art-Style (Illustration)

Laut Zusammenfassungen der offiziellen Duolingo-Richtlinien:
- **Wenige Grundformen:** abgerundetes Rechteck (am häufigsten), Kreis, abgerundetes Dreieck. **Alle Ecken rund**, nichts Spitzes.
- **Faustregel „15 Formen“:** Eine Illustration mit 6 Formen ist zu abstrakt, mit 30 zu viel, ungefähr 15 passt.
- **Augen:** wenige feste Augen-Typen, Pupillen leicht außermittig (wirkt lebendig). Figuren immer mit Persönlichkeit posieren, gern auf den Gesichtsausdruck zuschneiden.
- **Flach**, kräftige Farbflächen, keine Fotos. Die Figuren **sind** der Inhalt.
- **Feste Regeln für alles**, von der Mundposition bis zur Haarplatzierung, damit verschiedene Zeichner gleich zeichnen.

### Für Talilulu
- Eigene Formsprache: **rund und weich**, Teddy aus großen Kreisen und abgerundeten Rechtecken.
- **Eigene Farben:** Braun, Orange, Pink (siehe KONZEPT.md), **nicht** Grün.
- Unser Extra: **flach, aber mit Glanzpunkt** (heller Fleck oben links) und **dunklerem Unterrand**.
- Eine **Design-Bibel** anlegen: erlaubte Formen, Augen, Farben, Strichstärken, Posen.

---

## 3. UI-Design

Laut Design-Analysen (nicht offiziell):
- **3D-Buttons:** flache Fläche mit **dunklerer Unterkante** („Lippe“, ungefähr 4 px). Beim Drücken verschwindet die Kante und der Button rutscht nach unten, als würde man einen echten Knopf drücken.
- **Timing:** Button-Druck ungefähr **180 ms**, Freischalten eines Pfad-Knotens ungefähr **320 ms** mit **Overshoot**.
- **Schrift:** sehr runde, fette Überschriften-Schrift (bei Duolingo „Feather Bold“, eigens gezeichnet) und runde, gut lesbare Fließtext-Schrift.
- **Farben:** eine starke Hauptfarbe, dunkles Grau für Text, viel Weiß, Signalfarben für richtig/falsch.
- **Lern-Pfad (Path):** eine Spur aus runden Knoten, der aktuelle Knoten hervorgehoben, gesperrte Knoten grau.

### Für Talilulu
- Buttons mit Unterrand und Drück-Animation (180 ms), Glanzpunkt oben.
- **Pfad nach oben** (unsere Idee), aktueller Tag **pink**.
- Runde Schrift **mit freier Lizenz**, z. B. Nunito oder Baloo 2. Feather gehört Duolingo.

---

## 4. Sound und Belohnungen

- **Eine Aktion, eine Reaktion:** jede Handlung bekommt genau eine klare Rückmeldung (Ton, Animation) und nicht fünf gleichzeitig.
- Typisch: Erfolgs-Ton, Konfetti, Figur jubelt. Die Figur antippen löst lustige Reaktionen aus.

### Für Talilulu
- Kurze, warme Sounds (Abhaken, Tag geschafft, Wetter wird besser).
- **Wenige, wertvolle Belohnungen** (dein Wunsch): nach dem Tag eine kurze Feier, kein Belohnungs-Regen.
- **Haptik** (Vibration) beim Abhaken. Dazu gab es kaum Infos über Duolingo, ist aber in Apps üblich.

---

## 5. Das System (Gamification)

| Mechanik | Wie es bei Duolingo funktioniert | Wozu |
|---|---|---|
| **Streak** | jeden Tag mindestens 1 Lektion, sonst zurück auf 0. Ein **Streak Freeze** schützt einen verpassten Tag | **Gewohnheit**. Ein großes Ziel wird zu einer täglichen Ja/Nein-Frage |
| **XP** | Punkte für jede Lektion | Fortschritt sichtbar machen, Grundlage für Ligen |
| **Ligen** | jede Woche eine Gruppe mit ungefähr 30 Leuten, 10 Stufen von Bronze bis Diamant, Auf- und Abstieg | **Wettbewerb** |
| **Herzen** | Fehler kosten Herzen, ohne Herzen keine Lektion (oder bezahlen) | Sorgfalt. Gleichzeitig ein **Bezahl-Hebel** |
| **Gems** | Spielwährung für Streak-Reparatur, Herzen, Extras | Belohnung und Shop |
| **Quests** | tägliche und monatliche Mini-Ziele, Freundes-Quests | **Abwechslung**, sozial |
| **Benachrichtigungen** | Erinnerung am Abend, wenn der Streak bald verloren geht | Rückkehr |

**Die Schleife (Habit Loop):** Auslöser (Erinnerung) → Handlung (kurze Lektion) → Belohnung (XP, Animation) → Investition (Streak wird länger, man will ihn nicht verlieren).

**Kritische Stimmen:** Die Wirkung einzelner Mechaniken ist kaum öffentlich belegt. Zum Beispiel wird oft „+25 % durch Ligen“ genannt, aber ohne Quelle. Und Herzen, Druck-Benachrichtigungen und Streak-Angst werden oft als **nervig oder manipulativ** empfunden. Genau das hast du selbst kritisiert.

### Für Talilulu: übernehmen, anpassen, weglassen
| Duolingo | Talilulu |
|---|---|
| Streak | ✅ **übernehmen**, aber freundlich: Teddy ist enttäuscht, nicht böse. **Ruhetage zählen** (Fitness braucht Pausen!) |
| Streak Freeze | ✅ als **„Ruhetag-Karte“**, gratis ein paar pro Monat |
| XP | ✅ als **„Energie“**, macht Teddy stärker und Wetter schöner |
| Ligen | ⏳ **später**, optional (Freunde statt Fremde) |
| Herzen | ❌ **weglassen**. Bei Fitness nicht sinnvoll, wirkt strafend |
| Gems / Shop | ⏳ später, vielleicht Outfits für den Teddy |
| Quests | ✅ **Tagesaufgaben** sind unser Kern (Gym, Schritte, Schlaf, Wasser …) |
| Benachrichtigungen | ✅ **eine** freundliche Erinnerung am Tag, abschaltbar |
| Wetter (unsere Idee) | ✅ ersetzt viel „Druck“ durch **Stimmung**: Wer dranbleibt, hat Sonne |

---

## 6. Was wir bewusst NICHT machen
- Keine **Angst-Mechaniken** (Herzen, drohende Benachrichtigungen, Schuld-Texte).
- Kein **Belohnungs-Spam** nach jeder Kleinigkeit.
- Keine Kopie von **Grün, Eule, Feather-Schrift oder Duolingo-Figuren**.
- Kein Kalorien-Zwang, keine Körper-Scham (siehe KONZEPT.md).

---

## Quellen
- Duolingo-Blog: [World character visemes](https://blog.duolingo.com/world-character-visemes)
- [DEV: How Duolingo uses Rive](https://dev.to/uianimation/how-duolingo-uses-rive-for-their-character-animation-and-how-you-can-build-a-similar-rive-mascot-5d19)
- [DEV: Duolingo-style animations in Rive](https://dev.to/uianimation/how-duolingo-style-character-animations-are-built-in-rive-and-how-product-teams-integrate-them-into-2k6l)
- [Medium: Duolingo-style animation in mobile apps](https://uianimation.medium.com/duolingo-style-animation-in-mobile-apps-2026-how-it-works-and-what-a-rive-animator-brings-to-53f21ab79cbc)
- [Zookeeper: Character + Animation](https://zookeeper.com/blog/i-have-a-confession-to-make-im-an-addict)
- [Dawn: The best brand guidelines ever?](https://www.wearedawn.co.uk/insight/best-brand-guidelines-ever/)
- [unfairly.ai: Duolingo brand guidelines](https://www.unfairly.ai/brand-guidelines/duolingo/)
- [Rainbrand: Duolingo brand guidelines](https://www.rainbrand.com/brand-guidelines/duolingo/)
- [madegooddesigns: Feather Green, Duo & Type](https://madegooddesigns.com/duolingo-brand-guidelines/)
- [Nathan Haynes-Magyar: How to draw Duo](https://www.nathanmagyar.com/blog/how-to-draw-duo/)
- [Blake Crosley: Gamification as design language](https://blakecrosley.com/guides/design/duolingo)
- [Medium: Micro-interactions on Duolingo](https://medium.com/@Bundu/little-touches-big-impact-the-micro-interactions-on-duolingo-d8377876f682)
- [Ripplix: Duolingo UI animations](https://www.ripplix.com/apps/duolingo-ui-animations)
- [Sayan Gupta: Duolingo's gamification playbook](https://sayangupta.substack.com/p/duolingos-gamification-playbook-breaking)
- [Ludaxis: Psychology of gamification](https://www.ludaxis.io/blog/gamification-in-apps-duolingo-case-study-2026)
- [Uladzimir Shauchenka: Duolingo case study](https://www.uladshauchenka.com/p/duolingo-case-study-the-gamification)
- [NoGood: Duolingo PLG strategy](https://nogood.io/2023/10/09/duolingo-case-study)
- [Uni Oulu: Keeping the streak alive (Abschlussarbeit)](https://oulurepo.oulu.fi/bitstream/10024/54117/1/nbnfioulu-202502121605.pdf)

## Wer hat Duolingos Design gemacht? (vom Nutzer eingefügte Google-KI-Übersicht, nicht einzeln geprüft)
- **Duo & Figuren:** Greg Hartman (Head of Art), Redesign 2019, dazu die Figuren-Welt (Lily, Zari, Oscar). Die Eulen-Idee kam von den Gründern Luis von Ahn und Severin Hacker.
- **Marke, Logo, Schrift (2019):** Agentur Johnson Banks (London, Michael Johnson). Die eigene Schrift **Feather Bold** kam von Fontsmith/Monotype, die Buchstaben sind von Duos Federn inspiriert.
- **App & UX:** Ryan Sims (Design-Chef, Design-Team wurde zur zweitgrößten Abteilung), Jack Morgan (erstes Duolingo Design System), Tyler Murphy (Design-Richtlinien).

**Was Talilulu daraus mitnimmt:**
1. **Erst das Maskottchen, dann die Marke.** Bei Duolingo bestimmt Duo den Ton der ganzen Marke. Bei uns soll der Teddy Farben, Formen und Schrift vorgeben.
2. **Eine eigene, runde, fette Schrift.** Für den Anfang nehmen wir eine kostenlose (z. B. Nunito Black oder Fredoka). Später passen wir sie an, mit runden Enden wie Teddy-Pfoten.
3. **Ein Design System von Anfang an:** feste Farben, Knöpfe, Abstände und Formen in einer Datei, damit alles zusammenpasst.
4. **Später eine kleine Figuren-Welt** (Freunde vom Teddy, z. B. für Schlaf, Essen, Laufen). Das ist erst nach dem Start sinnvoll.
5. **Design ist Chefsache.** Duolingo hat sehr viel in Design investiert. Bei uns gilt: Lieber weniger Funktionen, die dafür richtig schön sind.
