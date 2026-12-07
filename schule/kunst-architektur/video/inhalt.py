# Inhalt des Lernvideos: jede Folie hat einen Einstieg und Punkte, die nacheinander erscheinen.
# "say" = was die Stimme spricht, "cap" = Untertitel (optional, sonst = say)

SVG_MASSIV = """
<svg viewBox="0 0 300 220" class="ill">
  <ellipse cx="150" cy="205" rx="120" ry="10" fill="#E5E5E5"/>
  <rect x="40" y="60" width="180" height="140" rx="10" fill="#ADADAD"/>
  <rect x="200" y="60" width="60" height="140" rx="10" fill="#6B6B6B"/>
  <rect x="40" y="60" width="180" height="22" rx="8" fill="#C9C9C9"/>
  <rect x="70" y="105" width="26" height="34" rx="8" fill="#3C3C3C"/>
  <rect x="120" y="105" width="26" height="34" rx="8" fill="#3C3C3C"/>
  <rect x="170" y="105" width="26" height="34" rx="8" fill="#3C3C3C"/>
  <rect x="112" y="150" width="40" height="50" rx="10" fill="#3C3C3C"/>
</svg>"""

SVG_SKELETT = """
<svg viewBox="0 0 300 220" class="ill">
  <ellipse cx="150" cy="205" rx="120" ry="10" fill="#E5E5E5"/>
  <rect x="44" y="64" width="212" height="136" rx="6" fill="#CDEBFF"/>
  <rect x="40" y="56" width="220" height="14" rx="6" fill="#C24E14"/>
  <rect x="40" y="110" width="220" height="12" rx="6" fill="#FF7A3D"/>
  <rect x="40" y="160" width="220" height="12" rx="6" fill="#FF7A3D"/>
  <rect x="44" y="56" width="14" height="146" rx="6" fill="#C24E14"/>
  <rect x="143" y="56" width="14" height="146" rx="6" fill="#C24E14"/>
  <rect x="242" y="56" width="14" height="146" rx="6" fill="#C24E14"/>
  <rect x="70" y="76" width="34" height="10" rx="5" fill="#FFFFFF"/>
  <rect x="170" y="128" width="34" height="10" rx="5" fill="#FFFFFF"/>
</svg>"""

SVG_SAVOYE = """
<svg viewBox="0 0 420 250" class="ill">
  <ellipse cx="210" cy="232" rx="180" ry="12" fill="#E5E5E5"/>
  <rect x="140" y="150" width="140" height="80" rx="40" fill="#D7F5C0"/>
  <rect x="160" y="150" width="100" height="80" rx="30" fill="#58C93B" opacity=".35"/>
  <rect x="80" y="150" width="9" height="82" rx="4" fill="#ADADAD"/>
  <rect x="150" y="150" width="9" height="82" rx="4" fill="#ADADAD"/>
  <rect x="262" y="150" width="9" height="82" rx="4" fill="#ADADAD"/>
  <rect x="330" y="150" width="9" height="82" rx="4" fill="#ADADAD"/>
  <rect x="60" y="62" width="300" height="92" rx="8" fill="#FFFFFF"/>
  <rect x="60" y="140" width="300" height="14" rx="6" fill="#E5E5E5"/>
  <rect x="76" y="88" width="268" height="26" rx="6" fill="#3C3C3C"/>
  <rect x="84" y="92" width="60" height="6" rx="3" fill="#6B6B6B"/>
  <rect x="180" y="34" width="110" height="34" rx="17" fill="#FFFFFF"/>
  <circle cx="110" cy="54" r="14" fill="#58C93B"/>
  <circle cx="132" cy="56" r="11" fill="#3A8F24"/>
  <circle cx="320" cy="55" r="12" fill="#58C93B"/>
</svg>"""

