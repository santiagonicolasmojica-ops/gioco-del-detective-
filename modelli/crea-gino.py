"""Costruisce il modello 3D di Gino e lo salva in GLB.

Serve Python 3.13 con: pip install bpy numpy scipy scikit-image pillow
Uso: python crea-gino.py [cartella di uscita] [--anteprime] [--bozza]

Le misure vengono da immagini/gino.webp: X(px), Z(py) convertono i pixel del disegno.
Il davanti è verso -y. Le forme sono campi di distanza (SDF) trasformati in mesh.
"""
import sys, os, math
import numpy as np
import bpy
from mathutils import Matrix, Vector
from scipy.ndimage import gaussian_filter
from skimage.measure import marching_cubes

ARG = [a for a in sys.argv[1:] if not a.startswith('--')]
OUT = os.path.abspath(ARG[0] if ARG else os.path.dirname(os.path.abspath(__file__)))
BOZZA = '--bozza' in sys.argv
X = lambda px: (px - 342) / 100
Z = lambda py: (755 - py) / 100
A = np.array

# ---------- campi di distanza ----------
def norm(v): return np.sqrt((v * v).sum(-1))
def ell(p, c, r, R=None):
    q = p - A(c, float)
    if R is not None: q = q @ R
    r = A(r, float)
    k0 = norm(q / r); k1 = norm(q / (r * r))
    return np.where(k1 < 1e-6, -r.min(), k0 * (k0 - 1) / np.maximum(k1, 1e-6))
def cono(p, a, b, ra, rb):
    a, b = A(a, float), A(b, float); ab = b - a
    h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
    return norm(p - a - h[..., None] * ab) - (ra + (rb - ra) * h)
def catena(p, pts, r):
    d = None
    for i in range(len(pts) - 1):
        e = cono(p, pts[i], pts[i+1], r[i], r[i+1]); d = e if d is None else np.minimum(d, e)
    return d
