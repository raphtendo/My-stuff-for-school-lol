# Baut die Musterklausur (Aufgabenblatt + Text + Musterlösung) als PDF
import os, html
HERE = os.path.dirname(os.path.abspath(__file__))

STORY = """The key is heavier than it looks. I keep it in my left pocket,
where my hand can find it without anybody noticing. It is made of iron,
old and a little rusty, and it opens a door that no longer exists.
"Samir? Would you like to tell the class something about yourself?"
Mrs Hollis smiles at me the way people smile at small dogs and
hospital patients. Twenty-eight faces turn around. Twenty-eight pairs of eyes.
I stand up because in my old school you always stood up when a teacher
spoke to you. Somebody at the back laughs. I sit down again.
Something about myself. My name is Samir. I am sixteen. I am from
Aleppo. I like football and mathematics. These are the sentences I
practised in the camp, again and again, until they sounded like a song
I did not understand. They are true, but they are not me.
My hand closes around the key.
The morning the windows broke, my mother was making tea. I remember the
smell of mint and the sound of the glass, like a thousand tiny bells.
Then dust. Then silence. Then my father's voice, very calm, too calm,
telling us to take only what we could carry. My mother locked the door
behind us. She actually locked it, as if we were going to the market,
as if we would be back for dinner. Then she pressed the key into my palm.
"You keep it," she said. "One day you will open this door again."
"Samir?" Mrs Hollis is still smiling, but her smile is getting tired.
"My name is Samir," I say. My voice sounds strange in English, thin
and borrowed, like a jacket that belongs to someone else. "I am sixteen.
I am from Syria." A girl in the front row whispers something to her friend.
I hear the word "refugee". It is a heavy word, too. Heavier than the key.
In Aleppo I was not a refugee. I was the boy who scored the goal against
Al-Hamdaniya. I was Um Samir's son, the one who always carried the bread.
Here I am a word in a newspaper, a number on a form, a problem to be solved.
The boat was blue, I think, but it was night and everything was black.
Forty-one people. One engine. The sea did not care who we were. It
pushed and pulled us like a bored child playing with a toy. My little
sister cried until she had no voice left. I held the key so tightly that
it left a mark in my hand, a small red door, for three days.
"Thank you, Samir," says Mrs Hollis. "Welcome to Manchester." The
class claps, a short, polite noise, like rain that stops before it starts.
Outside, the sky is grey. It has been grey since we arrived in October.
My mother says the English sun is shy. My father says nothing. He used
to be an engineer. Now he cleans offices at night and sleeps in the
afternoon, and when he is awake he watches the news with the sound off.
At lunch I sit alone at the end of a long table. I eat my sandwich slowly
so that I have something to do with my hands. The noise in the canteen
is like the sea: loud, endless, and in a language I only half understand.
Then a chair scrapes beside me. A boy with red hair and a Manchester
United shirt sits down. He does not ask where I am from. He does not
ask about the war. He points at my exercise book, where I have drawn
a football pitch in the margin, with little arrows and crosses.
"Is that a 4-3-3?" he asks.
"4-2-3-1," I say.
He frowns, then grins. "Rubbish. Never works." He takes my pencil and
starts drawing his own arrows across my pitch. I want to tell him that he
is wrong. I want to tell him about the goal against Al-Hamdaniya. I want
to tell him so many things, but my English is still too small for them.
So I take the pencil back and draw a new arrow, long and straight,
right through his defence. He laughs, loudly, and the canteen does not
sound like the sea anymore.
In my pocket, the key is still there. Maybe, I think, a door is not
only a door. Maybe there are other ways to open one.""".split("\n")

ANNOT = [("l. 34", "Manchester", "city in the north-west of England"),
         ("l. 27", "Um Samir", "(Arabic) „mother of Samir“, polite way to address a mother"),
         ("l. 47", "4-3-3", "a football formation (tactics)"),
         ("l. 49", "rubbish", "(BE, coll.) nonsense")]

def tag(t, c="b"):
    return f'<span class="tag {c}">{t}</span>'

