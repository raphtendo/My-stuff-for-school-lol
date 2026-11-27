#!/usr/bin/env python3
"""Baut eine zoombare GTA-6-Abhak-Karte aus den Daten der GTABase-Karte.

Schritte (siehe ANLEITUNG.md):
  python3 gta6_karte.py daten                      # Orte von GTABase holen und Kategorien zählen
  python3 gta6_karte.py karte --config klamotten.json --out ausgabe/klamotten

Braucht: Netzwerkzugriff auf www.gtabase.com, curl, Pillow, und die Leaflet-CSS
(wird per `npm pack leaflet@1.9.4` geholt).
"""
import argparse, glob, json, math, os, re, subprocess, sys, datetime
from concurrent.futures import ThreadPoolExecutor

HIER = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HIER, ".cache")
SITE = "https://www.gtabase.com"
KARTE = SITE + "/de/gta-6/karte/"
TILES = SITE + "/images/gta-6/maps/tiles/yanis16/{z}/{z},{y},{x}.jpg"
UA = "Mozilla/5.0"

# Koordinaten: Leaflet CRS.Simple mit Transformation(1/32, 512, -1/32, 512).
# Pixel bei Zoom z:  px = (x/32 + 512) * 2^z,  py = (-y/32 + 512) * 2^z.  Kacheln 256 px.
# Kartengrenzen (aus map.js): x -11008..10112, y -9088..11008. Native Zoomstufen 0..6.
X_MIN, X_MAX, Y_MIN, Y_MAX = -11008, 10112, -9088, 11008

# Die Ortsdaten stehen verschlüsselt in window.GTAB_MARKERS_DATA (einfache Buchstaben-Vertauschung,
# Schlüssel steht in map.js). Falls GTABase das ändert: in map.js nach GTAB_MARKERS_DATA suchen.
KEY_FROM = "aiv7d52XAtZyWUoljkRGDz0q89eLbECscfT6FMK4NwxYIVSn3Qu1BPHOpJghrm"
KEY_TO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"


def curl(url, out):
    os.makedirs(os.path.dirname(out), exist_ok=True)
    r = subprocess.run(["curl", "-sS", "-f", "-A", UA, "-o", out, url])
    return r.returncode == 0


def daten(args):
    os.makedirs(CACHE, exist_ok=True)
    seite = os.path.join(CACHE, "karte.html")
    if not curl(KARTE, seite):
        sys.exit("GTABase nicht erreichbar (Netzwerk freigeben: www.gtabase.com).")
    html = open(seite, encoding="utf-8").read()
    bundles = sorted(set(re.findall(r"/media/com_jchoptimize/cache/js/[0-9a-f]+\.js", html)))
    bundles.append("/images/gta-6/maps/gtab-map/markers.js")  # ältere Kopie als Reserve
    beste = []
    table = str.maketrans(KEY_FROM, KEY_TO)
    for b in bundles:
        f = os.path.join(CACHE, "js", os.path.basename(b))
        if not curl(SITE + b, f):
            continue
        s = open(f, encoding="utf-8", errors="replace").read()
        for m in re.finditer(r'GTAB_MARKERS_DATA\s*=\s*("(?:[^"\\]|\\.)*")', s):
            d = json.loads(json.loads(m.group(1)).translate(table))
            if len(d) > len(beste):
                beste = d
    if not beste:
        sys.exit("Keine Ortsdaten gefunden. In map.js nach GTAB_MARKERS_DATA schauen.")
    json.dump(beste, open(os.path.join(CACHE, "orte.json"), "w"), ensure_ascii=False)
    # offizielle Zählung zum Vergleich
    offiziell = dict((k, int(v)) for v, k in re.findall(r'\((\d+)\)","url":"[^"]*feature=([a-z0-9-]+)"', html))
    zaehl = {}
    for m in beste:
        zaehl[m["category"]] = zaehl.get(m["category"], 0) + 1
    print(f"{len(beste)} Orte gespeichert in .cache/orte.json\n")
    print(f"{'Kategorie':32} {'Daten':>6} {'GTABase':>8}")
    for k in sorted(zaehl):
        print(f"{k:32} {zaehl[k]:6} {offiziell.get(k, '-'):>8}")


def px(x, y, z):
    return (x / 32 + 512) * 2 ** z, (-y / 32 + 512) * 2 ** z