def smin(a, b, k):
    h = np.maximum(k - abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k / 4
def smax(a, b, k): return -smin(-a, -b, k)
def poly(p, pts):
    """distanza dal poligono nel piano xz, in pixel del disegno"""
    v = A([(X(a), Z(b)) for a, b in pts]); q = p[..., [0, 2]]
    d = np.full(q.shape[:-1], 1e9); s = np.ones(q.shape[:-1])
    for i in range(len(v)):
        a, b = v[i], v[i-1]; e = b - a; w = q - a
        t = np.clip((w @ e) / (e @ e), 0, 1)
        d = np.minimum(d, ((w - t[..., None] * e) ** 2).sum(-1))
        c1 = q[..., 1] >= a[1]; c2 = q[..., 1] < b[1]; c3 = e[0] * w[..., 1] > e[1] * w[..., 0]
        s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return s * np.sqrt(d)
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def rot(ax, ay, az):
    return A(Matrix.Rotation(az, 3, 'Z') @ Matrix.Rotation(ay, 3, 'Y') @ Matrix.Rotation(ax, 3, 'X'))

# ---------- forme ----------
OR = {s: rot(-.08, s * .22, s * -.22) for s in (-1, 1)}
OC = {s: A((s * 1.93, .42, 5.93)) for s in (-1, 1)}
def orecchio(p, s, g=0):
    d = ell(p, OC[s], (.83 + g, .2 + g, 1.03 + g), OR[s])
    cavo = ell(p, OC[s] + OR[s] @ A((0, -.25, -.02)), (.68, .24, .87), OR[s])
    return smax(d, -cavo, .09) if g == 0 else d
def fodera(p, s):
    """rivestimento rosa: uno strato sottile steso sul fondo del cavo"""
    q = (p - OC[s]) @ OR[s]
    c = ell(q, (0, -.25, -.02), (.68, .24, .87))
    b = (np.sqrt((q[..., 0] / .6)**2 + ((q[..., 2] + .02) / .78)**2 + 1e-9) - 1) * .6
    return smax(smax(abs(c) - .035, b, .05), -(q[..., 1] + .25), .02)
def cranio(p):
    q = p.copy(); q[..., 0] = abs(q[..., 0])
    d = ell(p, (0, 0, 4.68), (1.5, 1.36, 1.24))
    d = smin(d, ell(q, (.72, -.12, 4.28), (.9, 1.08, .8)), .5)
    d = smin(d, ell(q, (.24, -1.2, 4.14), (.42, .42, .37)), .28)
    d = smin(d, ell(p, (0, -1.3, 4.3), (.26, .4, .24)), .25)
    # ciuffi sulle guance
    for z0, l in ((4.42, .16), (4.22, .2), (4.03, .15)):
        d = smin(d, cono(q, (1.46, -.02, z0), (1.6 + l, .02, z0 - .13), .12, .012), .1)
    d = smax(d, -ell(q, (.79, -1.42, 4.92), (.34, .2, .4)), .16)      # orbite
    d = smax(d, -cono(p, (0, -1.72, 3.98), (0, -1.66, 4.3), .015, .015), .05)
    return d
def testa(p):
    d = cranio(p)
    for s in (-1, 1):
        d = smin(d, orecchio(p, s), .16)
    return d
def corpo(p):
    q = p.copy(); q[..., 0] = abs(q[..., 0])
    d = ell(p, (0, 0, 1.75), (1.34, 1.1, 1.12))
    d = smin(d, cono(q, (.72, -.02, 1.0), (.82, -.05, .38), .46, .36), .25)
    for k in range(14):                                                # pelo alle caviglie
        a = 2 * math.pi * k / 14
        c, s = math.cos(a), math.sin(a)
        d = smin(d, cono(q, (.82 + .3 * c, -.05 + .3 * s, .44), (.82 + .4 * c, -.05 + .4 * s, .27), .09, .012), .06)
    return d
def piede(p):
    q = p.copy(); q[..., 0] = abs(q[..., 0])
    u = (q - A((.84, 0, 0))) @ rot(0, 0, .22)
    d = smin(ell(u, (0, -.18, .2), (.36, .58, .24)), ell(u, (0, .1, .22), (.3, .32, .24)), .1)
    for x, y, r in ((-.27, -.72, .165), (0, -.85, .185), (.27, -.74, .165)):
        d = smin(d, cono(u, (x * .7, -.4, .17), (x, y, r * .95), .15, r), .07)
    return smax(d, -p[..., 2] + .01, .06)

ZR = [.95, 1.15, 1.6, 2.1, 2.6, 3.0, 3.25, 3.45, 3.62, 3.8]
RR = [1.54, 1.52, 1.45, 1.36, 1.24, 1.10, .97, .8, .62, .5]
from scipy.interpolate import PchipInterpolator
_R = PchipInterpolator(ZR, RR)
def tronco(p):
    z = np.clip(p[..., 2], .95, 3.8)
    return (np.sqrt(p[..., 0]**2 + (p[..., 1] / .86)**2 + 1e-9) - _R(z)) * .84
BR = {-1: [(-.86, .02, 3.05), (-1.4, -.02, 2.62), (-1.88, -.16, 2.2)],
       1: [(.86, .02, 3.05), (1.42, -.2, 2.72), (2.0, -.62, 2.96)]}
def lungo(p, s):
    """distanza lungo l'ultimo tratto della manica, misurata dal polsino"""
    a, b = A(BR[s][1]), A(BR[s][2]); u = (b - a) / np.linalg.norm(b - a)
    return (p - b) @ u
def manica(p, s, g=0):
    d = smin(cono(p, BR[s][0], BR[s][1], .38, .37), cono(p, BR[s][1], BR[s][2], .37, .42), .12)
    e = p - A(BR[s][1]); m = np.exp(-(e * e).sum(-1) / .16)
    ax = A(BR[s][2]) - A(BR[s][0]); ax = ax / np.linalg.norm(ax)
    d = d + .022 * m * np.sin((e @ ax) * 21 + e[..., 1] * 4)
    return d - g
REV = [[(262, 398), (238, 432), (277, 441), (263, 462), (341, 497), (343, 486), (292, 405)],
       [(424, 398), (452, 432), (411, 441), (425, 462), (343, 497), (343, 486), (392, 405)]]
def scollo(p):
    return np.minimum(poly(p, [(280, 380), (404, 380), (400, 408), (343, 490), (284, 408)]),
                      poly(p, [(341, 604), (374, 660), (308, 660)]))
def giacca(p):
    x, y, z = p[..., 0], p[..., 1], p[..., 2]
    t = tronco(p)
    fr = ss(.1, -.4, y)
    th = np.arctan2(y, x)
    t = t + .022 * np.sin(th * 7 + .6) * ss(2.2, 1.1, z) * (1 - .7 * fr)              # onda dell'orlo
    m = np.exp(-((x - .2) / .5)**2 - ((z - 2.15) / .3)**2) * fr
    t = t + .012 * m * np.sin((z + .45 * abs(x - .2)) * 26)                              # tensione ai bottoni
    sopra = ss(-.035, -.015, x + .0) * fr * ss(2.75, 2.6, z)
    est = t - .05 * sopra
    guscio = smax(smax(est, -(t + .085), .03), .0 + (1.13 - z), .05)
    guscio = smax(guscio, z - 3.6, .05)
    aperto = np.where(y < 0, scollo(p), 1.)
    guscio = smax(guscio, -aperto, .05)
    d = guscio
    for s in (-1, 1):
        m = manica(p, s); L = lungo(p, s)
        m = smax(m, L - .06, .05)
        m = smax(m, -np.maximum(manica(p, s, -.09), -L - .32), .03)                    # polsino cavo
        a, b = A(BR[s][0]), A(BR[s][1]); u = (b - a) / np.linalg.norm(b - a)
        d = smin(d, m, .16)
        g = abs((p - a) @ u - .33 + .1 * (p[..., 2] - 3)); vic = abs(manica(p, s)) < .15
        d = d + np.where(vic, .024 * np.exp(-(g / .022)**2), 0)                           # giromanica
        d = d + np.where(vic, .012 * np.exp(-((L + .1) / .016)**2), 0)                   # cucitura polsino
    d = d + .012 * np.exp(-((z - 1.25) / .014)**2) * (abs(est) < .08)                    # cucitura orlo
    d = d + .014 * np.exp(-(x / .016)**2) * (y > 0) * (z < 3.4)                         # cucitura schiena
    for P in REV:
        q2 = poly(p, P)
        l = smax(smax(t - .115, -(t - .0), .03), q2, .055)
        l = l + .012 * np.exp(-((q2 + .06) / .012)**2) * (t > .06)
        d = np.minimum(d, np.where(y < 0, l, 1.))
    col = smax(smax(t - .1, -t, .04), abs(z - 3.42) - .17, .06)                          # colletto dietro
    return np.minimum(d, np.where(y > -.25, col, 1.))
def camicia(p):
    t = tronco(p); z = p[..., 2]
    d = smax(smax(t + .09, 2.3 - z, .03), z - 3.65, .03)
    for P in ([(283, 400), (304, 455), (341, 424), (330, 400)], [(401, 400), (380, 455), (343, 424), (354, 400)]):
        l = smax(smax(t - .015, -(t + .1), .03), poly(p, P), .04)
        d = np.minimum(d, np.where(p[..., 1] < 0, l, 1.))
    d = d + .012 * np.exp(-(p[..., 0] / .012)**2) * (p[..., 1] < 0) * (abs(t + .09) < .05)
    return d

# lente: asse del manico
MA, MB = A((2.68, -.98, 3.87)), A((2.24, -.94, 2.56))
asse = (MA - MB) / np.linalg.norm(MA - MB)
PRESA = MB + asse * .72
def mano_dx(p):
    """pugno chiuso attorno al manico"""
    e1 = np.cross(asse, (0, 1, 0)); e1 /= np.linalg.norm(e1); e2 = np.cross(asse, e1)
    if e2[1] > 0: e2 = -e2            # e2 = davanti
    if e1[0] < 0: e1 = -e1            # e1 = destra
    d = ell(p, PRESA + A((-.2, .2, 0)), (.27, .24, .33))
    d = smin(d, cono(p, BR[1][2], PRESA + A((-.18, .2, -.06)), .24, .23), .15)
    for k, h in enumerate((-.21, 0., .21)):
        pts = []
        for a in np.radians([110, 70, 30, -10, -50, -90, -125]):
            pts.append(PRESA + asse * h + (.245 - .01 * abs(k - 1)) * (math.cos(a) * e1 - math.sin(a) * e2))
        d = smin(d, catena(p, pts, [.11, .115, .118, .118, .115, .112, .098]), .035)
    pol = [PRESA + asse * .12 - .3 * e1, PRESA + asse * .3 - .25 * e1 + .13 * e2, PRESA + asse * .4 - .06 * e1 + .245 * e2]
    return smin(d, catena(p, pol, [.13, .12, .1]), .05)
def mano_sx(p):
    d = ell(p, (-2.1, -.24, 1.98), (.25, .2, .27), rot(0, .6, 0))
    d = smin(d, cono(p, BR[-1][2], (-2.05, -.22, 2.03), .22, .2), .12)
    for a, b, c in (((-2.22, -.26, 1.88), (-2.4, -.3, 1.74), (-2.45, -.36, 1.61)),
                    ((-2.14, -.26, 1.82), (-2.24, -.31, 1.62), (-2.25, -.38, 1.48)),
                    ((-2.03, -.25, 1.82), (-2.05, -.3, 1.63), (-2.03, -.37, 1.5))):
        d = smin(d, catena(p, (a, b, c), (.12, .115, .095)), .045)
    return smin(d, catena(p, ((-1.98, -.33, 2.0), (-1.86, -.45, 1.86), (-1.83, -.5, 1.74)), (.12, .11, .09)), .06)

def falda_z(p):
    x, y = p[..., 0] / 2.02, p[..., 1] / 1.9
    r = np.sqrt(x * x + y * y + 1e-9)
    c2 = (x * x) / (r * r)
    t = np.clip((r - .58) / .42, 0, 1.2)
    return 6.17 - t * (.2 + .24 * c2) - .1 * t * t, r
def cupola(p, g=0):
    z = p[..., 2]; t = np.clip((z - 6.0) / 1.4, 0, 1)
    rx = 1.22 - .36 * t**1.3; ry = 1.2 - .26 * t**1.3
    d = (np.sqrt((p[..., 0] / rx)**2 + ((p[..., 1] - .05) / ry)**2 + 1e-9) - 1) * np.minimum(rx, ry) * .95
    if g: return d
    d = smax(d, z - 7.38 - .06 * p[..., 1], .42)
    d = smax(d, -ell(p, (0, .05, 7.62), (.27, 1.0, .5)), .28)                         # piega in alto
    q = p.copy(); q[..., 0] = abs(q[..., 0])
    return smax(d, -ell(q, (.78, -1.16, 7.05), (.3, .34, .42)), .3)                    # pizzichi
GIU = A((0, 0, .25))                                                      # quanto il cappello è calcato
def cappello(p0):
    p = p0 + GIU
    fz, r = falda_z(p)
    f = smax(abs(p[..., 2] - fz) * .82 - .05, (r - 1) * 1.8, .05)
    f = f - .022 * np.exp(-((r - .975) / .02)**2)
    f = f + .012 * np.exp(-((r - .93) / .007)**2)
    d = smin(f, smax(cupola(p), 6.1 - p[..., 2], .05), .16)
    for s in (-1, 1): d = smax(d, -orecchio(p0, s, .035), .05)
    return d
def nastro(p):
    p = p + GIU
    z = p[..., 2] + .04 * p[..., 1]
    c = cupola(p, 1); piega = .008 * np.sin(z * 55)
    d = smax(smax(c - .055 + piega, -(c + .08), .02), abs(z - 6.44) - .2, .035)
    f = p - A((1.2, .1, 6.44))                                                           # fiocco laterale
    n = smin(ell(f, (0, -.2, 0), (.09, .23, .17)), ell(f, (0, .2, 0), (.09, .23, .17)), .03)
    return np.minimum(d, smin(n, ell(f, (.05, 0, 0), (.09, .075, .13)), .02))

CTAIL = [(-.2, .8, 1.05), (-.7, 1.3, .85), (-1.5, 1.45, .8), (-2.4, 1.1, .72), (-3.05, .55, .5), (-3.15, .05, .26), (-2.7, -.2, .14), (-2.1, -.1, .1), (-1.75, .1, .09)]

# ---------- dalla forma alla mesh ----------
def campiona(f, P, n=400000):
    return np.concatenate([f(P[i:i+n]) for i in range(0, len(P), n)])
def gradiente(f, P, e=.004):
    g = np.stack([campiona(f, P + e * A(a)) - campiona(f, P - e * A(a)) for a in np.eye(3)], -1)
    return g / np.maximum(norm(g)[:, None], 1e-9)
def griglia(f, lo, hi, h):
    lo, hi = A(lo, float), A(hi, float); n = np.ceil((hi - lo) / h).astype(int) + 1
    ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]
    V = np.empty(n, np.float32)
    YZ = np.stack(np.meshgrid(ax[1], ax[2], indexing='ij'), -1).reshape(-1, 2)
    for i, x in enumerate(ax[0]):
        V[i] = f(np.concatenate([np.full((len(YZ), 1), x), YZ], 1)).reshape(n[1], n[2])
    v, t, _, _ = marching_cubes(V, 0., spacing=(h,) * 3)
    v = v + lo
    for _ in range(2):                                   # riporta i vertici sulla superficie
        d = campiona(f, v); v = v - gradiente(f, v) * np.clip(d, -h/2, h/2)[:, None]
    return v, t