SUMMARY = f"""
<p>{tag("Umbrella sentence","z")} The short story <i>The Key</i>, written as a practice text in 2026, is about Samir, a sixteen-year-old refugee from Syria, who struggles to find his place at a new school in Manchester while he holds on to the memory of his lost home.</p>
<p>{tag("Vergangenheit","b")} Samir and his family had to flee from Aleppo after their house was destroyed. Before they left, his mother locked the front door and handed him the key, hoping that they would return one day. Since then, he has always carried it. On their way to Europe, the family crossed the sea in an overcrowded boat at night, which was traumatic for Samir.</p>
<p>{tag("Gegenwart","b")} In England, his family's life has changed dramatically: his father, who used to work as an engineer, now cleans offices at night and seems depressed. At school, Samir feels like an outsider. When his teacher asks him to introduce himself, he can only repeat a few memorised sentences and feels reduced to being a refugee. At lunch, he sits on his own until a classmate joins him and they start discussing football tactics.</p>
<p>{tag("Schlusssatz","z")} This small moment of friendship gives Samir hope that he might be able to build a new life without forgetting his past.</p>
"""

ANALYSIS = f"""
<p>{tag("Intro: Autor, Titel, Textsorte, Jahr","z")} In the short story <i>The Key</i> (2026), the author depicts the first day of a young Syrian refugee at an English school. {tag("Kernaussage + Aufgabe","z")} By employing a first-person narrator, flashbacks and a wide range of stylistic devices, the author conveys Samir's state of mind, which develops from loneliness and alienation to a first sign of hope.</p>

<p>{tag("P","p")} First of all, the narrative perspective makes the reader experience Samir's feelings very directly. The story is told by a first-person narrator in the present tense, so the reader seems to be sitting in the classroom next to him. {tag("E","p")} When the teacher asks him to talk about himself, his thoughts are presented in the form of an interior monologue: "Something about myself." (l. 9). He remembers the sentences he "practised in the camp" (l. 11) and admits that "[t]hey are true, but they are not me" (l. 12). {tag("E","p")} The antithesis between "true" and "not me" reveals that the memorised phrases cannot express who he really is. {tag("L","p")} Consequently, the reader understands that Samir feels alienated from himself in his new surroundings, while the limited perspective also shows that he cannot yet see how the others really think about him.</p>

<p>{tag("P","p")} Furthermore, the author uses flashbacks to show that Samir's traumatic past is always present in his mind. {tag("E","p")} The first flashback is triggered when his hand "closes around the key" (l. 13); suddenly the tense changes to the past: "The morning the windows broke, my mother was making tea." (l. 14). The simile "like a thousand tiny bells" (l. 15) contrasts the harmless, almost beautiful sound with the destruction of his home, and the anaphora "Then dust. Then silence." (l. 16) slows the scene down. Later, the sea is personified as something that "did not care who we were" (l. 30) and treats the refugees "like a bored child playing with a toy" (l. 31). {tag("E","p")} These devices emphasize how helpless and exposed Samir and his family were. {tag("L","p")} As the memories interrupt the present scenes without warning, the reader realizes that Samir has not yet come to terms with his experiences, which explains his silence in class.</p>

<p>{tag("P","p")} In addition, the key serves as the central symbol of the story and reflects Samir's inner conflict. {tag("E","p")} Right at the beginning, it is described as "heavier than it looks" (l. 1) and as opening "a door that no longer exists" (l. 3). Shortly afterwards, however, the label "refugee" is called "[h]eavier than the key" (l. 25). The contrast between his former identity, stressed by the anaphora "I was the boy … I was Um Samir's son" (ll. 26 f.), and the enumeration "a word in a newspaper, a number on a form, a problem to be solved" (l. 28) underlines how he has been reduced to a category. {tag("E","p")} The key therefore stands both for his lost home and for the burden of the past, whereas the word "refugee" represents the way society sees him. {tag("L","p")} Thus, the reader can feel the double weight Samir has to carry: his memories and other people's prejudices.</p>

<p>{tag("P","p")} Finally, the atmosphere and the ending show a development in Samir's state of mind. {tag("E","p")} At first, the setting is gloomy: the sky "has been grey since we arrived" (l. 36), and the noise in the canteen is compared to the sea (ll. 41 f.), linking the present to his trauma. When the classmate joins him, the anaphora "I want to tell him" (ll. 50–52) expresses Samir's longing for contact, and in the end the canteen "does not sound like the sea anymore" (ll. 54 f.). {tag("E","p")} The open ending, with the metaphor that there are "other ways to open" (l. 57) a door, suggests that friendship can become a new home. {tag("L","p")} In this way, the author makes the reader leave the story with a feeling of hope.</p>

<p>{tag("Conclusion: Ergebnisse + Bewertung + Aufgabe","z")} All in all, the first-person narration, the flashbacks and the symbol of the key effectively convey Samir's state of mind, which changes from loneliness and trauma to cautious hope. The use of these devices allows the reader to empathize with a young refugee and makes clear that integration does not depend on big gestures but on small moments of being seen as a person.</p>
"""

