# Baut die markierte Version der Musterklausur: Text + Lösung mit allen Markierungen
import os, re, html
HERE = os.path.dirname(os.path.abspath(__file__))
ns = {"__file__": os.path.join(HERE, "baue_musterklausur.py")}
exec(open(ns["__file__"]).read(), ns)
STORY, SUMMARY, ANALYSIS, CSS, tag, ANNOT = (ns[k] for k in ["STORY", "SUMMARY", "ANALYSIS", "CSS", "tag", "ANNOT"])

# --- Markierungen im Text: (Zeile, Ausdruck, Label) ---
MARKS = [
 (1, "The key is heavier than it looks", "Symbol"),
 (3, "a door that no longer exists", "Symbol/Metapher"),
 (6, "Twenty-eight faces turn around. Twenty-eight pairs of eyes.", "Anapher"),
 (9, "Something about myself.", "Interior monologue"),
 (12, "They are true, but they are not me.", "Antithese"),
 (13, "My hand closes around the key.", "Auslöser Flashback"),
 (14, "The morning the windows broke, my mother was making tea.", "FLASHBACK (past tense)"),
 (15, "like a thousand tiny bells", "Simile"),
 (16, "Then dust. Then silence.", "Anapher + kurze Sätze"),
 (23, "like a jacket that belongs to someone else", "Simile"),
 (25, "Heavier than the key.", "Kontrast/Symbol"),
 (26, "I was the boy", "Anapher"),
 (27, "I was Um Samir's son", "Anapher"),
 (28, "a word in a newspaper, a number on a form, a problem to be solved", "Aufzählung"),
 (29, "The boat was blue", "FLASHBACK 2"),
 (30, "The sea did not care who we were.", "Personifikation"),
 (31, "like a bored child playing with a toy", "Simile"),
 (33, "a small red door", "Symbol"),
 (35, "like rain that stops before it starts", "Simile"),
 (36, "Outside, the sky is grey.", "Atmosphäre"),
 (42, "is like the sea", "Simile → Trauma"),
 (50, "I want to tell him", "Anapher"),
 (51, "I want to tell him", "Anapher"),
 (54, "the canteen does not", "Wende"),
 (56, "a door is not", "Metapher"),
 (57, "Maybe there are other ways to open one.", "Offenes Ende"),
]

def story_marked():
    rows = []
    for i, line in enumerate(STORY, 1):
        t = html.escape(line)
        for ln, phrase, lab in MARKS:
            if ln == i:
                ph = html.escape(phrase)
                assert ph in t, (i, phrase)
                t = t.replace(ph, f'<mark class="m">{ph}<sup>{lab}</sup></mark>', 1)
        n = str(i) if i % 5 == 0 or i == 1 else ""
        rows.append(f'<div class="ln"><span class="no">{n}</span><span class="tx">{t}</span></div>')
    return "\n".join(rows)

# --- Markierungen in der Lösung ---
TERMS = ["first-person narrator", "first-person narration", "interior monologue", "narrative perspective", "limited perspective",
         "present tense", "flashbacks", "flashback", "simile", "anaphora", "antithesis", "personified", "enumeration",
         "central symbol", "symbol", "open ending", "metaphor", "atmosphere", "setting", "contrast"]
LINKERS = ["First of all", "Furthermore", "In addition", "Finally", "Consequently", "Thus", "All in all", "In this way",
           "Shortly afterwards", "however", "whereas", "therefore", "while"]
EFFECT = ["conveys", "convey", "reveals", "emphasize", "underlines", "expresses", "suggests", "contrasts", "slows the scene down",
          "makes the reader experience", "the reader understands", "the reader realizes", "the reader can feel",
          "allows the reader to empathize", "makes clear", "reflects", "linking"]

def wrap_words(txt):
    def sub(words, cls, s):
        pat = r"\b(" + "|".join(re.escape(w) for w in sorted(words, key=len, reverse=True)) + r")\b"
        return re.sub(pat, lambda m: f"\x01{cls}\x02{m.group(1)}\x03", s)
    txt = sub(TERMS, "t", txt)
    txt = sub(LINKERS, "l", txt)
    txt = sub(EFFECT, "e", txt)
    return re.sub(r"\x01(\w)\x02(.*?)\x03", r'<span class="\1">\2</span>', txt)

QUOTE = re.compile(r'("[^"]*"(?:\s*\((?:l|ll)\.[^)]*\))?|\((?:l|ll)\. [^)]*\))')

def mark_solution(s):
    out = []
    for part in re.split(r"(<[^>]+>)", s):
        if part.startswith("<"):
            out.append(part); continue
        pieces = QUOTE.split(part)
        for k, pc in enumerate(pieces):
            out.append(f'<span class="q">{pc}</span>' if k % 2 else wrap_words(pc))
    return "".join(out)