OGG = []
def oggetto(nome, v, t, mat, col=None, tri=None, uv=None, ao=True):
    me = bpy.data.meshes.new(nome)
    me.from_pydata([tuple(a) for a in v], [], [tuple(map(int, a)) for a in t]); me.update()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    if tri and len(t) > tri:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tri / len(t)
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
        bpy.ops.object.modifier_apply(modifier='d')
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat)
    o['ao'] = ao; OGG.append((o, col))
    n = len(me.vertices); P = np.empty(n * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    if uv is None:                                        # proiezione dalle tre direzioni
        nl = len(me.loops); vi = np.empty(nl, int); me.loops.foreach_get('vertex_index', vi)
        N = np.repeat(A([p.normal[:] for p in me.polygons]), [p.loop_total for p in me.polygons], 0)
        k = abs(N).argmax(1); Q = P[vi]
        U = np.where((k == 0)[:, None], Q[:, [1, 2]], np.where((k == 1)[:, None], Q[:, [0, 2]], Q[:, [0, 1]]))
        me.uv_layers.new(name='UVMap').data.foreach_set('uv', (U * .8).ravel())
    return o
def sdf(nome, f, lo, hi, h, mat, tri, col=None):
    if BOZZA: h *= 1.7; tri = tri // 3
    v, t = griglia(f, lo, hi, h)
    o = oggetto(nome, v, t, mat, col, tri)
    print(nome, len(t), '->', len(o.data.polygons), flush=True); return o
def tubo(nome, pts, r, mat, n=60, m=16, col=None):
    """tubo liscio lungo una curva, chiuso alle estremità"""
    pts = A(pts, float); s = np.linspace(0, 1, len(pts)); T = np.linspace(0, 1, n)
    C = PchipInterpolator(s, pts)(T) if len(pts) < 4 else __import__('scipy.interpolate', fromlist=['x']).CubicSpline(s, pts)(T)
    ra = r(T) if callable(r) else np.full(n, r)
    tg = np.gradient(C, axis=0); tg /= norm(tg)[:, None]
    u = np.cross(tg[0], (0, .3, 1)); u /= np.linalg.norm(u); V = []
    for i in range(n):
        u = u - tg[i] * (u @ tg[i]); u /= np.linalg.norm(u); w = np.cross(tg[i], u)
        for a in np.linspace(0, 2 * np.pi, m, endpoint=False): V.append(C[i] + ra[i] * (math.cos(a) * u + math.sin(a) * w))
    F = [(i*m+j, i*m+(j+1) % m, (i+1)*m+(j+1) % m, (i+1)*m+j) for i in range(n-1) for j in range(m)]
    V += [C[0] - tg[0] * ra[0] * .6, C[-1] + tg[-1] * ra[-1] * .6]; a, b = len(V) - 2, len(V) - 1
    F += [(a, (j+1) % m, j) for j in range(m)] + [(b, (n-1)*m+j, (n-1)*m+(j+1) % m) for j in range(m)]
    return oggetto(nome, V, F, mat, col)
def tornio(nome, prof, c, ax, mat, m=96, col=None, chiuso=False):
    """solido di rotazione: prof = [(raggio, altezza)] attorno all'asse ax"""
    ax = A(ax, float); ax /= np.linalg.norm(ax); u = np.cross(ax, (.3, .2, 1)); u /= np.linalg.norm(u); w = np.cross(ax, u)
    V = [A(c) + h * ax + max(r, 1e-4) * (math.cos(a) * u + math.sin(a) * w) for r, h in prof for a in np.linspace(0, 2*np.pi, m, endpoint=False)]
    n = len(prof); F = [(i*m+j, i*m+(j+1) % m, ((i+1) % n)*m+(j+1) % m, ((i+1) % n)*m+j) for i in range(n if chiuso else n-1) for j in range(m)]
    o = oggetto(nome, V, F, mat, col)
    import bmesh
    b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free()
    return o
def davanti(f, x, z, y0=-3.):
    """punto della superficie visto di fronte"""
    p = A([[x, y0, z]], float)
    for _ in range(200):
        d = f(p)[0]
        if d < 1e-4: break
        p[0, 1] += d * .7
    return p[0]

# ---------- materiali ----------
def lin(h):
    c = A([int(h[i:i+2], 16) for i in (0, 2, 4)]) / 255
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055)**2.4)
def normale(nome, alt, forza):
    gx = (np.roll(alt, -1, 1) - np.roll(alt, 1, 1)) * forza; gy = (np.roll(alt, -1, 0) - np.roll(alt, 1, 0)) * forza
    n = np.stack([-gx, -gy, np.ones_like(alt)], -1); n /= norm(n)[..., None]
    s = alt.shape[0]; im = bpy.data.images.new(nome, s, s); im.colorspace_settings.name = 'Non-Color'
    px = np.ones((s, s, 4), np.float32); px[..., :3] = n * .5 + .5; im.pixels.foreach_set(px.ravel()); im.pack(); return im