def karte(args):
    cfg = json.load(open(args.config, encoding="utf-8"))
    orte = json.load(open(os.path.join(CACHE, "orte.json"), encoding="utf-8"))
    kats = cfg["kategorien"]
    punkte = [m for m in orte if m["category"] in kats]
    if not punkte:
        sys.exit("Keine Orte für diese Kategorien. Erst `daten` laufen lassen und Namen prüfen.")
    print(len(punkte), "Orte")

    # 1) Kacheln: Zoom 0-4 komplett, Zoom 5 nur rund um die Orte (Radius in Karteneinheiten)
    radius = cfg.get("detail_radius", 900)
    jobs = set()
    for z in range(0, 6):
        x0, y1 = px(X_MIN, Y_MIN, z); x1, y0 = px(X_MAX, Y_MAX, z)
        if z <= 4:
            for tx in range(math.floor(x0 / 256), math.floor(x1 / 256) + 1):
                for ty in range(math.floor(y0 / 256), math.floor(y1 / 256) + 1):
                    jobs.add((z, tx, ty))
        else:
            sup = set()
            for m in punkte:
                a, b = px(m["x"] - radius, m["y"] + radius, z); c, d = px(m["x"] + radius, m["y"] - radius, z)
                for tx in range(math.floor(a / 256), math.floor(c / 256) + 1):
                    for ty in range(math.floor(b / 256), math.floor(d / 256) + 1):
                        sup.add((tx // 4, ty // 4))
            for X, Y in sup:
                for tx in range(4 * X, 4 * X + 4):
                    for ty in range(4 * Y, 4 * Y + 4):
                        jobs.add((z, tx, ty))
    fehlt = [(z, tx, ty) for z, tx, ty in jobs if not os.path.exists(os.path.join(CACHE, "raw", str(z), f"{tx}_{ty}.jpg"))]
    print(len(jobs), "Kacheln gebraucht,", len(fehlt), "werden geladen (max. 6 gleichzeitig)")
    with ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda j: curl(TILES.format(z=j[0], x=j[1], y=j[2]), os.path.join(CACHE, "raw", str(j[0]), f"{j[1]}_{j[2]}.jpg")), fehlt))

    # 2) 4x4 Kacheln zu 1024er-Kacheln zusammensetzen (weniger Dateien fürs Artifact, max. 511)
    from PIL import Image
    out = args.out
    avail = {}
    for z in range(0, 6):
        tiles = {(tx, ty) for zz, tx, ty in jobs if zz == z}
        sup = {(tx // 4, ty // 4) for tx, ty in tiles}
        os.makedirs(os.path.join(out, "tiles", str(z)), exist_ok=True)
        for X, Y in sup:
            im = Image.new("RGB", (1024, 1024), (44, 102, 165))
            for i in range(4):
                for j in range(4):
                    f = os.path.join(CACHE, "raw", str(z), f"{4*X+i}_{4*Y+j}.jpg")
                    if os.path.exists(f):
                        try:
                            im.paste(Image.open(f).convert("RGB"), (256 * i, 256 * j))
                        except Exception:
                            pass
            im.save(os.path.join(out, "tiles", str(z), f"{X}_{Y}.jpg"), quality=70, optimize=True, progressive=True)
        avail[z] = sorted(f"{X}_{Y}" for X, Y in sup)
    print("Kacheln:", {z: len(v) for z, v in avail.items()})

    # 3) Seite bauen
    css = os.path.join(CACHE, "leaflet.css")
    if not os.path.exists(css):
        subprocess.run(["npm", "pack", "leaflet@1.9.4", "--silent", "--pack-destination", CACHE], check=True)
        subprocess.run(["tar", "xzf", os.path.join(CACHE, "leaflet-1.9.4.tgz"), "-C", CACHE], check=True)
        t = open(os.path.join(CACHE, "package", "dist", "leaflet.css")).read()
        open(css, "w").write(re.sub(r"url\(images/[^)]*\)", "none", t))
    daten_js = [{"id": m["id"], "n": m["name"], "c": m["category"], "x": round(m["x"], 1), "y": round(m["y"], 1),
                 "d": re.sub(r"\s+", " ", (m.get("description") or "")).strip()[:260]} for m in punkte]
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    t = open(os.path.join(HIER, "vorlage.html"), encoding="utf-8").read()
    t = (t.replace("__LEAFLET_CSS__", open(css).read()).replace("__SHOPS__", j(daten_js)).replace("__AVAIL__", j(avail))
          .replace("__CATS__", j(kats)).replace("__DEFAULT_OFF__", j(cfg.get("standard_aus", [])))
          .replace("__TITLE__", cfg["titel"]).replace("__KEY__", cfg["speicher_name"])
          .replace("__DATE__", datetime.date.today().strftime("%d.%m.%Y")))
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(t)
    print("Fertig:", os.path.join(out, "index.html"))


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    sp = p.add_subparsers(dest="cmd", required=True)
    sp.add_parser("daten")
    k = sp.add_parser("karte"); k.add_argument("--config", required=True); k.add_argument("--out", required=True)
    a = p.parse_args()
    {"daten": daten, "karte": karte}[a.cmd](a)
