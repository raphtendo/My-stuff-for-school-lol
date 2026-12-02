# Talilulu: Wie eine Social-App aufgebaut sein muss (Recherche 01.12.2026)

Ergänzt `RECHERCHE.md` (Konkurrenz, Wachstum, Recht). Hier geht es um **Aufbau und Gestaltung**.

## 1. Was Nutzer an einer Social-App hält
1. **Der „Aha-Moment“ muss in der ersten Minute kommen.** Wer am ersten Tag den Wert spürt, kommt an Tag 1, 7 und 30 wieder (a16z). Bei Social-Apps ist das fast immer: **Freunde sehen** (Facebook: „7 Freunde in 10 Tagen“).
   → Talilulu: Nach dem Charakter sofort Freunde per Username adden und den ersten Moment snappen. Kein leerer Bildschirm ohne Aufgabe.
2. **Man muss etwas tun können, auch wenn noch keine Freunde da sind** (WeChat-Prinzip).
   → Talilulu: Der Community-Feed nach Kategorien funktioniert ohne Freunde.
3. **Gen Z will weniger Druck und mehr Echtheit.** 83 % der jungen Erwachsenen haben ihre Social-Media-Zeit schon mal begrenzt. BeReal wurde groß mit „teilen statt angeben“ (Studie mit 29 Jugendlichen, CSCW 2024). Locket: nur enge Freunde, kein endloser Feed.
   → Talilulu: „You don't need to be perfect.“ Keine Filter, die Gesichter verändern, nur Looks für die Stimmung. Öffentlich zählen nur Upvotes, Downvotes beeinflussen nur die Reihenfolge.
4. **Kleine, private Räume statt großer Bühne.** Trend 2026: Gruppen, private Bereiche, Mitbestimmung.
   → Talilulu: Freunde-Feed als eigener Tab. Später: Räume (Bahnhof).
5. **Kontrolle für den Nutzer**: Blockieren, Melden, Löschen müssen sofort da sein (auch Jugendschutz).

## 2. Wie sie gestaltet sein muss
- **Ruhige, klare Bildschirme**, große Schrift, einfache Navigation. Der Inhalt (Fotos) ist der Star, die Oberfläche tritt zurück.
- **Höchstens 5 Tabs unten**, die Haupt-Aktion (Snappen) in der Mitte und am größten. Daumen-Zone: alles Wichtige unten.
- **Ein Post auf einen Blick:** wer (Avatar + Name), wann, Kategorien, Foto, Votes. Nicht mehr.
- **Hick's Law beim Posten:** Kategorien, die man oft benutzt, kommen zuerst. Max. 5.
- **Feiern statt Zählen:** Kleine Animationen beim Upvote, beim Posten, beim Streak. Kein Druck mit roten Zahlen.
- **Markenfarbe sparsam:** Mauve für Aktionen und Logo, Himmelblau als Akzent, sonst ruhiges Lavendel-Weiß. Kein Schwarz (Tusche).

## 3. Charaktere: einfacher und „unserer“
- Einfache Avatare sind **auch klein noch erkennbar** (Test: auf Profilbild-Größe verkleinern). Gut ist **ein starkes Merkmal** statt vieler Details.
- Bitmoji ist stark beim Ausdruck (Gefühle, Posen), aber detailliert und „menschlich“. Wir machen das Gegenteil: **eine Form für alle**.
- **Neuer Stil „Talis“:** kleine Geister-Bohnen aus Grundformen, in Markenfarben statt Hautfarben. Der wellige Boden kommt vom Geister-Stern-Maskottchen.
  - Für jeden gleich und fair, keine Körpervergleiche (passt zu „kein Druck“).
  - Funktioniert als Profilbild, Sticker, Emoji, im Bahnhof und auf Merch.
  - Wenige Teile: **Farbe (8) · Augen (6) · Mund (5) · Kopf (9) · Brille (3)** = über 6.000 Kombinationen.
  - Geldquelle später: neue Kopf-Teile und Farben verkaufen (wie Zepeto/Roblox), ohne den Stil zu zerstören.

## 4. Version 1 (gebaut): bewusst weggelassen
- **Chat:** braucht private, geschützte Speicherung und Moderation (Jugendschutz). Kommt, wenn es einen echten Server gibt.
- **Bahnhof/Räume:** erst wenn genug Nutzer gleichzeitig da sind (Kaltstart).
- **Videos:** teuer zu speichern. Version 1 nur Fotos.

## Quellen
- [a16z: Benchmark your social app](https://a16z.com/do-you-have-lightning-in-a-bottle-how-to-benchmark-your-social-app/)
- [Appcues: Aha-Moment Beispiele](https://appcues.com/blog/aha-moment-examples) · [Auth0: Onboarding-Lektionen](https://auth0.com/blog/7-lessons-that-will-save-your-user-onboarding/)
- [Influencer Marketing Hub: Gen Z Trends 2026](https://influencermarketinghub.com/gen-z-social-media-trends/) · [Liftoff/AppRefinery: App-Trends 2026](https://liftoff.ai/?p=35565) · [JPLoft: Design-Trends](https://www.jploft.com/blog/social-media-app-development-trends)
- [BeReal-Studie (arXiv/CSCW)](https://arxiv.org/html/2408.02883v3) · [NPR zu BeReal](https://www.npr.org/transcripts/1102728947) · [TechCrunch zu Locket](https://techcrunch.com/2022/06/16/the-next-big-social-platform-isthe-smartphones-homescreen)
- [Einfache Avatare bei kleiner Größe](https://avatarmaker-svelte.pages.dev/blog/why-simple-avatars-often-look-better-at-small-sizes) · [Snap: Comic Bitmoji](https://newsroom.snap.com/introducing-comic-bitmoji?lang=en-GB)