rng = np.random.default_rng(7)
def rumore(s, sig):
    a = gaussian_filter(rng.normal(size=(s, s)), sig, mode='wrap'); return a / a.std()
S = 512
pelo = rumore(S, (9, 1.1)) + .6 * rumore(S, (5, .8)) + .5 * rumore(S, 14)
feltro = rumore(S, 1.3) + .8 * rumore(S, 3) + .6 * rumore(S, 10)
i, j = np.mgrid[0:S, 0:S]; tw = 2 * np.pi * 32 / S
lana = 1.1 * np.sin((i + j) * tw) + .5 * np.sin((i - j) * tw) + .7 * rumore(S, 1.2)
cute = rumore(S, 2.2) + .8 * rumore(S, 6)
def mat(nome, col, ruv, metal=0, nrm=None, forza=1, sheen=0, coat=0, alfa=1, stint=None):
    m = bpy.data.materials.new(nome); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    I = b.inputs
    if col is None:
        c = nt.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'Color'; nt.links.new(c.outputs[0], I['Base Color'])
    else: I['Base Color'].default_value = (*lin(col), 1)
    I['Roughness'].default_value = ruv; I['Metallic'].default_value = metal
    if sheen:
        I['Sheen Weight'].default_value = sheen; I['Sheen Roughness'].default_value = .45; I['Sheen Tint'].default_value = (*lin(stint), 1)
    if coat: I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .05
    if alfa < 1: I['Alpha'].default_value = alfa; m.surface_render_method = 'BLENDED'
    if nrm:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = nrm; k = nt.nodes.new('ShaderNodeNormalMap'); k.inputs[0].default_value = forza
        nt.links.new(t.outputs[0], k.inputs[1]); nt.links.new(k.outputs[0], I['Normal'])
    return m

