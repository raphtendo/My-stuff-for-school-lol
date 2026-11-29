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
          .replace("__EXTRA__", j([{"n": m["name"], "c": m["category"], "x": round(m["x"]), "y": round(m["y"])} for m in orte if m["category"] in cfg.get("extra_orte", [])])).replace("__CLAUDE_URL__", cfg.get("claude_url", "")).replace("__HAIR__", j(json.load(open(os.path.join(HIER, cfg["frisuren"]), encoding="utf-8")) if cfg.get("frisuren") else [])).replace("__ITEMS__", j(json.load(open(os.path.join(HIER, cfg["outfit_items"]), encoding="utf-8")) if cfg.get("outfit_items") else [])).replace("__CATS__", j(kats)).replace("__PREISE__", j({k: v for k, v in cfg.get("preise", {}).items() if not k.startswith("_")})).replace("__DEFAULT_OFF__", j(cfg.get("standard_aus", [])))
          .replace("__TITLE__", cfg["titel"]).replace("__KEY__", cfg["speicher_name"])
          .replace("__DATE__", datetime.date.today().strftime("%d.%m.%Y")))
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(t)
    print("Fertig:", os.path.join(out, "index.html"))


def web(args):
    """Eigenständige Webseite (z. B. für Netlify): Original-Kacheln 256 px ohne Neukomprimierung,
    Zoom 0-5 komplett, Zoom 6 rund um die Orte, scharf auf Handys (Retina wie bei GTABase)."""
    import shutil
    cfg = json.load(open(args.config, encoding="utf-8"))
    orte = json.load(open(os.path.join(CACHE, "orte.json"), encoding="utf-8"))
    punkte = [m for m in orte if m["category"] in cfg["kategorien"]]
    radius6 = cfg.get("detail_radius_web", 700)
    jobs = set()
    for z in range(0, 7):
        x0, y1 = px(X_MIN, Y_MIN, z); x1, y0 = px(X_MAX, Y_MAX, z)
        if z <= 5:
            for tx in range(math.floor(x0 / 256), math.floor(x1 / 256) + 1):
                for ty in range(math.floor(y0 / 256), math.floor(y1 / 256) + 1):
                    jobs.add((z, tx, ty))
        else:
            for m in punkte:
                a, b = px(m["x"] - radius6, m["y"] + radius6, z); c, d = px(m["x"] + radius6, m["y"] - radius6, z)
                for tx in range(math.floor(a / 256), math.floor(c / 256) + 1):
                    for ty in range(math.floor(b / 256), math.floor(d / 256) + 1):
                        jobs.add((z, tx, ty))
    raw = lambda z, x, y: os.path.join(CACHE, "raw", str(z), f"{x}_{y}.jpg")
    fehlt = [j for j in jobs if not os.path.exists(raw(*j))]
    print(len(jobs), "Kacheln gebraucht,", len(fehlt), "werden geladen")
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(lambda j: curl(TILES.format(z=j[0], x=j[1], y=j[2]), raw(*j)), fehlt))
    out = args.out
    if os.path.exists(os.path.join(out, "t")):
        shutil.rmtree(os.path.join(out, "t"))
    avail = {}
    for z, x, y in sorted(jobs):
        if os.path.exists(raw(z, x, y)):
            d = os.path.join(out, "t", str(z)); os.makedirs(d, exist_ok=True)
            shutil.copyfile(raw(z, x, y), os.path.join(d, f"{x}_{y}.jpg"))
            avail.setdefault(z, []).append(f"{x}_{y}")
    print("Kacheln:", {z: len(v) for z, v in avail.items()})
    p = os.path.join(out, "index.html")
    t = open(os.path.join(args.von, "index.html"), encoding="utf-8").read()
    shutil.copyfile(os.path.join(CACHE, "package", "dist", "leaflet.js"), os.path.join(out, "leaflet.js"))
    t = t.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>', '<script src="leaflet.js"></script>')
    t = t.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "")
    seo = cfg.get("seo")
    if seo:
        url = seo["url"]
        kopf = (f'<title>{seo["titel"]}</title>\n<meta name="description" content="{seo["beschreibung"]}">\n'
                f'<meta name="robots" content="index,follow">\n<link rel="canonical" href="{url}">\n'
                f'<meta property="og:type" content="website">\n<meta property="og:title" content="{seo["titel"]}">\n'
                f'<meta property="og:description" content="{seo["beschreibung"]}">\n<meta property="og:url" content="{url}">\n'
                f'<meta property="og:image" content="{url}vorschau.jpg">\n<meta name="twitter:card" content="summary_large_image">\n')
        t = re.sub(r"<title>.*?</title>", lambda m: kopf, t, count=1)
        open(os.path.join(out, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nSitemap: {url}sitemap.xml\n")
        open(os.path.join(out, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            f'<url><loc>{url}</loc><lastmod>{datetime.date.today().isoformat()}</lastmod></url></urlset>\n')
    t = ('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
         '<style>body{margin:0}[hidden]{display:none!important}</style></head><body>' + t + '</body></html>')
    t = re.sub(r"const AVAIL=\{.*?\};", lambda m: "const AVAIL=" + json.dumps(avail, separators=(",", ":")) + ";", t, count=1, flags=re.S)
    alt = t[t.index("new Tiles(\"\",{tileSize:1024"):t.index("const layer=")]
    neu = ('const RET=(window.devicePixelRatio||1)>=1.5;\n'
           'new Tiles("",{tileSize:RET?128:256,zoomOffset:RET?1:0,minNativeZoom:RET?-1:0,maxNativeZoom:RET?5:6,minZoom:0,maxZoom:8,errorTileUrl:BLANK,\n'
           '  attribution:\'<a href="https://gtadb.org" target="_blank" rel="noopener">gtadb.org</a> (CC BY 4.0) · GTABase\'}).addTo(m);\n}\naddTiles(map);\n')
    t = t.replace(alt, neu)
    t = t.replace('"tiles/"+z+"/"+c.x+"_"+c.y+".jpg"', '"t/"+z+"/"+c.x+"_"+c.y+".jpg"')
    t = t.replace("maxZoom:7,zoomSnap", "maxZoom:8,zoomSnap")
    # Kachel-Klasse: URL-Zoom beachtet zoomOffset; fehlt eine Kachel, wird die nächstgröbere hochskaliert
    tiles_js = r"""const Tiles=L.TileLayer.extend({
  createTile(c,done){
    const z=this._getZoomForUrl(),s=this.getTileSize().x;
    let pz=z,px=c.x,py=c.y,k=0;
    while(pz>0&&!(have[pz]&&have[pz].has(px+"_"+py))){pz--;px>>=1;py>>=1;k++}
    const d=document.createElement("div");d.style.overflow="hidden";
    if(!(have[pz]&&have[pz].has(px+"_"+py))){setTimeout(()=>done(null,d),0);return d}
    const n=1<<k,im=document.createElement("img");im.alt="";im.decoding="async";
    im.style.cssText="position:absolute;max-width:none;width:"+(s*n)+"px;height:"+(s*n)+"px;left:"+(-(c.x-(px<<k))*s)+"px;top:"+(-(c.y-(py<<k))*s)+"px";
    im.onload=()=>done(null,d);im.onerror=()=>done(null,d);
    im.src="t/"+pz+"/"+px+"_"+py+".jpg";d.appendChild(im);return d;
  }
});"""
    i = t.index("const Tiles=L.TileLayer.extend(")
    j = t.index("\n", i)
    t = t[:i] + tiles_js + t[j:]
    extra = cfg.get("extra_ordner")
    if extra:
        for f in glob.glob(os.path.join(HIER, extra, "*")):
            shutil.copy(f, out)
    open(p, "w", encoding="utf-8").write(t)
    print("Fertig:", p)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    sp = p.add_subparsers(dest="cmd", required=True)
    sp.add_parser("daten")
    k = sp.add_parser("karte"); k.add_argument("--config", required=True); k.add_argument("--out", required=True)
    w = sp.add_parser("web"); w.add_argument("--config", required=True); w.add_argument("--von", required=True, help="Ordner aus `karte`"); w.add_argument("--out", required=True)
    a = p.parse_args()
    {"daten": daten, "karte": karte, "web": web}[a.cmd](a)
