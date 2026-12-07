# Baut das Lernvideo: Folien (HTML -> PNG), Stimme (edge-tts), Schnitt (ffmpeg)
# Aufruf: python3 baue_video.py <arbeitsordner> <ausgabe.mp4>
import sys, os, json, asyncio, subprocess, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import SLIDES

WORK, OUT = sys.argv[1], sys.argv[2]
os.makedirs(WORK, exist_ok=True)
VOICE, RATE, PAUSE, T = "de-DE-ConradNeural", "+18%", 0.25, 0.25

COL = {"z": ("#FFD3BF", "#FF7A3D", "#C24E14"),
       "b": ("#CDEBFF", "#3BA4F5", "#1F72B8"),
       "g": ("#D7F5C0", "#58C93B", "#3A8F24")}

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1920px;background:#FFFFFF;font-family:Nunito;color:#3C3C3C;overflow:hidden}
.prog{position:absolute;top:60px;left:50px;right:50px;display:flex;gap:8px}
.prog i{flex:1;height:10px;border-radius:5px;background:#E5E5E5}
.prog i.on{background:var(--m)}
.wrap{position:absolute;top:150px;left:70px;right:150px;bottom:420px;display:flex;flex-direction:column;gap:26px}
.tag{align-self:flex-start;font-weight:900;font-size:30px;letter-spacing:2px;color:var(--d);background:var(--h);padding:10px 22px;border-radius:14px}
h1{font-family:Fredoka;font-weight:600;font-size:92px;line-height:1.05;color:#3C3C3C}
h1 span{color:var(--d)}
.body{display:flex;flex-direction:column;gap:22px;margin-top:10px}
.row{font-size:40px;font-weight:700;line-height:1.35;background:#F7F7F7;border:3px solid #E5E5E5;border-bottom-width:8px;border-radius:20px;padding:20px 26px}
.row b,.pt b,.say b,.q b,p b,.merke b{font-weight:900;color:var(--d)}
.pt{display:flex;gap:22px;align-items:center;font-size:38px;font-weight:700;line-height:1.3;background:#F7F7F7;border:3px solid #E5E5E5;border-bottom-width:8px;border-radius:20px;padding:16px 22px}
.pt .n{flex:0 0 76px;height:76px;border-radius:38px;background:var(--m);border-bottom:6px solid var(--d);color:#FFFFFF;font-family:Fredoka;font-weight:700;font-size:44px;display:flex;align-items:center;justify-content:center}
.merke{font-size:40px;font-weight:800;line-height:1.35;background:#FFF0B8;border-bottom:8px solid #FFC830;border-radius:20px;padding:22px 26px}
.merke b{color:#3C3C3C}
.quote{font-family:Fredoka;font-weight:600;font-size:70px;line-height:1.15;color:var(--d);background:var(--h);border-radius:24px;padding:30px 34px}
.say{font-size:40px;font-weight:700;line-height:1.4;background:var(--h);border-radius:20px;padding:24px 28px;border-bottom:8px solid var(--m)}
.q{font-size:38px;font-weight:700;line-height:1.35;background:#F7F7F7;border:3px solid #E5E5E5;border-bottom-width:8px;border-radius:20px;padding:20px 26px}
.big{font-family:Fredoka;font-weight:700;font-size:84px;color:var(--d)}
.chips{display:flex;flex-wrap:wrap;gap:18px}
.chip{font-size:40px;font-weight:900;background:var(--m);color:#FFFFFF;border-bottom:7px solid var(--d);border-radius:18px;padding:14px 26px}
.duo{display:flex;gap:24px;align-items:stretch}
.duo>*{flex:1}
.card{background:#F7F7F7;border:3px solid #E5E5E5;border-bottom-width:8px;border-radius:24px;padding:20px 22px}
.card.c{display:flex;justify-content:center}
.card h3{font-family:Fredoka;font-weight:600;font-size:52px;color:var(--d);margin:6px 0}
.card p{font-size:32px;font-weight:700;line-height:1.4}
.col{display:flex;flex-direction:column;gap:18px;justify-content:center}
.col .row{font-size:36px}
.ill{width:100%;height:auto;max-height:520px}
.svgt{font-family:Nunito;font-weight:900;font-size:22px;fill:#3C3C3C}
table{border-collapse:separate;border-spacing:0 12px;font-size:34px;font-weight:700;width:100%}
th{font-family:Fredoka;font-weight:600;font-size:44px;text-align:left;padding:0 14px;color:var(--d)}
td{background:#F7F7F7;padding:18px 14px;line-height:1.3}
td:first-child{font-weight:900;border-radius:16px 0 0 16px;color:var(--d)}
td:last-child{border-radius:0 16px 16px 0}
.cap{position:absolute;left:70px;right:150px;bottom:440px;display:none}
.cap div{display:inline;font-size:38px;font-weight:900;line-height:1.5;color:#FFFFFF;background:#3C3C3C;padding:6px 14px;border-radius:12px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.foot{position:absolute;bottom:330px;left:70px;font-family:Fredoka;font-weight:600;font-size:34px;color:#ADADAD}
"""

def page(si, k):
    s = SLIDES[si]
    h, m, d = COL[s["color"]]
    prog = "".join(f'<i class="{"on" if j <= si else ""}"></i>' for j in range(len(SLIDES)))
    body = "".join(it[0] for it in s["items"][:k])
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body style="--h:{h};--m:{m};--d:{d}"><div class="prog">{prog}</div>
<div class="wrap"><div class="tag">{s['tag']}</div><h1>{s['title']}</h1><div class="body" id="b"></div></div>
<div class="foot">Raphi lernt · Kunst {si+1}/{len(SLIDES)}</div><script>document.getElementById("b").innerHTML={json.dumps(body)}</script></body></html>"""

# 1) Schritte sammeln
steps = []
for si, s in enumerate(SLIDES):
    steps.append((si, 0, s["intro"]))
    for k, it in enumerate(s["items"], 1):
        steps.append((si, k, it[1]))

# 2) Stimme
import certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
async def tts_all():
    for i, (_, _, say) in enumerate(steps):
        p = f"{WORK}/a{i:03d}.mp3"
        if os.path.exists(p) and os.path.getsize(p) > 0: continue
        for _ in range(4):
            try:
                await edge_tts.Communicate(say, VOICE, rate=RATE).save(p); break
            except Exception as e:
                print("retry", i, e); await asyncio.sleep(2)
asyncio.run(tts_all())

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode())
durs = [dur(f"{WORK}/a{i:03d}.mp3") + PAUSE for i in range(len(steps))]

# 3) Folien rendern
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    for i, (si, k, _) in enumerate(steps):
        pg.set_content(page(si, k)); pg.wait_for_timeout(120)
        pg.screenshot(path=f"{WORK}/s{i:03d}.png")
    b.close()

# 4) Audio zusammensetzen (jeder Schritt exakt auf seine Länge gepolstert)
with open(f"{WORK}/alist.txt", "w") as f:
    for i, d in enumerate(durs):
        w = f"{WORK}/w{i:03d}.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{WORK}/a{i:03d}.mp3", "-af", f"apad,atrim=0:{d:.3f}", "-ar", "44100", "-ac", "1", w], check=True)
        f.write(f"file '{w}'\n")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{WORK}/alist.txt", f"{WORK}/voice.wav"], check=True)

# 5) Video mit Überblendungen
args = ["ffmpeg", "-y", "-v", "error"]
for i, d in enumerate(durs):
    args += ["-loop", "1", "-framerate", "30", "-t", f"{d + T:.3f}", "-i", f"{WORK}/s{i:03d}.png"]
args += ["-i", f"{WORK}/voice.wav"]
fl, last, S = [], "0:v", 0.0
for i in range(1, len(durs)):
    S += durs[i - 1]
    lab = f"v{i}"
    fl.append(f"[{last}][{i}:v]xfade=transition=fade:duration={T}:offset={S:.3f}[{lab}]")
    last = lab
fl.append(f"[{last}]format=yuv420p[vout]")
with open(f"{WORK}/filter.txt", "w") as f: f.write(";\n".join(fl))
args += ["-filter_complex_script", f"{WORK}/filter.txt", "-map", "[vout]", "-map", f"{len(durs)}:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", OUT]
subprocess.run(args, check=True)
print("fertig", OUT, round(sum(durs), 1), "s,", len(steps), "Schritte")