bpy.ops.wm.read_factory_settings(use_empty=True)
nP, nF, nL, nC = normale('pelo', pelo, .9), normale('feltro', feltro, .55), normale('lana', lana, .8), normale('cute', cute, .5)
M = dict(
    pelo=mat('Pelo', None, .78, nrm=nP, forza=.55, sheen=.35, stint='d8d4d0'),
    cute=mat('Cute rosa', None, .55, nrm=nC, forza=.3, sheen=.15, stint='ffd8d0'),
    lana=mat('Giacca', None, .85, nrm=nL, forza=.6, sheen=.3, stint='e07060'),
    feltro=mat('Cappello', None, .9, nrm=nF, forza=.5, sheen=.3, stint='b08a60'),
    nastro=mat('Nastro', None, .62, sheen=.2, stint='ff8080'),
    cotone=mat('Camicia', None, .8, nrm=nL, forza=.2),
    oro=mat('Oro', 'f2b035', .24, 1), legno=mat('Legno', None, .38, coat=.5),
    occhio=mat('Occhio', None, .12, coat=1), luce=mat('Riflesso', 'ffffff', .2),
    naso=mat('Naso', None, .22, coat=.7), scuro=mat('Tratti', '35302f', .6),
    vetro=mat('Vetro', 'cfeaf8', .03, alfa=.28, coat=1))

