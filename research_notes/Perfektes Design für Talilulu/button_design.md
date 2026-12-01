# Button-Design in mobilen Apps (Social/Consumer) – Stand Dez. 2026

> Hinweis zur Recherche: Viele Seiten waren in dieser Umgebung gesperrt (nngroup.com, m3.material.io, w3.org, smashingmagazine.com, addyosmani.com, joshwcomeau.com, composables.com). Diese Inhalte stammen aus Suchergebnis-Ausschnitten; das ist bei den Belegen vermerkt. Die Apple-HIG-Seite „Buttons“ (Stand 16.12.2025, Liquid Glass) und die Compose-Seite `ButtonDefaults` konnten vollständig gelesen werden.

## 1. Touch-Target-Größen und Abstände

### Takeaway
Untergrenze für Konformität ist 24×24 CSS-px (WCAG 2.2 AA). Für eine gute Bedienung gelten 44×44 pt (Apple) bzw. 48×48 dp mit 8 dp Abstand (Google). Die Forschung zeigt: am Bildschirmrand braucht es größere Ziele (11–12 mm) als in der Mitte (~7 mm).

### Cited Findings
- Apple HIG: „a button needs a hit region of at least 44x44 pt — in visionOS, 60x60 pt“. Außerdem: genug Raum um den Button, damit man ihn optisch und beim Antippen von Nachbarelementen unterscheiden kann. — [Apple HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Google/Android: Touch-Ziele mindestens 48×48 dp, mit 8 dp oder mehr Abstand zueinander. Auf der Material-Density-Seite wird für iOS 44×44 als Empfehlung genannt. — [Android Accessibility Help: Touch target size](https://support.google.com/accessibility/android/answer/7101858?hl=en); [Material: Applying density](https://material.io/design/layout/applying-density.html) (nur Suchausschnitt)
- Material: Sichtbare Buttons dürfen kleiner sein als das Touch-Ziel. Beispiele aus Sekundärquellen: M3-Button mit 40 dp sichtbarer Höhe in einer 48-dp-Tap-Fläche; Wikimedia: „colored background 40dp high (tap target for all buttons is 48dp)“; altes M1: Button 36 dp hoch, Touch-Ziel 48 dp. — [Wikimedia Phabricator T331450](https://phabricator.wikimedia.org/T331450); [M1 Buttons](https://m1.material.io/components/buttons.html) (nur Suchausschnitte; auf m3.material.io nicht überprüfbar)
- WCAG 2.2 SC 2.5.8 Target Size (Minimum), Level AA, neu in 2.2: mindestens 24×24 CSS-px. Ausnahmen: (a) Abstand, d. h. ein 24-px-Kreis um die Zielmitte schneidet kein Nachbarziel; (b) ein gleichwertiges größeres Ziel auf derselben Seite; (c) Inline-Links im Fließtext; (d) Größe wird vom User-Agent bestimmt; (e) die Darstellung ist wesentlich. Die AAA-Stufe 2.5.5 (Enhanced) verlangt 44×44. — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Seite gesperrt, über Snippets); [DAISY KB](https://kb.daisy.org/publishing/docs/wcag/target-size-minimum.html); [Cornell](https://wa-reviews.hosting.cornell.edu/guidelines/70); [Disability World](https://www.disabilityworld.org/toolkit/standards/wcag/2-5-8-target-size-minimum/)
- MIT Touch Lab (Fingergröße): Die Quellen widersprechen sich. NN/g und Smashing nennen 1,6–2 cm Breite der Fingerkuppe bzw. des Zeigefingers. Hurff schreibt der Lab-Studie 8–10 mm Fingerkuppe zu. Die Originalarbeit wurde nicht gefunden. — [NN/g Touch Target Size](https://www.nngroup.com/articles/touch-target-size/) (Snippet); [Smashing 2012](https://shop.smashingmagazine.com/2012/02/finger-friendly-design-ideal-mobile-touchscreen-target-sizes/); widersprochen von [Scott Hurff](https://www.scotthurff.com/posts/how-to-make-truly-tappable-user-interfaces/)
- Fehlerquoten:
  - Parhi et al. 2006: Ab 9,6 mm (Einzeltipp) bzw. 7,7 mm (Serientipps) gibt es keine signifikanten Unterschiede mehr in der Fehlerrate. — [Parhi et al., MobileHCI 2006](https://www.telerik.com/docs/default-source/blogs-docs/parhi-mobilehci06-pdf)
  - Spielstudie mit ca. 120 Mio. Taps: Bei Zielen unter 8 mm wurden mehr als 40 % verfehlt; über 12 mm wird es kaum noch genauer. — [Huber, LMU Paper-Review](https://www.mmi.ifi.lmu.de/lehre/ss15/ps/papers/Huber-InputOnTouchDevices.pdf)
  - Lee & Zhai 2009: Empfehlung mindestens 10 mm. Die kleinste getestete Größe (10 mm) hatte die meisten Fehltipps. — [W3C Mobile A11y TF Research Summary](https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Summary_of_Research_on_Touch/Pointer_Target_Size) (Snippet)
  - In der Literatur schwankt die nötige Mindestgröße zwischen 10,5 und 26 mm, je nach Studienbedingungen. — [Huber](https://www.mmi.ifi.lmu.de/lehre/ss15/ps/papers/Huber-InputOnTouchDevices.pdf)
- Hoober: Die Genauigkeit liegt bei ca. 7 mm in der Bildschirmmitte und 12 mm in den Ecken; ein Teil der Nutzer verfehlt trotzdem. Gegen Rage-Taps empfiehlt er oben 11 mm (31 pt / 42 px) und unten 12 mm (34 pt / 46 px). Oberer und unterer Rand sind deutlich ungenauer als die Seiten. Abstände misst man von Mitte zu Mitte. — [UXmatters 2017](https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php); [Smashing Cheatsheet 2023](https://www.smashingmagazine.com/2023/04/accessible-tap-target-sizes-rage-taps-clicks) (Snippet); [UXmatters 2013](https://uxmatters.com/mt/archives/2013/11/design-for-fingers-and-thumbs-instead-of-touch.php); Kritik an 44 pt: [Hoober „44 px: Why Apple is Wrong“](https://medium.com/@shoobe01/44-px-why-apple-is-wrong-6bd6f6846871)
- Bei Buttons ohne Text gilt laut Apple: etwa 10 px Polster zwischen Bild und Button-Rand, weil der Rand die Klickfläche bestimmt, auch wenn man ihn nicht sieht (Hinweis für macOS-Image-Buttons). — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)

### Inferences
- Für Talilulu als Regel: Tap-Fläche mindestens 48×48 (erfüllt Apple und Google). Buttons am oberen und unteren Rand eher 11–12 mm (ca. 44–48 pt) plus 8 dp Abstand. Icons dürfen kleiner aussehen, solange die Tap-Fläche groß bleibt.
- 24 px ist nur die rechtliche bzw. Barrierefreiheits-Untergrenze und kein Designziel.

### Gaps
- Die Original-Daten des MIT Touch Lab (Dandekar et al. 2003) wurden nicht gefunden; die Werte zur Fingergröße widersprechen sich.
- m3.material.io war nicht erreichbar, daher sind die exakten M3-Specs dort nicht bestätigt.

## 2. Button-Hierarchie (primär/sekundär/tertiär/destruktiv)

### Takeaway
Pro Ansicht gibt es eine klar hervorgehobene Hauptaktion (Apple: „one or two“). Die Hierarchie entsteht über den Stil (gefüllt → getönt → Umriss → Text) und nicht über die Größe. Destruktive Aktionen bekommen nie die Primär-Rolle.

### Cited Findings
- Apple: Für die wahrscheinlichste Aktion den prominenten Stil (Akzentfarbe als Hintergrund) verwenden. „Keep the number of prominent buttons to one or two per view“, denn zu viele erhöhen die kognitive Last. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Apple: „Use style — not size — to visually distinguish the preferred choice“. Gleich große Buttons signalisieren ein zusammengehöriges Set; unterschiedliche Größen nebeneinander wirken verwirrend. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Apple-Rollen: Normal, Primary (Akzentfarbe, per Return bestätigbar), Cancel, Destructive (System-Rot). „Don’t assign the primary role to a button that performs a destructive action, even if that action is the most likely choice“, weil Leute prominente Buttons oft anklicken, ohne sie zu lesen. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- iOS-Stile: filled (am prominentesten, „avoid using too many filled buttons in a view“), tinted, gray/bordered, plain/borderless. Seit iOS 26 gibt es zusätzlich `.glass` und `.glassProminent` (Liquid Glass). — [Apple HIG (Snippet)](https://developer-mdn.apple.com/design/human-interface-guidelines/components/menus-and-actions/buttons); [LiquidGlassReference, inoffiziell](https://github.com/conorluddy/LiquidGlassReference)
- Apple (Liquid Glass, Dez. 2025): Wenn der Inhalt schon bunt ist, die monochrome Standard-Beschriftung bevorzugen und keine ähnliche Farbe für Label und Hintergrund wählen. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Material 3 hat 5 Button-Typen: Filled (`Button`), Filled Tonal, Elevated, Outlined, Text. Jeder hat eigene Standardfarben und -formen. — [Compose ButtonDefaults](https://developer.android.com/reference/kotlin/androidx/compose/material3/ButtonDefaults)
- Destruktive Dialoge (NN/g): Der Dialog soll die Anfrage wiederholen und die konkrete Folge benennen. Bestätigungen nur bei folgenschweren oder irreversiblen Aktionen einsetzen; Undo ist noch besser. Weitere Quellen: Destruktiv nie als Default-Button; konkretes Label („Delete account“) statt Ja/Nein; Bestätigen-Button nicht an dieselbe Stelle wie den auslösenden Button setzen. — [NN/g Confirmation Dialog](https://www.nngroup.com/articles/confirmation-dialog/) (Snippet); [Uxcel](https://app.uxcel.com/courses/ux-design-psychology/the-nature-of-user-errors-902/confirm-destructive-actions-4778); [UX Psychology](https://uxpsychology.substack.com/p/how-to-design-better-destructive)

### Inferences
- Für Talilulu: eine einzige große gefüllte 3D-Hauptaktion pro Screen. Sekundär ein heller (weißer/getönter) Button mit grauer Lippe, tertiär ein reiner Text-Button. „Löschen“ und „Abo kündigen“ nie als Hauptbutton, sondern als Text-Button in Rot mit Bestätigung oder Undo. Das passt zu Hick's Law und zur CLAUDE.md-Regel „wenig Auswahl“.

### Gaps
- Kein Primärbeleg von NN/g für die wörtliche Regel „one primary per screen“ (Seite gesperrt); Apple sagt „one or two“.

## 3. Form, Eckenradius, Höhe, Beschriftung

### Takeaway
Der Trend geht zu stark gerundeten Buttons (Kapsel/Pill bei Apple Liquid Glass und M3 Expressive mit Formwechsel beim Drücken). Übliche Höhen sind 40 dp (M3 Standard) und 44–56 pt für große Haupt-Buttons. Labels: Verb am Anfang, 1–3 Wörter, Satz- statt Großschreibung (Apple nutzt Title Case).

### Cited Findings
- M3 (Expressive) hat 5 Größen von Extra Small bis Extra Large mit eigener Höhe, Icongröße, Icon-Abstand und Innenabstand je Größe. Es gibt eine runde Standardform, eine `squareShape`-Variante und eigene „pressed shapes“: Beim Drücken ändert sich die Form (Shape-Morphing). Dazu kommen Helfer `shapesFor(buttonHeight)` und `textStyleFor(buttonHeight)`. Die dp-Zahlen sind auf der Seite nicht ausgeschrieben. — [Compose ButtonDefaults](https://developer.android.com/reference/kotlin/androidx/compose/material3/ButtonDefaults); [M3 Expressive Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-language)
- Sekundärquellen nennen für die M3-Standardhöhe 40 dp, Mindestbreite 48 dp und Icon-Buttons 40 dp sichtbar bei 48 dp Touchfläche. — [M3-Skill-Referenz](https://skills.sh/shelbeely/shelbeely-agent-skills/material-design-3-components) (inoffiziell)
- FAB in M3: 56 dp (Standard), 80 dp (Medium), 96 dp (Large). Die 40-dp-Small-FAB ist laut einem Blog veraltet. Radien je nach Quelle 16–20 dp (Standard) bzw. 28–32 dp (Large); widersprüchlich und nicht offiziell bestätigt. — [Material 3 FAB Blog](https://knockzyteam.blogspot.com/2025/06/materialfab.html); [M3-Skill-Referenz](https://skills.sh/shelbeely/shelbeely-agent-skills/material-design-3-components)
- Apple visionOS-Größen: Mini 28, Small 32, Regular 44, Large 52, XL 64 pt. Regeln dort: Icon-Button rund, Text-Button als Kapsel oder abgerundetes Rechteck, Icon+Text als Kapsel. „The more rounded a button’s shape, the easier it is for people to look steadily at it“; allein stehend die Kapsel bevorzugen; in vertikalen Stapeln abgerundete Rechtecke, in horizontalen Reihen Kapseln. watchOS: alle Inline-Buttons als Kapsel; Hauptaktionen über die volle Breite („easier to tap“); gestapelte Buttons gleich hoch. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Apple-Labels: „a few words“, Title Case, wenn möglich mit einem Verb beginnen (z. B. „Add to Cart“). Bekannte Icons für bekannte Aktionen, z. B. Teilen-Symbol; Text, wenn er klarer ist als ein Icon. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- Satzschreibung ist die vorherrschende Empfehlung (Carbon, Firefox, Splunk: mit Verb beginnen, 1–2 Wörter). VERSALIEN schlechter lesbar; Screenreader können Versal-Strings buchstabieren, daher Großschreibung höchstens per CSS. — [Carbon](https://v10.carbondesignsystem.com/guidelines/content/writing-style); [Splunk](https://help.splunk.com/splunk-style-guide/ui-text-guidelines/button-labels); [Firefox Acorn](https://acorn.firefox.com/latest/content/capitalization-4nEWdMUM); [TestMu A11y-Regel](https://www.testmuai.com/support/docs/accessibility-android-rule-button-capitalization-check/)
- Duolingo (reverse-engineered, inoffiziell): Radius ca. 16 px, Primärgrün #58CC02 mit dunkler Kante #58A700; Labels in Versalien und fett. — [open-design.ai Duolingo](https://open-design.ai/systems/duolingo/); [webdesignhot](https://www.webdesignhot.com/api/design-md/duolingo.md)

### Inferences
- Für Talilulu: Hauptbuttons über die volle Breite, ca. 50–56 pt hoch, Radius 14–16 px (wie Duolingo) oder Kapsel. Konsistent bleiben: eine Form für alle Text-Buttons, runde Icon-Buttons. Labels mit Verb, 1–3 Wörter, auf Deutsch in Satzschreibung („Training starten“). Bei Versalien wie Duolingo braucht Fredoka bzw. Nunito Bold Laufweite; der Screenreader-String sollte normal geschrieben sein.

### Gaps
- Instagram-Radius (8–10 px) und TikTok-Buttonmaße: keine verlässliche Quelle gefunden. TikTok-„Safe-Zone“-Angaben (rechts 120–180 px bei 1080×1920) beschreiben nur den Videoüberlagerungsbereich, nicht die Icons, und widersprechen sich. — [Hopper](https://www.hopperhq.com/blog/tiktok-dimensions/); [Socialync](https://www.socialync.io/tools/safe-zones/tiktok)
- Exakte dp-Werte der M3-Expressive-Größen (vermutet 32/40/56/96/136) nicht bestätigt.

## 4. Zustände, Feedback und Duolingos 3D-Buttons

### Takeaway
Jeder eigene Button braucht einen Drück-Zustand (Apple). Üblich: Skalierung 0,95–0,97 in 100–160 ms plus leichte Haptik. Duolingos 3D-Lippe (dunklere Unterkante 4 px, beim Drücken nach unten verschoben) ist ein starker Signifier: NN/g zeigt, dass schwache, flache Signifier ~22 % langsamer machen.

### Cited Findings
- Apple: „Always include a press state for a custom button. Without a press state, a button can feel unresponsive.“ Bei Aktionen, die nicht sofort fertig sind, einen Ladeindikator im Button zeigen, optional mit anderem Label („Checkout“ → „Checking out…“). — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- M3: Jeder Typ hat Elevation-Werte für default/pressed/focused/hovered/disabled sowie eigene Farben für den deaktivierten Container und Inhalt. Expressive fügt „pressed shapes“ hinzu. — [Compose ButtonDefaults](https://developer.android.com/reference/kotlin/androidx/compose/material3/ButtonDefaults)
- Drück-Animation (Konvention, kein Standard): Skalierung 0,95–0,98, z. B. 0,97 mit 160 ms ease-out. Button-Mikrointeraktionen 100–150 ms, Gesamtbudget unter 300 ms. Reduced-Motion respektieren. — [Emil Kowalski Skills Guide](https://instagit.com/emilkowalski/skills/how-to-implement-button-press-feedback-with-scale/); [react-ui-animate](https://react-ui-animate.js.org/docs/interactive/press-animations); [HeroUI Pressable Feedback](https://heroui.com/docs/native/components/pressable-feedback)
- Haptik: Android-Prinzip „less is more“, denn zu viel Vibration nervt und stumpft ab. iOS-Impact light/medium/heavy für knopfartiges Feedback. — [Android Haptics Principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles)
- Duolingo-3D-Rezept (inoffiziell): durchgehende 4-px-Unterkante in dunklerer Stufe derselben Farbe. Beim Drücken (`:active`) wandert der Button ca. 4 px nach unten und die Kante verschwindet, sodass er „einsinkt“. Weiße Sekundärbuttons haben eine hellgraue Kante (#E5E5E5). Eine andere Quelle nennt 2 px Drücktiefe und #46A302 als Pressed-Farbe; die Werte schwanken. — [open-design.ai](https://open-design.ai/systems/duolingo/); [webdesignhot](https://www.webdesignhot.com/api/design-md/duolingo.md); [DEV: Duolingo 3D Button in SwiftUI mit Haptik](https://dev.to/yossabourne/making-3d-button-with-haptic-effect-like-duolingo-in-swiftui-2mj9); Technik: [Josh Comeau 3D Button](https://www.joshwcomeau.com/animation/3d-button/) (gesperrt), [CSS-Tricks](https://css-tricks.com/?p=18286)
- NN/g Eyetracking (71 Nutzer, 9 Sites): Bei schwachen Signifiern brauchten Nutzer 22 % mehr Zeit und hatten 25 % mehr Fixationen. Flache Ziele wurden oft angeschaut, aber nicht als klickbar erkannt. NN/g: „Flat design isn't the enemy — weak or absent signifiers are.“ — [NN/g Flat UI](https://nngroup.com/articles/flat-ui-less-attention-cause-uncertainty) (Snippet); [The Register](https://www.theregister.com/2017/09/05/flat_uis_designs_are_22_per_cent_slower_official/); [NN/g Response](https://www.nngroup.com/articles/response-criticisms-flat-design/)
- Deaktivierte Buttons sind von WCAG-Kontrastregeln ausgenommen. — [W3C 1.4.11 (Snippet)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast)

### Inferences
- 3D-Lippe passt gut für verspielte Consumer-Apps mit wenigen, wichtigen Aktionen (Lernen, Fitness, Onboarding). Sie ist ein eindeutiger Signifier und gibt beim Drücken ein körperliches Gefühl. Flache oder Text-Buttons sind besser für dichte Bereiche (Feeds, Toolbars, Listen), wo viele 3D-Kanten unruhig wirken und die Hierarchie verwässern. Empfehlung: 3D nur für primäre und sekundäre Buttons; Icons im Feed flach.
- Für Talilulu: Drücken = 3–4 px nach unten plus Kante weg, 100–150 ms, leichte Haptik (light impact). Ladezustand im Button mit Spinner und Label „Speichere…“. Disabled in heller Stufe, ohne Lippe, mit Text weiterhin lesbar.

### Gaps
- Kein offizieller Duolingo-Design-Blogartikel zu den 3D-Buttons gefunden; alle Werte sind nachgebaut.
- Keine Studie, die 3D- und flache Buttons direkt in Conversion oder Fehlern vergleicht (nur NN/g zu Signifiern allgemein).

## 5. Platzierung: Daumenzone, Sticky CTA, FAB, Feed-Icons

### Takeaway
49 % halten das Handy einhändig, aber die Griffe wechseln ständig. Hoober selbst warnt davor, die klassische „Daumenzonen“-Grafik als einzigen Standard zu nehmen. Die Bildschirmmitte ist am genauesten, die Ränder brauchen größere Ziele. Hauptaktionen unten über die volle Breite sind gängig und laut Apple leichter zu treffen.

### Cited Findings
- Hoober 2013 (ca. 1.300 Beobachtungen): 49 % einhändig, 36 % gehalten (cradled), 15 % beidhändig; Griffe wechseln häufig. — [UXmatters 2013](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)
- Laut einem Interview mit Hoober ist die Daumenzonen-Grafik als alleiniger Standard „not correct“. Die oft zitierte Zahl „75 % Daumen“ ist irreführend. Bei Rechtshändern sind die unteren und die oberen rechten Ecken am ungenauesten. — [Addy Osmani](https://addyosmani.com/blog/touch-friendly-design/) (Snippet); [Smashing Thumb Zone](https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users) (Snippet)
- Hoober: Genauigkeit 7 mm in der Mitte, 12 mm in den Ecken; Ziele unten 12 mm, oben 11 mm. — [UXmatters 2017](https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php); [Smashing](https://www.smashingmagazine.com/2023/04/accessible-tap-target-sizes-rage-taps-clicks)
- Apple (watchOS, übertragbar): Hauptaktionen über die volle Breite, weil sie besser aussehen und leichter zu treffen sind. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)
- FAB = Hauptaktion des Screens (Material). Größen: 56/80/96 dp. — [Knockzy Blog](https://knockzyteam.blogspot.com/2025/06/materialfab.html)
- TikTok: Die Aktionsleiste rechts (Like/Kommentar/Teilen/Speichern) liegt etwa ab Bildschirmmitte abwärts; Safe-Zone-Tools reservieren rechts 120–180 px von 1080 px. Echte Icon-Maße sind nicht dokumentiert. — [Hopper](https://www.hopperhq.com/blog/tiktok-dimensions/); [Socialync](https://www.socialync.io/tools/safe-zones/tiktok)
- Destruktive Aktionen: Bestätigen-Button nicht an dieselbe Stelle wie den Auslöser legen (verhindert Doppeltipp-Unfälle); destruktiv nie als Default. — [Uxcel](https://app.uxcel.com/courses/ux-design-psychology/the-nature-of-user-errors-902/confirm-destructive-actions-4778)

### Inferences
- Für Talilulu: Primärer CTA als Sticky-Button unten (volle Breite, über der Home-Indicator-Safe-Area, 12 mm bzw. ca. 48 pt hoch). Feed-Aktionen in einer rechten Leiste im mittleren Drittel. Seltene oder destruktive Aktionen oben oder in Menüs, weg vom Daumen.

### Gaps
- Keine offiziellen Maße für TikTok oder Instagram; keine aktuelle (2024–2026) Studie zur Daumenzone auf großen Handys gefunden.

## 6. Barrierefreiheit: Kontrast und Farbe

### Takeaway
Button-Text braucht 4,5:1 (großer Text ab 18,66 px fett bzw. 24 px: 3:1). Eine Button-Fläche oder -Grenze braucht 3:1 nur, wenn sonst nichts den Button erkennbar macht. Zustände nie nur über Farbe zeigen.

### Cited Findings
- WCAG 1.4.11 Non-text Contrast (AA): 3:1 für UI-Komponenten und Zustandsanzeigen. Eine sichtbare Begrenzung ist nur nötig, „when there is no other visual way to identify the presence of the control“. Inaktive bzw. disabled Controls sind ausgenommen. Praxisquellen (Pearson) lesen das strenger: 3:1 für Buttons. — [W3C Understanding 1.4.11](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast) (Snippet); [Pearson](https://www.pearson.com/accessibility-guidelines/perceivable-principle/non-text-contrast.html)
- WCAG 1.4.3 Contrast (Minimum): 4,5:1 für normalen Text, 3:1 für großen Text. — [W3C 1.4.3](https://w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [WebAIM](https://webaim.org/articles/contrast/)
- Apple: Destruktiv = System-Rot, Primär = Akzentfarbe. Die Rolle steckt aber zusätzlich im Label und in der Position, nicht nur in der Farbe. Label mit Verb, das die Folge benennt. — [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons.md)

### Inferences
- Achtung beim Duolingo-Stil: Weißer Text auf hellem Grün (#58CC02) erreicht wahrscheinlich weniger als 4,5:1 (eigene Schätzung, nicht gemessen). Mit großem fettem Text (≥18,66 px bold) reicht 3:1. Sonst dunklere Mittelstufe oder Tusche #3C3C3C als Textfarbe verwenden. Vor dem Festlegen mit einem Kontrastrechner prüfen.
- Für die 3D-Lippe: Die dunkle Kante allein kann die 3:1-Grenze zum Hintergrund liefern, wenn die Fläche zu hell ist.

### Gaps
- Gemessene Kontrastwerte der Duolingo-Farben wurden nicht gefunden; die exakte W3C-Formulierung (Seite gesperrt) nur über Snippets.