WHY = """
<table class="why">
<tr><td>Aufgabe erfüllt</td><td>Summary fasst nur <b>Situation + Vergangenheit</b> zusammen (wie gefragt). Analysis bleibt bei <b>„state of mind“</b> und nennt Erzähltechnik <b>und</b> Sprache.</td></tr>
<tr><td>Summary-Regeln</td><td>Umbrella sentence, <b>present tense</b> (Vergangenes im present perfect/past), <b>keine Zitate, keine direkte Rede, keine Zeilen, keine Meinung</b>, eigene Worte, nach Schwerpunkten geordnet (Vergangenheit → Gegenwart), ca. 200 Wörter.</td></tr>
<tr><td>Aufbau Analysis</td><td>Intro (1 Absatz) → <b>4 Hauptabsätze mit PEEL</b> → kurze Conclusion, die zur Aufgabe zurückgeht. Jeder Absatz hat <b>einen</b> Aspekt.</td></tr>
<tr><td>Belege</td><td>Kurze Zitate, <b>in den Satz eingebaut</b>, mit korrekten Zeilen: (l. 9), (ll. 26 f.), (ll. 50–52). Anpassungen im Zitat mit <b>[ ]</b>.</td></tr>
<tr><td>Wirkung statt Liste</td><td>Jedes Stilmittel wird <b>erklärt</b>: „emphasizes how helpless…“, „underlines how he has been reduced…“. Nie nur „There is a simile in line 15.“</td></tr>
<tr><td>Fachbegriffe</td><td>first-person narrator, interior monologue, flashback, simile, anaphora, antithesis, personification, enumeration, symbol, open ending, metaphor.</td></tr>
<tr><td>Sprache</td><td>Present tense, formell, <b>linking words</b> (First of all, Furthermore, In addition, Finally, Consequently, Thus, All in all), keine Kurzformen.</td></tr>
</table>
"""

def story_html():
    rows = []
    for i, line in enumerate(STORY, 1):
        n = str(i) if i % 5 == 0 or i == 1 else ""
        rows.append(f'<div class="ln"><span class="no">{n}</span><span class="tx">{html.escape(line)}</span></div>')
    return "\n".join(rows)

