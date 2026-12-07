# Ein Handy-Bild mit dem Wichtigsten (Quiz + Kurzfassung zusammen)
import sys, os
sys.argv = [sys.argv[0], "/tmp/x", "/tmp/x.mp4"]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "baue_video.py")).read()
CSS = src.split('CSS = """')[1].split('"""')[0]
CSS += """
.wrap{top:130px;bottom:120px;right:70px;gap:22px}
h1{font-size:96px}
.sec{font-family:Fredoka;font-weight:600;font-size:46px;color:#1F72B8;margin-top:8px}
.q{font-size:44px;padding:24px 28px}
.q b{color:#1F72B8}
.merke{font-size:44px;padding:24px 28px}
.big{font-size:74px;margin-top:10px}
.foot{bottom:60px}
"""
html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body style="--h:#FFD3BF;--m:#FF7A3D;--d:#C24E14">
<div class="wrap"><div class="tag">KUNST-KLAUSUR · ARCHITEKTUR</div><h1>Das Wichtigste 💪</h1>
<div class="body">
<div class="sec">Kannst du's?</div>
<div class="q">Die 5 Punkte? → <b>Pilotis, Dachgarten, freier Grundriss, Langfenster, freie Fassade</b></div>
<div class="q">Wie groß ist der Modulor-Mensch? → <b>1,83&nbsp;m</b></div>
<div class="q">Was trägt beim Skelettbau? → <b>Stützen + Träger</b></div>
<div class="q">BIG-Motto? → <b>„Yes is More“</b></div>
<div class="sec" style="color:#C24E14">Merke</div>
<div class="merke">Wand trägt = <b>Massiv</b> · Gerüst trägt = <b>Skelett</b></div>
<div class="merke"><b>P</b>ia <b>D</b>reht <b>G</b>erne <b>L</b>ange <b>F</b>ilme · <b>1,83&nbsp;m</b> · <b>Yes is More</b></div>
<div class="big">Immer: Wirkung + weil ✅</div>
</div></div><div class="foot">Raphi lernt · Kunst · Viel Erfolg!</div></body></html>"""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    p = b.new_page(viewport={"width": 1080, "height": 1920})
    p.set_content(html); p.wait_for_timeout(200)
    print(p.evaluate("document.querySelector('.body').getBoundingClientRect().bottom"))
    p.screenshot(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Das_Wichtigste_Architektur.png"))
    b.close()
