#!/usr/bin/env python3
"""Straßen-Routen zwischen allen Orten einer Config berechnen.

Liest das Straßennetz aus den Kartenkacheln (Zoom 4): weiße Pixel = Straßen, gelbliche = Autobahnen.
Fahrtrichtung und Straßenseite werden ignoriert (schnellster Weg, nicht Navi). Autobahnen zählen als schneller.
Ergebnis: <out>/strassen.json mit Distanz-Matrix und vereinfachten Wegen für jedes Paar.

  python3 strassen.py --config klamotten.json --out ausgabe/web
Braucht: numpy, scipy, Pillow und die Kacheln in .cache/raw/4 (kommen von `gta6_karte.py karte`).
"""
import argparse, json, math, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra

HIER = os.path.dirname(os.path.abspath(__file__))
RAW4 = os.path.join(HIER, ".cache", "raw", "4")
T0X, T1X, T0Y, T1Y = 10, 51, 10, 49          # Zoom-4-Kacheln, die die Karte abdecken
AUTOBAHN_FAKTOR = 0.6                        # Autobahn-Pixel kosten weniger (schneller)
SNAP_PX = 60                                 # max. Abstand Laden -> Straße (in Raster-Pixeln, 1 px = 4 Einheiten)


def lade_maske():
    W, H = (T1X - T0X + 1) * 256, (T1Y - T0Y + 1) * 256
    road = np.zeros((H, W), bool); hw = np.zeros((H, W), bool)
    for tx in range(T0X, T1X + 1):
        for ty in range(T0Y, T1Y + 1):
            f = os.path.join(RAW4, f"{tx}_{ty}.jpg")
            if not os.path.exists(f):
                continue
            a = np.asarray(Image.open(f).convert("RGB")).astype(np.int16)
            r, g, b = a[..., 0], a[..., 1], a[..., 2]
            mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
            weiss = (mn >= 226) & (mx - mn <= 14)
            gelb = (r >= 228) & (g >= 228) & (b >= 160) & (b < 226) & (np.abs(r - g) <= 16)
            y0, x0 = (ty - T0Y) * 256, (tx - T0X) * 256
            road[y0:y0 + 256, x0:x0 + 256] = weiss | gelb
            hw[y0:y0 + 256, x0:x0 + 256] = gelb
    # kleine Lücken (Schrift, Symbole, Bahnlinien über der Straße) schließen
    road = ndimage.binary_closing(road, structure=np.ones((5, 5)))
    # auf halbe Auflösung (1 px = 4 Karteneinheiten); "irgendein Straßenpixel im 2x2-Block" hält Straßen verbunden
    H2, W2 = H // 2, W // 2
    road = road[:H2 * 2, :W2 * 2].reshape(H2, 2, W2, 2).any(axis=(1, 3))
    hw = hw[:H2 * 2, :W2 * 2].reshape(H2, 2, W2, 2).sum(axis=(1, 3)) >= 2
    # kleine Fetzen (Schrift, Symbole) entfernen
    lab, n = ndimage.label(road, structure=np.ones((3, 3)))
    groesse = np.bincount(lab.ravel())
    gross = groesse >= 1500; gross[0] = False
    road = gross[lab]
    return road, hw & road


def welt_zu_px(x, y):
    # Zoom 3: px = (x/32+512)*8 ; Raster beginnt bei Zoom-4-Kachel T0X -> Zoom-3-Pixel T0X*128
    return (x / 32 + 512) * 8 - T0X * 128, (-y / 32 + 512) * 8 - T0Y * 128