EXTRA = """
mark.m{background:#FFF0B8;border-radius:3px;padding:0 1px}
mark.m sup{font-family:Nunito;font-size:7.5px;font-weight:900;color:#C24E14;margin-left:2px;white-space:nowrap}
.story .tx{white-space:normal}
.q{background:#FFF0B8;border-radius:3px}
.t{color:#1F72B8;font-weight:900}
.l{color:#3A8F24;font-weight:900;text-decoration:underline}
.e{color:#C24E14;font-weight:900}
.leg{display:flex;flex-wrap:wrap;gap:2mm;font-size:10.5px;font-weight:800;margin:1mm 0 3mm}
.leg span{padding:.4mm 2mm;border-radius:5px;background:#F7F7F7}
.side{font-size:10.3px;background:#F2F9FF;border-left:3px solid #3BA4F5;border-radius:0 6px 6px 0;padding:1.4mm 2.4mm;margin:0 0 3mm;font-weight:700;line-height:1.45}
"""

LEG = """<div class="leg"><span><mark class="m" style="padding:0 3px">gelb</mark> = Zitat + Zeile</span><span class="t">blau = Fachbegriff</span>
<span class="e">orange = Wirkung</span><span class="l">grün = linking word</span>
<span>""" + tag("P", "p") + tag("E", "p") + tag("E", "p") + tag("L", "p") + """ = PEEL</span></div>"""

SIDE_SUM = """<div class="side"><b>Warum so?</b> ① Umbrella sentence mit Titel, Textsorte, Jahr, Thema · ② geordnet nach <b>Vergangenheit → Gegenwart</b> (Schwerpunkte statt Zeile für Zeile) · ③ present tense, Vorzeitiges im past/present perfect · ④ <b>keine</b> Zitate, Zeilen, Meinung · ⑤ Schlusssatz = Hauptaussage · ⑥ beantwortet <b>genau</b> „present situation and past“.</div>"""

SIDE_ANA = """<div class="side"><b>Aufbau:</b> Intro (1 Absatz) → <b>4 Absätze</b> je ein Aspekt: ① Erzählperspektive ② Flashbacks ③ Symbol ④ Atmosphäre + Ende → Conclusion. Erzähltechnik (①②) <b>und</b> Sprache (②③④) sind drin, weil die Aufgabe beides verlangt.</div>"""

page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Musterklausur markiert</title><style>{CSS}{EXTRA}</style></head><body>
<div class="head"><span><b>Musterklausur MARKIERT</b> · The Key</span><span>Alles, was in der Lösung benutzt wird, ist hier markiert</span></div>
<h1>Die Aufgaben</h1>
<div class="tasks">
 <div class="task"><span class="n">1.</span><span><b>Sum up</b> what you learn about Samir's present situation and his past. <i>(approx. 150–200 words)</i></span></div>
 <div class="task"><span class="n">2.</span><span><b>Analyse</b> how the author conveys Samir's state of mind. Focus on <b>narrative technique</b> and the use of <b>language</b>.</span></div>
</div>
<div class="side"><b>Aufgabe lesen:</b> „Sum up“ → Summary · „what you learn about … present situation and past“ → <b>nur</b> diese zwei Aspekte · „Analyse how“ → <b>Wie</b>, nicht Was · „state of mind“ → Gefühle · „narrative technique <b>and</b> language“ → beides behandeln!</div>
<div class="title serif">The Key <span style="font-size:10px;color:#6B6B6B">(markiert)</span></div>
<div class="story serif">{story_marked()}</div>

<div class="pb"></div>
<div class="head"><span><b>Lösung Aufgabe 1</b> · Summary</span><span>Farben siehe Legende</span></div>
<h1>1. Summary</h1>
{SIDE_SUM}
<div class="model">{SUMMARY}</div>

<h1>2. Analysis</h1>
{LEG}
{SIDE_ANA}
<div class="model">{mark_solution(ANALYSIS)}</div>
</body></html>"""

out = os.path.join(HERE, "Musterklausur_The_Key_MARKIERT.html")
open(out, "w").write(page)
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    p = b.new_page(viewport={"width": 665, "height": 1000})
    p.goto("file://" + out); p.wait_for_timeout(400)
    p.pdf(path=out.replace(".html", ".pdf"), format="A4", print_background=True, display_header_footer=True,
          header_template="<span></span>",
          footer_template='<div style="font-size:8px;width:100%;text-align:center;color:#ADADAD">Seite <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
          margin={"top": "16mm", "bottom": "15mm", "left": "17mm", "right": "17mm"})
    b.close()
print("ok")