CSS = """
@page{size:A4;margin:16mm 17mm 15mm}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Nunito,sans-serif;color:#3C3C3C;font-size:11.6px;line-height:1.5}
.serif{font-family:'Liberation Serif','Times New Roman',serif}
.head{display:flex;justify-content:space-between;border-bottom:1.5px solid #3C3C3C;padding-bottom:2mm;margin-bottom:3mm;font-size:11px}
.head b{font-size:13px}
h1{font-family:Fredoka;font-weight:600;font-size:22px;margin:2mm 0 1mm}
h2{font-family:Fredoka;font-weight:600;font-size:16px;margin:4mm 0 1.5mm;color:#1F72B8}
.info{background:#F7F7F7;border:1px solid #E5E5E5;border-radius:8px;padding:2mm 3mm;margin:2mm 0;font-size:11px}
.tasks{counter-reset:t}
.task{display:flex;gap:3mm;margin:2.2mm 0;font-size:13px;line-height:1.45}
.task .n{font-weight:900;min-width:6mm}
.task .pts{margin-left:auto;white-space:nowrap;font-weight:800;color:#6B6B6B}
.story{margin-top:3mm;font-size:12.6px;line-height:1.62}
.ln{display:flex}
.no{width:9mm;flex:0 0 9mm;color:#6B6B6B;font-size:10px;text-align:right;padding-right:3mm;padding-top:2px}
.title{text-align:center;font-weight:700;font-size:15px;margin:3mm 0 2mm}
.src{font-size:10px;color:#6B6B6B;margin-top:2mm}
.ann{width:100%;border-collapse:collapse;font-size:10.5px;margin-top:2mm}
.ann td{border-top:1px solid #E5E5E5;padding:1mm 2mm}
.pb{page-break-before:always}
.model p{margin:0 0 2.6mm;font-size:12.2px;line-height:1.6;text-align:justify}
.tag{display:inline-block;font-size:9.5px;font-weight:900;font-style:normal;line-height:1.2;padding:.4mm 1.6mm;border-radius:5px;margin-right:1mm;vertical-align:1px}
.tag.z{background:#FFD3BF;color:#C24E14}.tag.b{background:#CDEBFF;color:#1F72B8}.tag.p{background:#D7F5C0;color:#3A8F24}
.hint{background:#FFF0B8;border-bottom:2px solid #FFC830;border-radius:8px;padding:2mm 3mm;margin:2mm 0 3mm;font-size:11px;font-weight:700}
.why{width:100%;border-collapse:separate;border-spacing:0 1.4mm;font-size:11.2px}
.why td{background:#F7F7F7;padding:1.8mm 2.4mm;vertical-align:top;line-height:1.45}
.why td:first-child{font-weight:900;color:#3A8F24;width:30%;border-radius:7px 0 0 7px}
.why td:last-child{border-radius:0 7px 7px 0}
.why b{color:#1F72B8}
.big{font-family:Fredoka;font-weight:700;font-size:40px;color:#3A8F24;line-height:1}
.wc{font-size:10px;color:#6B6B6B;margin:-1mm 0 2mm}
"""

def wc(s):
    import re
    s = re.sub(r'<span class="tag[^>]*>.*?</span>', '', s)
    s = re.sub(r'<[^>]+>', '', s)
    return len(s.split())

page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Musterklausur Englisch – The Key</title><style>{CSS}</style></head><body>

<div class="head"><span><b>English E4</b> · Klausur Nr. 2 · Musterklausur zum Üben</span><span>Name: ______________________ · Datum: ________</span></div>
<h1>Analysing a short story: <span style="color:#1F72B8">Migration</span></h1>
<div class="info"><b>Hilfsmittel:</b> ein- oder zweisprachiges Wörterbuch · <b>Bearbeitungszeit:</b> 90 Minuten · <b>Hinweis:</b> Achten Sie auf korrekte Zitierweise (l./ll.) und eine klare Gliederung (introduction – main part – conclusion).</div>

<h2>Assignments</h2>
<div class="tasks">
 <div class="task"><span class="n">1.</span><span><b>Sum up</b> what you learn about Samir's present situation and his past. <i>(approx. 150–200 words)</i></span><span class="pts">30 %</span></div>
 <div class="task"><span class="n">2.</span><span><b>Analyse</b> how the author conveys Samir's state of mind. Focus on <b>narrative technique</b> and the use of <b>language</b>.</span><span class="pts">70 %</span></div>
</div>
<div class="hint">ℹ️ In vielen BW-Klausuren gibt es noch eine 3. Aufgabe (<i>Comment</i> oder <i>Creative writing</i>). Laut eurem Kurschat kommen bei euch <b>Summary + Analysis</b> dran, deshalb hier nur diese zwei. Die Gewichtung (30/70) ist eine typische Annahme, nicht von eurer Lehrerin.</div>