# ---------- colori ----------
def tinta(h): return lambda p: np.tile(lin(h), (len(p), 1))
def mescola(a, b, t): return a + (b - a) * t[:, None]
def col_testa(p):
    c = np.tile(lin('a3a1a0'), (len(p), 1))
    x, y, z = p.T
    m = np.sqrt((x / .66)**2 + ((z - 4.13) / .5)**2); c = mescola(c, lin('d6d1cc'), ss(1.1, .88, m) * (y < -.8))
    for s in (-1, 1):                                       # guance rosate
        g = np.sqrt(((x - s * 1.08) / .32)**2 + ((z - 4.33) / .22)**2); c = mescola(c, lin('dc9c94'), .5 * ss(1.1, .2, g) * (y < -.4))
    return c
def col_corpo(p):
    x, y, z = p.T; m = np.sqrt((x / .78)**2 + ((z - 1.5) / .85)**2)
    return mescola(np.tile(lin('a3a1a0'), (len(p), 1)), lin('d6d1cc'), ss(1.08, .9, m) * (y < 0))
def col_occhio(c0, r):
    def f(p):
        q = (p - c0) / r; d = np.sqrt((q[:, 0] - c0[2] * 0)**2 + (q[:, 2] + .02)**2)
        c = np.tile(lin('fbfaf7'), (len(p), 1)); fr = q[:, 1] < 0
        c = mescola(c, lin('2a1a14'), ss(.8, .77, d) * fr)
        c = mescola(c, mescola(np.tile(lin('4a2a1a'), (len(p), 1)), lin('8a5230'), ss(.1, -.6, q[:, 2])), ss(.74, .7, d) * fr)
        return mescola(c, lin('0c0808'), ss(.62, .57, d) * fr)
    return f
def col_legno(p):
    h = (p - MB) @ asse; g = np.sin(h * 7 + 9 * np.sin(p[:, 0] * 5) + p[:, 0] * 46)
    return mescola(np.tile(lin('6b3a1e'), (len(p), 1)), lin('8f5630'), .5 + .5 * g)
def col_coda(p):
    return mescola(np.tile(lin('f0a8a0'), (len(p), 1)), lin('e58f8a'), .5 + .5 * np.sin(norm(p) * 34))

# ---------- costruzione ----------
sdf('Testa', testa, (-3, -1.95, 3.2), (3, 1.55, 7.2), .026, M['pelo'], 70000, col_testa)
for s, n in ((-1, 'sx'), (1, 'dx')):
    sdf('Orecchio ' + n, lambda p: fodera(p, s), OC[s] - (.95, .5, 1.1), OC[s] + (.95, .5, 1.1), .022, M['cute'], 7000, tinta('f3b0a6'))
sdf('Corpo', corpo, (-1.6, -1.4, .1), (1.6, 1.4, 3.0), .03, M['pelo'], 22000, col_corpo)
sdf('Piedi', piede, (-1.7, -1.4, -.05), (1.7, .6, .65), .022, M['cute'], 16000, tinta('f0a8a0'))
sdf('Giacca', giacca, (-2.5, -1.7, 1.0), (2.5, 1.6, 3.85), .02, M['lana'], 110000, tinta('9c2226'))
sdf('Camicia', camicia, (-1.4, -1.3, 2.2), (1.4, 1.3, 3.75), .024, M['cotone'], 12000, tinta('f6f1e6'))
sdf('Cappello', cappello, (-2.15, -2.05, 5.0), (2.15, 2.05, 7.4), .024, M['feltro'], 50000, tinta('946a48'))
sdf('Nastro', nastro, (-1.4, -1.4, 5.85), (1.45, 1.45, 6.55), .02, M['nastro'], 16000, tinta('a01c26'))
sdf('Mano dx', mano_dx, (1.75, -1.4, 2.6), (2.95, -.25, 3.9), .017, M['pelo'], 16000, tinta('a3a1a0'))
sdf('Mano sx', mano_sx, (-2.7, -.75, 1.3), (-1.55, .15, 2.4), .017, M['pelo'], 13000, tinta('a3a1a0'))
tubo('Coda', CTAIL, lambda t: (.21 - .15 * t**.9) * (1 + .025 * np.sin(t * 230)), M['cute'], 420, 24, col_coda)