SVG_MODULOR = """
<svg viewBox="0 0 345 400" class="ill">
  <ellipse cx="120" cy="388" rx="80" ry="8" fill="#E5E5E5"/>
  <rect x="96" y="250" width="22" height="136" rx="11" fill="#C24E14"/>
  <rect x="124" y="250" width="22" height="136" rx="11" fill="#FF7A3D"/>
  <rect x="88" y="120" width="66" height="148" rx="26" fill="#FF7A3D"/>
  <rect x="100" y="160" width="42" height="70" rx="20" fill="#FFD3BF"/>
  <circle cx="121" cy="92" r="26" fill="#FF7A3D"/>
  <circle cx="113" cy="88" r="4" fill="#3C3C3C"/><circle cx="131" cy="88" r="4" fill="#3C3C3C"/>
  <rect x="146" y="20" width="18" height="120" rx="9" fill="#FF7A3D" transform="rotate(8 155 130)"/>
  <rect x="66" y="128" width="18" height="96" rx="9" fill="#C24E14" transform="rotate(10 75 130)"/>
  <rect x="232" y="16" width="10" height="370" rx="5" fill="#E5E5E5"/>
  <rect x="200" y="16" width="44" height="8" rx="4" fill="#1F72B8"/>
  <rect x="200" y="74" width="44" height="8" rx="4" fill="#C24E14"/>
  <rect x="200" y="228" width="44" height="8" rx="4" fill="#C24E14"/>
  <rect x="200" y="378" width="44" height="8" rx="4" fill="#3C3C3C"/>
  <text x="252" y="28" class="svgt" fill="#1F72B8">2,26 m</text>
  <text x="252" y="86" class="svgt" fill="#C24E14">1,83 m</text>
  <text x="252" y="240" class="svgt" fill="#C24E14">1,13 m</text>
  <text x="252" y="390" class="svgt">0</text>
</svg>"""

SVG_BIG = """
<svg viewBox="0 0 420 220" class="ill">
  <ellipse cx="210" cy="206" rx="190" ry="10" fill="#E5E5E5"/>
  <path d="M40 200 L40 120 Q40 108 52 104 L230 50 Q246 46 246 62 L246 200 Z" fill="#ADADAD"/>
  <path d="M52 112 L236 58 L236 76 L52 130 Z" fill="#58C93B"/>
  <rect x="200" y="20" width="18" height="40" rx="8" fill="#6B6B6B"/>
  <circle cx="209" cy="14" r="10" fill="#E5E5E5"/>
  <circle cx="226" cy="8" r="8" fill="#E5E5E5"/>
  <rect x="280" y="100" width="110" height="100" rx="10" fill="#FFD3BF"/>
  <path d="M280 200 L280 150 Q330 100 390 100 L390 200 Z" fill="#FF7A3D"/>
  <rect x="300" y="168" width="70" height="10" rx="5" fill="#C24E14"/>
  <text x="70" y="190" class="svgt">CopenHill</text>
  <text x="290" y="130" class="svgt">8 House</text>
</svg>"""

