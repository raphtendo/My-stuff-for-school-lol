# Ein Handy-Bild mit dem Wichtigsten (Quiz + Kurzfassung zusammen)
import sys, os
sys.argv = [sys.argv[0], "/tmp/x", "/tmp/x.mp4"]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "kunst-architektur", "video", "baue_video.py")).read()
CSS = src.split('CSS = """')[1].split('"""')[0]
CSS += """
.wrap{top:130px;bottom:120px;right:70px;gap:22px}
h1{font-size:88px}
.sec{font-family:Fredoka;font-weight:600;font-size:46px;color:#1F72B8;margin-top:8px}
.q{font-size:38px;padding:18px 24px}
.q b{color:#1F72B8}.gg b{color:#3A8F24}.gg{background:#F1FBEA;border-color:#D7F5C0}.zz b{color:#C24E14}.zz{background:#FFF4EE;border-color:#FFD3BF}.sec{color:#1F72B8}
.merke{font-size:42px;padding:20px 26px}
.big{font-size:60px;margin-top:6px}
.foot{bottom:60px}
"""
html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body style="--h:#CDEBFF;--m:#3BA4F5;--d:#1F72B8">
<div class="wrap"><div class="tag">ENGLISH EXAM</div><h1>Das Wichtigste 💪</h1>
<div class="body">
<div class="sec" style="color:#C24E14">Summary</div>
<div class="q zz"><b>Umbrella sentence</b> (Autor, Titel, Jahr, Thema) · <b>eigene Worte</b> · ❌ keine Zitate, keine Meinung</div>
<div class="sec">Analysis</div>
<div class="q"><b>Intro</b> (1 Absatz) → <b>Main</b> (3 Absätze, je <b>PEEL</b>) → <b>Conclusion</b> (kurz, zurück zur Aufgabe)</div>
<div class="q"><b>P</b>oint · <b>E</b>vidence "…" (l. 5) · <b>E</b>xplain Wirkung · <b>L</b>ink zur Aufgabe</div>
<div class="q"><b>first-person</b> → nah, subjektiv · <b>flashback</b> → erklärt Gefühle · <b>interior monologue</b> → Blick ins Innere</div>
<div class="sec" style="color:#3A8F24">Für beides</div><div class="q gg"><b>Present tense</b> · <b>formell</b> · keine Kurzformen · nur was die <b>Aufgabe</b> fragt</div>
<div class="merke">Leitfrage: <b>HOW does the author show us …?</b></div>
<div class="big">Stilmittel + Wirkung + Aufgabe ✅</div>
</div>
</div><div class="foot">Raphi lernt · Englisch · Viel Erfolg!</div></body></html>"""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    p = b.new_page(viewport={"width": 1080, "height": 1920})
    p.set_content(html); p.wait_for_timeout(200)
    print(p.evaluate("document.querySelector('.body').getBoundingClientRect().bottom"))
    p.screenshot(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "Das_Wichtigste_Englisch.png"))
    b.close()