import mathutils
def ellissoide(nome, c, r, m, col=None, R=None, seg=64):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2); o = bpy.context.object
    v = A([x.co[:] for x in o.data.vertices]) * A(r); f = [tuple(p.vertices) for p in o.data.polygons]
    bpy.data.objects.remove(o)
    if R is not None: v = v @ R.T
    return oggetto(nome, v + A(c), f, m, col)
for s, n in ((-1, 'sx'), (1, 'dx')):
    x0 = s * .785; z0 = 4.92; c = davanti(cranio, x0, z0) + (0, .05, 0); r = A((.285, .16, .345))
    R = rot(0, 0, s * .38)
    f0 = col_occhio(A((0, 0, 0.)), r)
    ellissoide('Occhio ' + n, c, r, M['occhio'], lambda p, c=c, R=R, f0=f0: f0((p - c) @ R + A((s * .012, 0, 0))), R, 192)
    def su(u, w, o=0): return c + R @ (r * A((u, -math.sqrt(max(0, 1 - u*u - w*w)), w)) * (1 + o))
    ellissoide('Riflesso ' + n, su(.28, .32, .0), (.062, .02, .075), M['luce'], None, R, 24)
    ellissoide('Riflesso2 ' + n, su(-.2, -.36, .0), (.03, .014, .034), M['luce'], None, R, 20)
    an = np.radians(np.linspace(-12, 192, 24))
    tubo('Ciglio ' + n, [su(.93 * math.cos(a), .93 * math.sin(a), .02) for a in an], lambda t: .012 + .026 * np.sin(np.pi * t)**.7, M['scuro'], 60, 10)
    sopr = [(238, 207), (250, 199), (264, 197), (280, 203)]
    tubo('Sopracciglio ' + n, [davanti(cranio, s * abs(X(a)), Z(b + 6)) for a, b in sopr], lambda t: .01 + .032 * np.sin(np.pi * t)**.6, M['scuro'], 40, 12)
    bocca = [(341, 341), (333, 354), (320, 359), (307, 355), (298, 345)]
    tubo('Bocca ' + n, [davanti(cranio, s * abs(X(a)), Z(b)) - (0, .004, 0) for a, b in bocca], lambda t: .024 - .008 * t, M['scuro'], 40, 12)
    for k, (a, b, e) in enumerate((((.5, 4.32), (1.35, 4.52), (2.0, 4.44)), ((.52, 4.2), (1.35, 4.22), (2.05, 4.05)), ((.48, 4.08), (1.25, 3.95), (1.85, 3.66)))):
        P0 = davanti(cranio, s * a[0], a[1]) + (0, .03, 0)
        tubo(f'Baffo {n}{k}', [P0, (s * b[0], P0[1] - .1, b[1]), (s * e[0], P0[1] + .22, e[1])], lambda t: .02 * (1 - t) + .004, M['scuro'], 32, 8)
        ellissoide(f'Poro {n}{k}', P0 - (0, .025, 0), (.03, .02, .03), M['scuro'], None, None, 16)
N0 = davanti(cranio, 0, 4.42)
def naso(p):
    q = p - N0 - A((0, -.06, .0)); q[..., 0] = abs(q[..., 0])
    d = smin(ell(q, (.05, 0, .02), (.19, .17, .145)), ell(q, (0, 0, -.06), (.11, .14, .1)), .08)
    return d
sdf('Naso', naso, N0 - (.35, .35, .3), N0 + (.35, .25, .3), .013, M['naso'], 6000, tinta('cf3038'))

# bottoni
for py in (530, 583):
    P = davanti(giacca, X(362), Z(py)); nn = gradiente(giacca, P[None], .05)[0]
    def bott(p, P=P, nn=nn):
        h = (p - P) @ nn; q = p - P - h[..., None] * nn; r = norm(q)
        d = smax(abs(h - .02) - .035, r - .1, .03)
        d = smin(d, np.sqrt((r - .088)**2 + (h - .055)**2) - .017, .02)
        e1 = np.cross(nn, (0, 0, 1.)); e1 /= np.linalg.norm(e1); e2 = np.cross(nn, e1)
        for a in (-1, 1):
            for b in (-1, 1): d = smax(d, -(norm(q - .028 * a * e1 - .028 * b * e2) - .012), .008)
        return d
    sdf(f'Bottone {py}', bott, P - .16, P + .16, .0065, M['oro'], 6000)