SLIDES = [
  dict(tag="KUNST-KLAUSUR", title="Architektur: alles für die Klausur", color="z",
       intro="Morgen Kunstklausur Architektur? In ein paar Minuten hast du alles drauf.",
       items=[
         ('<div class="chips"><span class="chip">Skelett vs. Massiv</span><span class="chip">Le Corbusier</span><span class="chip">5 Punkte</span><span class="chip">Modulor</span><span class="chip">BIG</span><span class="chip">Klausur-Aufbau</span></div>',
          "Skelettbau, Massivbau, Le Corbusier, seine fünf Punkte, der Modulor, BIG und wie du die Analyse schreibst."),
         ('<div class="big">Los geht\'s! 🏛️</div>', "Los geht's."),
       ]),
  dict(tag="GRUNDLAGEN", title="5 Fachbegriffe", color="b",
       intro="Erst die Fachbegriffe. Die bringen dir in jeder Analyse Punkte.",
       items=[
         ('<div class="row"><b>Baukörper</b> = die äußere Gesamtform (Würfel, Quader, Zylinder …)</div>', "Baukörper: die äußere Gesamtform, zum Beispiel Würfel, Quader oder Zylinder."),
         ('<div class="row"><b>Fassade</b> = die Außenhaut, die Ansichtsseite</div>', "Fassade: die Außenhaut, also die Ansichtsseite des Gebäudes."),
         ('<div class="row"><b>Grundriss</b> = Schnitt von oben, zeigt die Raumaufteilung</div>', "Grundriss: ein waagrechter Schnitt von oben. Er zeigt die Raumaufteilung."),
         ('<div class="row"><b>Gliederung</b> = horizontal / vertikal, Achsen, Rhythmus</div>', "Gliederung: Ist das Gebäude horizontal oder vertikal gegliedert? Gibt es Achsen und Rhythmus?"),
         ('<div class="row"><b>Wirkung</b> = offen ↔ geschlossen, leicht ↔ schwer</div>', "Und die Wirkung: offen oder geschlossen, leicht oder schwer."),
       ]),
  dict(tag="BAUWEISE", title="Massiv vs. Skelett", color="z",
       intro="Die wichtigste Frage: Wer trägt das Haus?",
       items=[
         ('<div class="duo"><div class="card">' + SVG_MASSIV + '<h3>Massivbau</h3><p><b>Die Wände tragen.</b><br>Stein, Ziegel, Beton<br>kleine Fenster<br>wirkt <b>schwer, geschlossen</b></p></div>',
          "Massivbau: Die Wände tragen. Stein, Ziegel oder Beton. Deshalb nur kleine Fenster, und das Haus wirkt schwer und geschlossen."),
         ('<div class="card">' + SVG_SKELETT + '<h3>Skelettbau</h3><p><b>Ein Gerüst trägt.</b><br>Stützen + Träger aus Stahl, Stahlbeton, Holz<br>große Glasflächen<br>wirkt <b>leicht, offen</b></p></div></div>',
          "Skelettbau: Ein Gerüst aus Stützen und Trägern trägt, aus Stahl, Stahlbeton oder Holz. Die Wände sind frei, also gehen riesige Glasflächen. Wirkt leicht und offen."),
         ('<div class="merke">Merke: <b>Wand trägt = Massiv.</b> <b>Gerüst trägt = Skelett.</b></div>', "Merke: Wand trägt gleich Massiv. Gerüst trägt gleich Skelett."),
       ]),
  dict(tag="DER STAR DER MODERNE", title="Le Corbusier", color="b",
       intro="Jetzt der wichtigste Architekt der Moderne: Le Corbusier.",
       items=[
         ('<div class="row"><b>1887–1965</b>, Schweizer-Franzose, eigentlich Charles-Édouard Jeanneret</div>', "Er lebte von achtzehnhundertsiebenundachtzig bis neunzehnhundertfünfundsechzig und hieß eigentlich Charles-Édouard Jeanneret."),
         ('<div class="row"><b>1914 Dom-Ino-Haus</b>: Skelett aus Stahlbeton – Platten + Stützen + Treppe</div>', "Neunzehnhundertvierzehn entwickelt er das Dom-Ino-Haus: nur Platten, Stützen und eine Treppe aus Stahlbeton. Also ein Skelettbau."),
         ('<div class="quote">„Das Haus ist eine Wohnmaschine.“</div>', "Sein berühmtester Satz: Das Haus ist eine Wohnmaschine. Funktion zuerst!"),
       ]),
  dict(tag="1927 · LE CORBUSIER", title="Die 5 Punkte", color="z",
       intro="Seine fünf Punkte einer neuen Architektur, neunzehnhundertsiebenundzwanzig. Eselsbrücke: Pia dreht gerne lange Filme.",
       items=[
         ('<div class="pt"><span class="n">P</span><div><b>Pilotis</b> – Stützen heben das Haus vom Boden</div></div>', "P wie Pilotis: Stützen heben das Haus vom Boden."),
         ('<div class="pt"><span class="n">D</span><div><b>Dachgarten</b> – die Natur kommt aufs Dach zurück</div></div>', "D wie Dachgarten: Die Grünfläche, die man unten verbaut, kommt aufs Dach."),
         ('<div class="pt"><span class="n">G</span><div><b>Freier Grundriss</b> – Wände frei setzbar</div></div>', "G wie freier Grundriss: Die Wände können überall stehen, weil sie nichts tragen."),
         ('<div class="pt"><span class="n">L</span><div><b>Langfenster</b> – Fensterband über die ganze Breite</div></div>', "L wie Langfenster: ein Fensterband über die ganze Breite, für gleichmäßiges Licht."),
         ('<div class="pt"><span class="n">F</span><div><b>Freie Fassade</b> – trägt nicht, frei gestaltbar</div></div>', "F wie freie Fassade: Sie trägt nicht und kann frei gestaltet werden."),
         ('<div class="merke">Alle 5 gehen nur wegen dem <b>Skelettbau</b>!</div>', "Und alle fünf funktionieren nur wegen dem Skelettbau."),
       ]),
  dict(tag="BEISPIEL", title="Villa Savoye", color="g",
       intro="Das Paradebeispiel: die Villa Savoye.",
       items=[
         ('<div class="card c">' + SVG_SAVOYE + '</div>', "Gebaut neunzehnhundertachtundzwanzig bis neunzehnhunderteinunddreißig in Poissy bei Paris."),
         ('<div class="row"><b>1928–1931, Poissy bei Paris</b> – weißer Kubus auf Pilotis</div>', "Ein weißer Kubus, der auf dünnen Stützen steht. Hier siehst du alle fünf Punkte auf einmal."),
         ('<div class="row">Erdgeschoss gebogen = <b>Wendekreis des Autos</b>, innen eine <b>Rampe</b></div>', "Das gebogene Erdgeschoss folgt dem Wendekreis eines Autos. Innen führt eine Rampe nach oben."),
         ('<div class="merke">Wirkung: <b>schwebt, leicht, wie eine Maschine</b></div>', "Wirkung: Das Haus schwebt, wirkt leicht und technisch, wie eine Maschine."),
       ]),
  dict(tag="MASS-SYSTEM", title="Der Modulor", color="z",
       intro="Der Modulor: Le Corbusiers Maßsystem nach dem Menschen.",
       items=[
         ('<div class="duo"><div class="card c">' + SVG_MODULOR + '</div>', "Grundlage ist ein Mensch mit einem Meter dreiundachtzig."),
         ('<div class="col"><div class="row"><b>1,83 m</b> Mensch</div><div class="row"><b>2,26 m</b> mit erhobenem Arm</div><div class="row"><b>1,13 m</b> Bauchnabel</div>',
          "Mit erhobenem Arm zwei Meter sechsundzwanzig, der Bauchnabel liegt bei einem Meter dreizehn."),
         ('<div class="row">aus <b>Goldenem Schnitt</b> + Fibonacci, <b>rote</b> und <b>blaue</b> Reihe</div></div></div>', "Daraus macht er mit dem Goldenen Schnitt zwei Zahlenreihen: die rote und die blaue Reihe."),
         ('<div class="merke">Buch <b>1948</b> · Ziel: Bauen im <b>menschlichen Maß</b> · z. B. Unité d\'Habitation, Marseille</div>', "Das Buch dazu kam neunzehnhundertachtundvierzig. Ziel: Bauen im menschlichen Maß. Benutzt zum Beispiel bei der Unité d'Habitation in Marseille."),
       ]),
  dict(tag="HEUTE", title="BIG – Bjarke Ingels", color="g",
       intro="Und jetzt die Gegenwart: Bjarke Ingels und sein Büro BIG aus Kopenhagen.",
       items=[
         ('<div class="row"><b>*1974</b>, Däne, gründet <b>BIG</b> 2005/06 in Kopenhagen</div>', "Bjarke Ingels ist Däne, geboren neunzehnhundertvierundsiebzig. Sein Büro BIG gründet er zweitausendfünf in Kopenhagen."),
         ('<div class="quote">„Yes is More“</div>', "Sein Motto: Yes is More. Ein Wortspiel auf Mies van der Rohes Less is More."),
         ('<div class="row"><b>Hedonistische Nachhaltigkeit</b>: umweltfreundlich <b>UND</b> Spaß</div>', "Seine Idee: hedonistische Nachhaltigkeit. Umweltfreundlich bauen, aber so, dass es Spaß macht."),
         ('<div class="card c">' + SVG_BIG + '</div>', "Beispiele: CopenHill, zweitausendneunzehn, eine Müllverbrennungsanlage mit Skipiste auf dem Dach. Und das 8 House, zweitausendzehn, in Achter-Form mit Rampe bis ganz oben."),
       ]),
  dict(tag="VERGLEICH", title="Le Corbusier vs. BIG", color="b",
       intro="Der Vergleich, der garantiert drankommt.",
       items=[
         ('<table><tr><th></th><th>Le Corbusier</th><th>BIG</th></tr><tr><td>Zeit</td><td>Moderne, 1920er–60er</td><td>heute, ab 2005</td></tr>', "Zeit: Le Corbusier ist die Moderne, BIG ist heute."),
         ('<tr><td>Motto</td><td>„Wohnmaschine“, Funktion</td><td>„Yes is More“, Spaß</td></tr>', "Motto: Wohnmaschine und Funktion gegen Yes is More und Spaß."),
         ('<tr><td>Form</td><td>weißer Kubus, rechter Winkel</td><td>gekippt, verdreht, Rampen</td></tr>', "Form: weißer Kubus mit rechten Winkeln gegen gekippte, verdrehte Formen mit Rampen."),
         ('<tr><td>Dach</td><td>Dachgarten</td><td>Dach als Park / Skipiste</td></tr></table>', "Dach: Bei Le Corbusier ein Dachgarten, bei BIG wird das Dach zum Park oder zur Skipiste."),
         ('<div class="merke">Gemeinsam: beide wollen das <b>Leben verbessern</b> – BIG führt den <b>Dachgarten</b> weiter.</div>', "Gemeinsam: Beide wollen das Leben der Menschen verbessern. BIG denkt den Dachgarten einfach weiter."),
       ]),
  dict(tag="KLAUSUR", title="So schreibst du die Analyse", color="z",
       intro="Und so schreibst du die Analyse. Fünf Schritte.",
       items=[
         ('<div class="pt"><span class="n">1</span><div><b>Einleitung</b> – Architekt, Name, Ort, Jahr, Funktion</div></div>', "Eins, Einleitung: Architekt, Name, Ort, Jahr und Funktion."),
         ('<div class="pt"><span class="n">2</span><div><b>Beschreibung</b> – vom Großen zum Kleinen: Lage, Baukörper, Fassade, Material</div></div>', "Zwei, Beschreibung: vom Großen zum Kleinen. Lage, Baukörper, Fassade, Material."),
         ('<div class="pt"><span class="n">3</span><div><b>Analyse</b> – Bauweise, Gliederung, Proportion, Licht, Fachbegriffe</div></div>', "Drei, Analyse: Bauweise, Gliederung, Proportion, Licht. Hier zählen die Fachbegriffe."),
         ('<div class="pt"><span class="n">4</span><div><b>Deutung</b> – Wirkung + Absicht + Zeitbezug</div></div>', "Vier, Deutung: Wie wirkt das Gebäude, was wollte der Architekt, was hat das mit seiner Zeit zu tun?"),
         ('<div class="pt"><span class="n">5</span><div><b>Fazit</b> – eigene Meinung mit Begründung</div></div>', "Fünf, Fazit: deine eigene Meinung, immer mit Begründung."),
       ]),
  dict(tag="PUNKTE-TRICK", title="Wirkung + weil", color="g",
       intro="Der Punkte-Trick: Jede Beobachtung bekommt eine Wirkung und ein weil.",
       items=[
         ('<div class="say">„Durch die schlanken Pilotis <b>wirkt</b> der Baukörper <b>leicht und schwebend</b>, <b>weil</b> er sich vom Boden löst.“</div>', "Zum Beispiel: Durch die schlanken Pilotis wirkt der Baukörper leicht und schwebend, weil er sich vom Boden löst."),
         ('<div class="say">„Das Langfenster <b>betont</b> die <b>horizontale Gliederung</b>.“</div>', "Oder: Das Langfenster betont die horizontale Gliederung."),
         ('<div class="merke">Beobachtung → <b>Fachbegriff</b> → <b>Wirkung</b> → <b>weil</b></div>', "Also immer: Beobachtung, Fachbegriff, Wirkung, weil."),
       ]),
  dict(tag="QUIZ", title="Kannst du's?", color="b",
       intro="Schnelles Quiz. Antworte im Kopf.",
       items=[
         ('<div class="q">Die 5 Punkte? → <b>Pilotis, Dachgarten, freier Grundriss, Langfenster, freie Fassade</b></div>', "Die fünf Punkte? Pilotis, Dachgarten, freier Grundriss, Langfenster, freie Fassade."),
         ('<div class="q">Wie groß ist der Modulor-Mensch? → <b>1,83 m</b></div>', "Wie groß ist der Modulor-Mensch? Ein Meter dreiundachtzig."),
         ('<div class="q">Was trägt beim Skelettbau? → <b>Stützen + Träger</b></div>', "Was trägt beim Skelettbau? Stützen und Träger."),
         ('<div class="q">BIG-Motto? → <b>„Yes is More“</b></div>', "Das Motto von BIG? Yes is More."),
       ]),
  dict(tag="DU SCHAFFST DAS", title="Viel Erfolg morgen! 💪", color="z",
       intro="Zum Schluss nochmal die Kurzfassung.",
       items=[
         ('<div class="merke">Wand trägt = <b>Massiv</b> · Gerüst trägt = <b>Skelett</b></div>', "Wand trägt gleich Massiv, Gerüst trägt gleich Skelett."),
         ('<div class="merke">Pia Dreht Gerne Lange Filme · <b>1,83 m</b> · <b>Yes is More</b></div>', "Pia dreht gerne lange Filme. Ein Meter dreiundachtzig. Yes is More."),
         ('<div class="big">Immer: Wirkung + weil ✅</div>', "Und immer: Wirkung plus weil. Viel Erfolg morgen!"),
       ]),
]