<div class="title serif">The Key</div>
<div class="story serif">
{story_html()}
</div>
<div class="src">Practice text, written for this exercise (2026). [740 words]</div>
<table class="ann"><tr><td><b>Annotations</b></td><td></td><td></td></tr>
{''.join(f'<tr><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>' for a,b,c in ANNOT)}
</table>

<div class="pb"></div>
<div class="head"><span><b>Musterlösung</b> · so sieht eine 15-Punkte-Arbeit aus</span><span>Farbige Markierungen = nur zum Lernen, nicht in die Klausur schreiben</span></div>
<h1>1. Summary</h1>
<div class="wc">≈ {wc(SUMMARY)} Wörter</div>
<div class="model">{SUMMARY}</div>

<h1>2. Analysis</h1>
<div class="wc">≈ {wc(ANALYSIS)} Wörter · {tag("P","p")}{tag("E","p")}{tag("E","p")}{tag("L","p")} = Point · Evidence · Explain · Link</div>
<div class="model">{ANALYSIS}</div>

<div class="pb"></div>
<div class="head"><span><b>Warum 15 Punkte?</b></span><span>Checkliste zum Vergleichen mit deinem eigenen Text</span></div>
<div style="display:flex;align-items:center;gap:4mm;margin:2mm 0 3mm"><div class="big">15 P.</div><div>Die Musterlösung erfüllt alles, was auf euren Arbeitsblättern steht. So prüfst du deinen eigenen Text:</div></div>
{WHY}
<h2>Typische Punkt-Killer (so NICHT)</h2>
<table class="why">
<tr><td style="color:#D81726">„In line 15 there is a simile.“</td><td>Nur benannt, keine Wirkung → kaum Punkte. Besser: <b>„The simile … (l. 15) contrasts … and emphasizes …“</b></td></tr>
<tr><td style="color:#D81726">Zitat in der Summary</td><td>In der Summary <b>verboten</b>. Nur in der Analysis.</td></tr>
<tr><td style="color:#D81726">„Samir was sad.“</td><td>Falsche Zeit (past) und zu einfach. Besser: <b>„Samir feels alienated / lonely / overwhelmed.“</b></td></tr>
<tr><td style="color:#D81726">Nacherzählen</td><td>Die Analysis erzählt nicht die Handlung nach, sondern zeigt <b>wie</b> der Autor etwas zeigt.</td></tr>
<tr><td style="color:#D81726">„I think the story is good.“</td><td>Keine Meinung in Summary/Analysis. Bewertung nur in der Conclusion, sachlich: <b>„effectively conveys …“</b></td></tr>
</table>
<div class="hint">✍️ <b>Übungstipp:</b> Deck die Musterlösung ab, schreib selbst Aufgabe 1 (15 Min.) und einen PEEL-Absatz zu Aufgabe 2 (15 Min.). Dann vergleich mit der Checkliste oder schick mir deinen Text zum Korrigieren.</div>
</body></html>"""

open(os.path.join(HERE, "Musterklausur_The_Key.html"), "w").write(page)
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    p = b.new_page(viewport={"width": 665, "height": 1000})
    p.goto("file://" + os.path.join(HERE, "Musterklausur_The_Key.html")); p.wait_for_timeout(400)
    over = p.evaluate("""()=>[...document.querySelectorAll('.tx')].filter(e=>e.getBoundingClientRect().height>24).length""")
    print("umgebrochene Zeilen:", over)
    p.pdf(path=os.path.join(HERE, "Musterklausur_The_Key.pdf"), format="A4", print_background=True,
          display_header_footer=True, header_template="<span></span>",
          footer_template='<div style="font-size:8px;width:100%;text-align:center;color:#ADADAD">Seite <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
          margin={"top": "16mm", "bottom": "15mm", "left": "17mm", "right": "17mm"})
    b.close()
print("Summary-Wörter:", wc(SUMMARY), "Analysis-Wörter:", wc(ANALYSIS), "Story-Wörter:", sum(len(l.split()) for l in STORY), "Zeilen:", len(STORY))