# lente
an = np.linspace(0, 2 * np.pi, 28, endpoint=False)
LC = MA + asse * .78; LN = A((.1, -1, .06)); LN = LN - asse * (LN @ asse)
tornio('Anello', [(.69 + .085 * math.cos(a), .115 * math.sin(a) * (1 + .15 * math.cos(2 * a))) for a in an], LC, LN, M['oro'], 128, chiuso=True)
tornio('Filo anello', [(.60 + .02 * math.cos(a), .075 + .02 * math.sin(a)) for a in an[::2]], LC, LN, M['oro'], 128, chiuso=True)
rr = np.linspace(0, .62, 24)
tornio('Vetro', [(r, .07 * (1 - (r / .62)**2) + .012) for r in rr] + [(r, -.07 * (1 - (r / .62)**2) - .012) for r in rr[::-1]], LC, LN, M['vetro'], 96)
L = np.linalg.norm(MA - MB)
tornio('Ghiera', [(0, L - .33), (.1, L - .33), (.13, L - .31), (.13, L - .22), (.1, L - .2), (.075, L - .12), (.075, L - .02), (.1, L), (.1, L + .05), (.06, L + .1), (0, L + .1)], MB, asse, M['oro'], 48)
hh = np.linspace(0, 1, 60)
tornio('Manico', [(0, -.1)] + [((.155 - .03 * h + .022 * math.sin(h * math.pi)) * min(1, math.sqrt(1 - (1 - min(h / .07, 1))**2) + .02), -.1 + h * (L - .2)) for h in hh] + [(0, L - .2)], MB, asse, M['legno'], 64, col_legno)

# ---------- ombre morbide nei colori ----------
SOLIDI = [testa, corpo, piede, giacca, cappello, mano_dx, mano_sx]
def scena(p):
    d = p[..., 2] + .0
    for f in SOLIDI: d = np.minimum(d, f(p))
    return d
for o, col in OGG:
    me = o.data; n = len(me.vertices)
    if col is None: continue
    P = np.empty(n * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    N = np.empty(n * 3); me.vertices.foreach_get('normal', N); N = N.reshape(-1, 3)
    c = col(P)
    if 'Occhio' not in o.name:
        occ = sum(np.clip(h - campiona(scena, P + N * h), 0, h) / h * w for h, w in ((.07, .22), (.2, .3), (.45, .3)))
        c = c * (1 - .75 * np.clip(occ, 0, .85))[:, None] ** A((.9, 1.05, 1.05))
    at = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    at.data.foreach_set('color', np.concatenate([c, np.ones((n, 1))], 1).ravel().astype(np.float32))

# ---------- salvataggio ----------
radice = bpy.data.objects.new('Gino', None); bpy.context.collection.objects.link(radice)
for o, _ in OGG: o.parent = radice
tot = sum(len(p.vertices) - 2 for o, _ in OGG for p in o.data.polygons); print('TRIANGOLI', tot)
radice.scale = (.2,) * 3
os.makedirs(OUT, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'gino.glb'), export_format='GLB', export_yup=True, export_vertex_color='MATERIAL',
                          export_image_format='WEBP', export_animations=False)
print('GLB', os.path.getsize(os.path.join(OUT, 'gino.glb')) / 1e6, 'MB')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'gino.blend')) if '--blend' in sys.argv else None

if '--anteprime' in sys.argv:
    radice.scale = (1,) * 3; sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 24 if BOZZA else 40
    sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'Khronos PBR Neutral'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.85, .92, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
    for loc, en, sz, c in (((-6, -8, 11), 900, 5, (1, .95, .88)), ((8, -6, 6), 350, 6, (.85, .92, 1)), ((3, 9, 9), 700, 4, (1, 1, 1))):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = en; l.size = sz; l.color = c; ob = bpy.data.objects.new('l', l); sc.collection.objects.link(ob)
        ob.location = loc; ob.rotation_euler = (Vector((0, 0, 3.5)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.ops.mesh.primitive_plane_add(size=200); g = bpy.context.object; mm = bpy.data.materials.new('t'); mm.use_nodes = True
    mm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.8, .76, .68, 1); g.data.materials.append(mm)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 70
    sc.render.resolution_x, sc.render.resolution_y = (560, 640) if BOZZA else (1000, 1140)
    for nome, loc, tar in (('fronte', (0, -20, 4.6), (0, 0, 3.7)), ('tre-quarti', (11, -16, 6.5), (0, 0, 3.6)), ('retro', (-11, 17, 6), (0, 0, 3.6)), ('volto', (-3, -10.5, 5.2), (.0, 0, 4.9))):
        cam.location = loc; cam.rotation_euler = (Vector(tar) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(OUT, f'gino-{nome}.png'); bpy.ops.render.render(write_still=True)