def px_zu_welt(c, r):
    return ((c + 0.5 + T0X * 128) / 8 - 512) * 32, -(((r + 0.5 + T0Y * 128) / 8) - 512) * 32


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    a, b = np.array(pts[0], float), np.array(pts[-1], float)
    P = np.array(pts, float); d = b - a; L = np.hypot(*d) or 1e-9
    dist = np.abs(d[0] * (a[1] - P[:, 1]) - d[1] * (a[0] - P[:, 0])) / L
    i = int(dist.argmax())
    if dist[i] > eps:
        return rdp(pts[:i + 1], eps)[:-1] + rdp(pts[i:], eps)
    return [pts[0], pts[-1]]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--config", required=True); ap.add_argument("--out", required=True)
    a = ap.parse_args()
    cfg = json.load(open(a.config, encoding="utf-8"))
    orte = json.load(open(os.path.join(HIER, ".cache", "orte.json"), encoding="utf-8"))
    pts = [m for m in orte if m["category"] in cfg["kategorien"]]
    print(len(pts), "Orte")

    road, hw = lade_maske()
    H, W = road.shape
    print("Raster", W, "x", H, "Straßenpixel", int(road.sum()))
    idx = -np.ones(road.shape, np.int64); rr, cc = np.nonzero(road); N = len(rr); idx[rr, cc] = np.arange(N)
    rows, cols, wts = [], [], []
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        r2, c2 = rr + dr, cc + dc
        ok = (r2 >= 0) & (r2 < H) & (c2 >= 0) & (c2 < W)
        r1, c1, r2, c2 = rr[ok], cc[ok], r2[ok], c2[ok]
        ok2 = road[r2, c2]
        r1, c1, r2, c2 = r1[ok2], c1[ok2], r2[ok2], c2[ok2]
        base = math.hypot(dr, dc)
        f = np.where(hw[r1, c1] & hw[r2, c2], AUTOBAHN_FAKTOR, 1.0)
        rows.append(idx[r1, c1]); cols.append(idx[r2, c2]); wts.append(base * f)
    G = coo_matrix((np.concatenate(wts), (np.concatenate(rows), np.concatenate(cols))), shape=(N, N)).tocsr()

    # Orte auf nächste Straße setzen
    _, (nr, nc) = ndimage.distance_transform_edt(~road, return_indices=True)
    knoten = []
    for m in pts:
        c, r = welt_zu_px(m["x"], m["y"]); r, c = int(round(r)), int(round(c))
        if 0 <= r < H and 0 <= c < W and math.hypot(nr[r, c] - r, nc[r, c] - c) <= SNAP_PX:
            knoten.append(int(idx[nr[r, c], nc[r, c]]))
        else:
            knoten.append(-1)
    print("auf Straße gesetzt:", sum(k >= 0 for k in knoten), "von", len(pts))

    n = len(pts); D = [[None] * n for _ in range(n)]; wege = {}
    gueltig = [i for i in range(n) if knoten[i] >= 0]
    for s in range(0, len(gueltig), 6):
        batch = gueltig[s:s + 6]
        dist, pred = dijkstra(G, directed=False, indices=[knoten[i] for i in batch], return_predecessors=True)
        for bi, i in enumerate(batch):
            for j in gueltig:
                if j <= i and j in batch:
                    continue
                if j < i:
                    continue
                d = dist[bi, knoten[j]]
                if not np.isfinite(d):
                    continue
                D[i][j] = D[j][i] = round(float(d) * 4)        # in Karteneinheiten
                weg = []; k = knoten[j]
                while k != knoten[i] and k >= 0:
                    weg.append((int(cc[k]), int(rr[k]))); k = pred[bi, k]
                weg.append((int(cc[knoten[i]]), int(rr[knoten[i]]))); weg.reverse()
                weg = rdp(weg, 1.2)
                wege[f"{i}-{j}"] = [[round(v) for v in px_zu_welt(c, r)] for c, r in weg]
        print(f"  {min(s + 6, len(gueltig))}/{len(gueltig)} Orte fertig", flush=True)
    out = {"ids": [m["id"] for m in pts], "dist": D, "wege": wege}
    os.makedirs(a.out, exist_ok=True)
    json.dump(out, open(os.path.join(a.out, "strassen.json"), "w"), separators=(",", ":"))
    print("gespeichert:", os.path.join(a.out, "strassen.json"), os.path.getsize(os.path.join(a.out, "strassen.json")) // 1024, "KB")


if __name__ == "__main__":
    main()
